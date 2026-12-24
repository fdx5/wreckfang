import * as T from "three";
import { valleyFog } from "./valley-fog.js";
import { crownCover } from "./crown-cover.js";
import { canopy } from "./vistas.js";
import { textures } from "./scenery.js";
import { tablet } from "./device.js";

const { sin, cos, abs, PI } = Math;
const random = (n) => Math.abs(sin(n * 47.271 + 2.017) * 27123.456) % 1;

// Link the refinery foundations below the elevated track. A broad stepped
// basin keeps service yards and drainage strips below the lowest road deck.
function industrialFloor(track) {
  const steps = tablet ? 90 : 200;
  const ground = new T.PlaneGeometry(1620, 1620, steps, steps);
  ground.rotateX(-Math.PI / 2);
  ground.translate(298, -24, -123);
  const p = ground.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getZ(i);
    let y =
      -26 +
      1.7 * Math.cos(0.038 * x) * Math.sin(0.023 * z) +
      (tablet ? 1.1 : 0.35) * random(i);
    // Beyond the works the plain breaks up into gullies and low mesas that
    // climb to the feet of the range.
    const reach = Math.hypot(x - 298, z + 123);
    const wild = T.MathUtils.smoothstep(reach, 400, 560);
    if (wild > 0) {
      const relief = erodedRidge(x * 0.7 + 60, z * 0.7 - 210),
        swell = erodedRidge(x * 0.21 - 90, z * 0.21 + 40);
      const mesa = T.MathUtils.smoothstep(swell + 0.35 * relief, 0.5, 0.68);
      const far = T.MathUtils.smoothstep(reach, 480, 780);
      let rise = 5 + 26 * relief + 22 * mesa + far * (16 + 34 * relief);
      let near = Infinity,
        road = 0;
      for (let k = 0; k < track.length; k += 8) {
        const q = track.frames[k].p;
        const d = (q.x - x) ** 2 + (q.z - z) ** 2;
        if (d < near) {
          near = d;
          road = q.y;
        }
      }
      rise *= T.MathUtils.smoothstep(Math.sqrt(near), 40, 130);
      y += wild * rise;
      if (near < 3600) y = Math.min(y, road - 6);
    }
    p.setY(i, y);
  }
  ground.computeVertexNormals();
  const mat = new T.MeshLambertMaterial({ color: 0x817875 });
  mat.onBeforeCompile = (s) => {
    s.uniforms.yardMap = {
      value: (textures.concrete || textures.rocks_ground_05).map,
    };
    s.uniforms.cragMap = {
      value: (textures.local || textures.rocks_ground_05).map,
    };
    s.vertexShader =
      "varying vec3 yard,lie;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nyard=position;lie=normal;",
      );
    // The skyline packs everything beyond 420 m into the back of the depth
    // range. Without the same mapping far lots cut through nearer mountains.
    s.vertexShader = s.vertexShader.replace(
      "#include <project_vertex>",
      `#include <project_vertex>
  float reach=-mvPosition.z;
  if(projectionMatrix[3][2]/(projectionMatrix[2][2]+1.)>130. && reach>420.)
    gl_Position=projectionMatrix*vec4(mvPosition.xyz*((420.+469.*(1.-420./reach))/reach),1.);`,
    );
    s.fragmentShader =
      "varying vec3 yard,lie; uniform sampler2D yardMap,cragMap;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `
  vec2 yardUV=mat2(.8,.6,-.6,.8)*yard.xz;
  vec2 parcel=abs(fract(yardUV/vec2(74.,53.))-.5);
  float lane=smoothstep(.406,.474,max(parcel.x,parcel.y));
  float dust=texture2D(yardMap,yardUV*.061).g;
  float stain=texture2D(yardMap,yardUV*.012).r;
  float wide=texture2D(yardMap,yardUV*.0031+.17).g;
  // Each lot has its own surface: slab, ballast, scrub or oily earth.
  vec2 lot=floor(yardUV/vec2(74.,53.));
  float draw=fract(sin(dot(lot,vec2(12.9898,78.233)))*43758.5453);
  vec3 ground=draw<.3?vec3(.8,.78,.74):draw<.55?vec3(.62,.56,.5):draw<.8?vec3(.5,.53,.38):vec3(.52,.46,.41);
  vec3 soil=vec3(.114,.091,.072)+dust*.85+stain*.41;
  diffuseColor.rgb*=soil*mix(ground*(.7+.6*wide),vec3(.34,.345,.36),lane);
  // Two-lane service roads with a kerb and a broken centre line.
  vec2 toRoad=(.5-parcel)*vec2(74.,53.);
  float kerbLine=1.-smoothstep(.1,.35,abs(min(toRoad.x,toRoad.y)-3.4));
  float centreLine=(1.-smoothstep(.06,.2,min(toRoad.x,toRoad.y)))*step(.5,fract((toRoad.x<toRoad.y?yardUV.y:yardUV.x)*.12));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.33,.3),kerbLine*.55+centreLine*.6);
  // Rails and storage rows cross the freight lots.
  vec2 inside=fract(yardUV/vec2(74.,53.))*vec2(74.,53.);
  float seen=1.-smoothstep(.15,1.6,fwidth(inside.y));
  float track=abs(mod(inside.y,9.)-4.5);
  float rail=(1.-smoothstep(.06,.16,abs(track-.72)))*(1.-lane)*step(.3,draw)*step(draw,.55)*seen;
  float tie=step(.5,fract(inside.x*1.4))*step(track,1.25)*(1.-lane)*step(.3,draw)*step(draw,.55)*seen;
  diffuseColor.rgb*=1.-.38*tie;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.2,.18),rail);
  // Stacked containers and parked trailers, with the shade they throw.
  vec2 bay=inside/vec2(7.2,4.1),box=floor(bay),at=fract(bay);
  float pick=fract(sin(dot(box+lot*17.,vec2(41.3,289.1)))*2731.7);
  float full=step(.55,draw)*step(.38,pick)*(1.-lane)*step(6.,min(toRoad.x,toRoad.y));
  float roof=step(.08,at.x)*step(at.x,.92)*step(.2,at.y)*step(at.y,.8);
  float shade=step(.16,at.x)*step(.05,at.y)*step(at.y,.8);
  vec3 livery=pick<.5?vec3(.28,.075,.035):pick<.62?vec3(.05,.12,.2):pick<.74?vec3(.3,.29,.27):pick<.87?vec3(.1,.17,.12):vec3(.36,.2,.05);
  float ribs=.86+.14*step(.5,fract(inside.x*1.9))*seen;
  diffuseColor.rgb*=1.-.62*full*shade*(1.-roof);
  diffuseColor.rgb=mix(diffuseColor.rgb,livery*(.55+dust)*ribs,full*roof);
  // The plant ends where the slopes of the basin begin.
  float edge=length(yard.xz-vec2(298.,-123.))+130.*(wide-.4)+40.*(stain-.4);
  float open=smoothstep(395.,520.,edge);
  if(open>0.){
    // Banded rock on the slopes, wash and scrub on the flats.
    float steep=1.-normalize(lie).y;
    vec3 near=texture2D(cragMap,yard.xz*.021).rgb,wide2=texture2D(cragMap,yard.zx*.0047+.3).rgb;
    vec3 cliff=texture2D(cragMap,vec2(dot(yard.xz,vec2(.013,.011)),yard.y*.045)).rgb;
    // Beds follow the height, but their thickness and tone come from the
    // scan. An even sine wrapped every hill in the same painted stripes.
    vec3 course=texture2D(cragMap,vec2(dot(yard.xz,vec2(.0013,.0011))+.05*wide2.g,yard.y*.021+.22*wide2.g+.05*near.r)).rgb;
    float beds=smoothstep(.06,.42,course.g+.18*(cliff.g-.2));
    float chute=smoothstep(.07,.25,texture2D(cragMap,vec2(dot(yard.xz,vec2(.021,-.018)),yard.y*.004)+.08*near.rg).g);
    vec3 plain=mix(vec3(.34,.2,.125),vec3(.5,.34,.225),smoothstep(.1,.5,wide2.g+.3*near.g))*(.5+1.5*near.g);
    vec3 face=mix(vec3(.23,.135,.095),vec3(.44,.28,.18),beds)*(.4+1.9*cliff.g)*mix(.55,1.1,chute);
    vec3 wild=mix(plain,face,smoothstep(.05,.24,steep+.12*(near.r-.3)));
    float brush=smoothstep(.44,.62,texture2D(yardMap,yard.xz*.043+.21).g+.35*wide2.r)*(1.-smoothstep(.05,.2,steep));
    wild=mix(wild,vec3(.075,.085,.04)*(.6+near.g*1.6),brush*.72);
    float wash=1.-smoothstep(.0,.06,abs(texture2D(yardMap,yard.xz*.0019).r-.42));
    wild=mix(wild,vec3(.58,.44,.32)*(.7+.6*near.g),wash*.45*(1.-smoothstep(.04,.16,steep)));
    diffuseColor.rgb=mix(diffuseColor.rgb,wild*1.7,open);
  }
  `,
      );
  };
  const floor = new T.Mesh(ground, mat);
  floor.renderOrder = 4;
  return floor;
}

// Smooth lattice noise in metres.
function lattice(x, z) {
  const i = Math.floor(x),
    k = Math.floor(z);
  const u = x - i,
    w = z - k;
  const a = u * u * (3 - 2 * u),
    b = w * w * (3 - 2 * w);
  const n = (p, q) => {
    const v = sin(p * 127.1 + q * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  return (
    (n(i, k) * (1 - a) + n(i + 1, k) * a) * (1 - b) +
    (n(i, k + 1) * (1 - a) + n(i + 1, k + 1) * a) * b
  );
}
// Sharp crests with smaller spurs gathering on the high ground. Bending the
// lattice first keeps valleys from lining up with its axes.
export function erodedRidge(x, z) {
  const bx = x + 19 * (lattice(x * 0.021, z * 0.021) - 0.5),
    bz = z + 19 * (lattice(x * 0.021 + 7.3, z * 0.021 + 2.9) - 0.5);
  let sum = 0,
    gain = 0.56,
    scale = 0.017,
    carry = 1;
  for (let octave = 0; octave < 5; octave++) {
    const crest =
      1 -
      abs(
        2 * lattice(bx * scale + octave * 5.7, bz * scale - octave * 3.1) - 1,
      );
    const ridge = crest * crest * carry;
    sum += ridge * gain;
    carry = Math.min(1, ridge * 1.7 + 0.12);
    gain *= 0.52;
    scale *= 2.07;
  }
  return Math.min(1, sum * 1.18);
}

// Fill the gaps between road cuttings and the skyline with geometry fixed in
// world space. Measure clearance to every leg, including the other side of a hairpin.
export function foothills(track, flora) {
  const group = new T.Group();
  if (track.id === 1) {
    group.add(industrialFloor(track));
    return group;
  }
  const coast = track.id === 5,
    desert = track.id === 0,
    snow = track.id === 3;
  const pos = [],
    index = [],
    tint = [];
  const sectors = new Map();
  // A dense height field on desktop, the light cone of rings on tablets.
  const fine = !tablet && !!textures.range;
  const bands = fine
    ? Array.from({ length: 31 }, (_, j) => 1 - j / 30)
    : desert
      ? [1, 0.91, 0.77, 0.68, 0.53, 0.42, 0.393, 0.39, 0.358, 0.34, 0.302, 0]
      : [1, 0.95, 0.87, 0.82, 0.71, 0.62, 0.56, 0.51, 0.39, 0.34, 0.22, 0];
  const colors = desert
    ? [0x4b3022, 0x986349]
    : snow
      ? [0x293e56, 0x95b9d6]
      : coast
        ? [0x544c3f, 0x306347]
        : [0x202d30, 0x345139];
  for (let i = 0; i < track.length; i += textures.range ? 54 : 36) {
    const side = random(i + 34) > 0.47 ? 1 : -1;
    if (coast && side < 0 && random(i + 5) < 0.6) continue;
    const center = track.roadside(i, side * (78 + random(i) * 108));
    let clear = Infinity;
    for (let j = 0; j < track.length; j += 6) {
      const p = track.frames[j].p;
      clear = Math.min(clear, (center.x - p.x) ** 2 + (center.z - p.z) ** 2);
    }
    const radius = Math.min(53 + random(i + 2) * 56, Math.sqrt(clear) - 27);
    if (radius < 27) continue;
    const base = coast ? -6 : snow ? -13 : -49;
    let height = coast
      ? 7 + radius * (0.13 + random(i + 31) * 0.41)
      : center.y -
        base +
        radius * (0.21 + random(i + 21) * (desert ? 0.81 : snow ? 1.17 : 0.82));
    // Break the middle ground into connected, low shoulders with openings
    // onto the mountain range. Keep taller buttresses at alternating bends.
    if (textures.range) {
      const mass = 0.5 + 0.5 * sin(i * 0.017 + side * 1.7);
      const envelope = coast ? 0.49 : desert ? 0.62 : snow ? 0.59 : 0.63;
      height =
        (coast ? -base : center.y - base) +
        radius *
          (0.048 + mass * mass * envelope) *
          (0.61 + 0.6 * random(i + 21));
    }
    const sector =
      Math.floor(center.x / 270) + "," + Math.floor(center.z / 270);
    if (!sectors.has(sector)) sectors.set(sector, { faces: [], distant: [] });
    const { faces, distant } = sectors.get(sector);
    const baseIndex = pos.length / 3;
    const sides = fine ? 96 : textures.range ? 48 : 64;
    const skew = random(i + 18) * PI;
    // Shape a tilted ridge instead of a ring of concentric domes. Erosion
    // follows the same channels from the summit to the toe. Keep the
    // full silhouette inside the radius cleared against the road above.
    const squeeze = 0.45 + 0.38 * random(i + 21);
    const ridgeX = cos(skew),
      ridgeZ = sin(skew);
    const rake = random(i + 55) * 0.54 - 0.27;
    const heel = new T.Color(colors[0]),
      crest = new T.Color(colors[1]);
    const ledge = 0.23 + random(i + 93) * 0.64;
    for (let j = 0; j < bands.length; j++) {
      const f = j / (bands.length - 1);
      const rockColor = heel
        .clone()
        .lerp(crest, T.MathUtils.smoothstep(f, 0.25, 0.86));
      for (let k = 0; k < sides; k++) {
        const a = (k * 2 * PI) / sides;
        const cut =
          sin(5 * a + i * 0.27) +
          0.58 * sin(11 * a + skew) +
          0.31 * cos(16 * a);
        const gully = Math.abs(
          sin(13 * a + skew + 0.21 * f) +
            0.48 * cos(23 * a + i) +
            0.24 * sin(39 * a),
        );
        const relief =
          0.78 +
          0.121 * sin(3 * a + i) +
          0.097 * cut +
          0.042 * random(i * 9 + k + 17 * j) -
          0.068 * gully;
        const spur =
          Math.sin(2 * a + skew) * 0.12 + 0.071 * Math.cos(7 * a + i);
        const cross = sin(a - skew),
          along = cos(a - skew);
        const drainage = abs(
          sin(6 * a + skew + 0.74 * f) + 0.47 * sin(13 * a + i + 0.6 * f),
        );
        const shoulder = Math.min(1, 4 * f, 6 * (1 - f));
        const r = radius * bands[j] * Math.min(1, relief + spur * f);
        const edge = r * along + radius * rake * f;
        const slope = r * cross * squeeze;
        const warp =
          0.056 * cut + 0.083 * cos(2 * a + i) + 0.046 * random(i + j + k);
        const warpScale = textures.range ? 0.67 : 1;
        const notch = shoulder * (0.085 * drainage + 0.062 * gully);
        const spine = (0.174 * abs(along) - 0.072 + 0.084 * along) * shoulder;
        // Break up the straight, radial faces immediately below each
        // summit. The last ring must still collapse to a single point.
        const crestBreak =
          Math.min(1, 11 * (1 - f)) * Math.max(0, (f - 0.54) * 2.25);
        const crag =
          (0.055 * cut - 0.132 * drainage + 0.073 * along) * crestBreak;
        const y =
          base +
          height *
            (f +
              warpScale *
                (warp * (desert ? 0.38 : 0.81) + spur * ledge - 0.063 * gully) *
                Math.min(1, f * 3, (1 - f) * 8)) +
          radius * (spine - notch + crag) * (desert ? 0.49 : snow ? 1.16 : 0.9);
        const px = fine
            ? center.x +
              cos(a) * radius * bands[j] * (0.9 + 0.1 * sin(3 * a + i))
            : center.x + ridgeX * edge - ridgeZ * slope,
          pz = fine
            ? center.z +
              sin(a) * radius * bands[j] * (0.9 + 0.1 * sin(3 * a + i))
            : center.z + ridgeZ * edge + ridgeX * slope;
        // The envelope falls to the toe so spurs run out into the basin.
        const eroded = fine ? erodedRidge(px, pz) : 0;
        const dome = 1 - bands[j] * bands[j];
        const luma =
          (0.56 + 0.47 * f) * (0.84 + 0.22 * cut + 0.26 * random(i + j));
        pos.push(
          px,
          fine
            ? base +
                (coast
                  ? 0.72 * height
                  : height + radius * (desert ? 0.1 : 0.2)) *
                  dome *
                  (0.42 + 0.58 * Math.pow(dome, 0.35) * eroded)
            : y,
          pz,
        );
        const light = fine ? 0.62 + 0.55 * eroded : luma * (1 - 0.98 * notch);
        tint.push(
          rockColor.r * light,
          rockColor.g * light,
          rockColor.b * light,
        );
        const p = pos.length / 3 - 1,
          q = k === sides - 1 ? p - k : p + 1;
        if (j) {
          faces.push(p - sides, p, q - sides);
          if (j !== bands.length - 1) faces.push(q - sides, p, q);
        }
      }
    }
    // Retain every crest sample. Below the skyline, connect the full
    // upper ring to half-density flanks with a stitched transition.
    // Store radial wedges together for frustum trimming in both views.
    if (fine) {
      for (let j = 2; j < bands.length; j += 2)
        for (let k = 0; k < sides; k += 2) {
          const a = baseIndex + (j - 2) * sides,
            b = baseIndex + j * sides,
            next = (k + 2) % sides;
          distant.push(a + k, b + k, a + next);
          if (j !== bands.length - 1) distant.push(a + next, b + k, b + next);
        }
      continue;
    }
    const rows = [0, 4, 7, 9, 10, 11];
    for (let k = 0; k < sides; k += 2) {
      const mid = k + 1,
        next = (k + 2) % sides;
      for (let j = 1; j < rows.length; j++) {
        const a = baseIndex + rows[j - 1] * sides,
          b = baseIndex + rows[j] * sides;
        if (j <= 2)
          distant.push(a + k, b + k, a + next, a + next, b + k, b + next);
        else if (j === 3)
          distant.push(
            a + k,
            b + k,
            b + mid,
            a + k,
            b + mid,
            a + next,
            a + next,
            b + mid,
            b + next,
          );
        else {
          distant.push(a + k, b + k, a + mid, a + mid, b + mid, a + next);
          if (j !== rows.length - 1)
            distant.push(a + mid, b + k, b + mid, a + next, b + mid, b + next);
        }
      }
    }
  }
  const mat = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.91,
  });
  const wooded = !snow && !desert;
  mat.customProgramCacheKey = () => "foothills-" + track.id;
  mat.onBeforeCompile = (s) => {
    s.uniforms.stone = {
      value: (textures.vault || textures.rocks_ground_05).map,
    };
    s.uniforms.reliefMap = {
      value: (textures.vault || textures.rocks_ground_05).normalMap,
    };
    // A scan atlas contains disconnected UV islands. Only seamless maps
    // belong in the world-space projections on the distant ridges.
    s.uniforms.cliff = {
      value: (textures.local || textures.rocks_ground_05).map,
    };
    s.vertexShader =
      "varying vec3 place;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nplace=position;",
      );
    s.fragmentShader =
      "uniform sampler2D stone,cliff,reliefMap; varying vec3 place;\n" +
      (wooded ? crownCover : "") +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `
      #include <color_fragment>
      vec3 w=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
      w*=w;w*=w;
      w/=max(.001,w.x+w.y+w.z);
      vec3 p=place*.034;
      vec3 erosion=texture2D(stone,vec2(dot(place.xz,vec2(.007,.009)),place.y*.017)).rgb;
      p+=erosion.gbr*.106;
      vec3 strata=w.x*texture2D(stone,p.zy).rgb+w.y*texture2D(stone,p.xz).rgb+w.z*texture2D(stone,p.xy).rgb;
      float stoneValue=dot(strata,vec3(.28,.59,.13));
      float face=texture2D(stone,place.xz*.039+place.y*.042).r;
      float shelf=smoothstep(.28,.72,w.y+.41*stoneValue);
      vec2 fault=place.xz*.031+place.y*vec2(.0014,.0031);
      vec2 detail=texture2D(cliff,fault+stoneValue*.047).rg;
      float vein=texture2D(cliff,vec2(dot(place.xz,vec2(.046,.033)),place.y*.01+detail.g*.095)).r;
      float relief=smoothstep(.065,.45,detail.r*.5+vein*.71+face*.34);
      diffuseColor.rgb*=(.44+stoneValue*1.41+.56*face)*(.43+relief*.83);
      diffuseColor.rgb+=vec3(.019,.018,.017)*shelf*relief;
      ${
        snow
          ? `float drift=smoothstep(.31,.76,w.y+.14*face+.29*stoneValue+.14*relief+.11*sin(place.y*.49+vein*7.));
          vec3 slate=vec3(.079,.104,.136)*(.28+1.8*stoneValue+.91*face);
          float scour=texture2D(stone,place.xz*.012+vec2(.01,.04)*place.y).r;
          vec3 powder=vec3(.69,.8,.9)*(.46+.45*stoneValue+.29*scour+.24*relief);
          float chute=smoothstep(.077,.34,vein+.47*stoneValue-.18*scour);
          slate*=.46+.91*chute+.82*face;
          // Steep faces shed their snow. Bedded rock shows through, with
          // white ledges along the strata and streaks below the summits.
          float bedding=texture2D(stone,vec2(dot(place.xz,vec2(.011,.008)),place.y*.061+.22*vein)).g;
          float ledge=smoothstep(.16,.42,bedding+.3*w.y);
          float sheer=smoothstep(.62,.2,w.y+.35*(scour-.25));
          drift*=mix(1.,.1+.9*ledge*smoothstep(.12,.36,vein+.4*face),sheer);
          vec3 rockTone=mix(vec3(.05,.058,.07),vec3(.2,.2,.205),smoothstep(.08,.5,stoneValue+.5*bedding))*(.34+1.5*face);
          // Joints and overhangs hold shadow; runoff leaves dark stains.
          float joint=texture2D(stone,vec2(dot(place.xz,vec2(.071,-.052)),place.y*.021)).r;
          rockTone*=mix(.34,1.3,smoothstep(.07,.34,joint+.25*bedding));
          rockTone*=mix(vec3(.62,.66,.74),vec3(1.12,1.06,.98),smoothstep(.1,.45,texture2D(stone,vec2(dot(place.xz,vec2(.023,.031)),place.y*.0045)).g));
          slate=mix(slate,rockTone,sheer*.88);
          diffuseColor.rgb=mix(slate,powder,drift*(.68+.32*chute));`
          : desert
            ? `float shale=place.y+.6*sin(place.x*.14)+1.4*sin(place.z*.077)+face*.72;
      float mineral=texture2D(stone,vec2(place.x*.013+place.z*.016,shale*.047+erosion.r*.18)).g;
      float layer=smoothstep(.04,.31,mineral+.37*stoneValue);
      diffuseColor.rgb=mix(diffuseColor.rgb,strata*vec3(.97,.71,.59),.54);
      // Beds pinch out and weather back. Even stripes all round a hill read
      // as paint, so the contrast comes and goes along the slope.
      float exposed=smoothstep(.1,.3,texture2D(stone,place.xz*.0083+place.y*.004).g);
      diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11)))*vec3(1.16,.98,.82),diffuseColor.rgb,.6);
      diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.5,.5,.52),vec3(1.06,1.01,.98),layer),.3+.55*exposed)+.13*shelf;
      // Gullies cut down through the beds and carry darker debris.
      float gully=texture2D(stone,vec2(dot(place.xz,vec2(.0163,-.0149)),place.y*.0029)+erosion.rg*.07).g;
      diffuseColor.rgb*=mix(.58,1.12,smoothstep(.06,.24,gully));
      diffuseColor.rgb+=shelf*vec3(.039,.026,.016);`
            : `diffuseColor.rgb=mix(diffuseColor.rgb,strata*vec3(.29,.34,.37),.45);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.032,.081,.023)*(.24+2.3*stoneValue),shelf);
      diffuseColor.rgb*=.69+.77*smoothstep(.09,.31,face);`
      }
      ${
        coast
          ? `
        float headland=smoothstep(.02,.48,w.y+.38*relief+.28*face-.18*vein);
        vec3 scrub=mix(vec3(.008,.033,.017),vec3(.078,.136,.038),relief)*(.46+1.5*stoneValue);
        diffuseColor.rgb=mix(diffuseColor.rgb,scrub,headland*smoothstep(-.5,3.,place.y));
        // Dry sand above the tide, darker where the last wave ran out.
        float dune=place.y+1.7*(face-.3)+1.1*(relief-.5);
        vec3 grains=texture2D(cliff,place.xz*.093).rgb;
        vec3 shoreSand=grains*mix(vec3(.52,.47,.4),vec3(1.12,1.04,.9),smoothstep(-2.9,-1.7,dune));
        diffuseColor.rgb=mix(shoreSand,diffuseColor.rgb,smoothstep(-.7,1.1,dune));`
          : ""
      }
      ${
        wooded
          ? `vec2 stand=place.xz/${coast ? "4.7" : "5.4"}+(strata.rg-.3)*1.5+(vec2(face,relief)-.4)*.9;
        float clump=texture2D(stone,place.xz*.31+face*.2).g;
        float pixel=max(length(dFdx(place.xz)),length(dFdy(place.xz)))*.2;
        float leafy=smoothstep(.5,.78,w.y+.3*(face-.3)${coast ? ")*smoothstep(1.2,3.4,place.y+2.*(face-.3))" : ")"};
        vec4 crown=leafy>0.?crownsAt(stand):vec4(0.);
        crown=mix(vec4(0.,0.,.5,.5),crown,1.-smoothstep(.28,.8,pixel));
        vec3 leaf=mix(vec3(.019,.041,.013),vec3(.086,.112,.03),crown.w*.7+.3*relief);
        leaf*=mix(.2,1.05,crown.z)*(.32+2.1*clump)*(.7+.8*face);
        diffuseColor.rgb=mix(diffuseColor.rgb,leaf*${track.id === 2 ? "vec3(.8,.86,.84)" : "vec3(1.)"},leafy);`
          : ""
      }
    `,
      );
    s.fragmentShader = s.fragmentShader.replace(
      "#include <normal_fragment_maps>",
      `
      #include <normal_fragment_maps>
      vec2 a=texture2D(reliefMap,p.zy).rg*2.-1.;
      vec2 b=texture2D(reliefMap,p.xz).rg*2.-1.;
      vec2 c=texture2D(reliefMap,p.xy).rg*2.-1.;
      vec3 crags=w.x*vec3(0.,a.y,a.x)+w.y*vec3(b.x,0.,b.y)+w.z*vec3(c,0.);
      ${wooded ? "crags=mix(crags,vec3(crown.x,0.,crown.y)*.62+crags*.8,leafy);" : ""}
      normal=normalize(normal+mat3(viewMatrix)*crags*1.28);
      diffuseColor.rgb*=.63+.54*smoothstep(.036,.24,erosion.r+stoneValue*.24);
      ${
        snow && !tablet
          ? `// Buttresses and gullies twenty metres wide give a bare wall its
      // form at the distance it is raced past. Snow lodges between them.
      float bare=1.-smoothstep(.55,.85,w.y);
      vec3 qx=dFdx(place),qy=dFdy(place);
      float level=max(0.,.5*log2(max(dot(qx,qx),dot(qy,qy))*.00011)+log2(float(textureSize(stone,0).x))-.6);
      if(bare>0.){
        vec3 q=place*.0105+erosion.gbr*.03,buttress=vec3(0.);
        float mean=max(textureLod(stone,vec2(.5),12.).g,.01),mass=0.;
        vec3 v=max(vec3(0.),w-.06);v/=v.x+v.y+v.z;
        if(v.x>0.){vec2 n=textureLod(reliefMap,q.zy,level).rg*2.-1.;
          buttress+=v.x*vec3(0.,n.yx);mass+=v.x*textureLod(stone,q.zy,level).g;}
        if(v.y>0.){vec2 n=textureLod(reliefMap,q.xz,level).rg*2.-1.;
          buttress+=v.y*vec3(n.x,0.,n.y);mass+=v.y*textureLod(stone,q.xz,level).g;}
        if(v.z>0.){vec2 n=textureLod(reliefMap,q.xy,level).rg*2.-1.;
          buttress+=v.z*vec3(n,0.);mass+=v.z*textureLod(stone,q.xy,level).g;}
        mass/=mean;
        normal=normalize(normal+mat3(viewMatrix)*buttress*(1.3*bare));
        float pillar=textureLod(stone,vec2(dot(place.xz,vec2(.0151,-.0143)),place.y*.0034)+erosion.rg*.04,2.).g/mean;
        float split=1.-smoothstep(.03,.2,abs(pillar-.95));
        vec3 wall=vec3(.16,.162,.165)*clamp(mass*mass,.3,1.9)*(1.-.62*split)*(.55+1.5*stoneValue);
        diffuseColor.rgb=mix(diffuseColor.rgb,wall,bare*.72*(1.-.6*drift));
        float lodged=smoothstep(.34,.66,w.y+.75*buttress.y+.3*(1.-mass)+.2*face);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.79,.86),lodged*bare*.85);
      }`
          : ""
      }
    `,
    );
    valleyFog(s);
  };
  // Give each sector tight bounds for the main and reflection frusta.
  // The canopy still uses the original triangle coordinates.
  for (const { faces, distant } of sectors.values()) {
    const remap = new Map(),
      vertices = [],
      colors = [],
      local = [];
    for (const v of faces) {
      index.push(v);
      if (!remap.has(v)) {
        remap.set(v, remap.size);
        const k = v * 3;
        vertices.push(pos[k], pos[k + 1], pos[k + 2]);
        colors.push(tint[k], tint[k + 1], tint[k + 2]);
      }
      local.push(remap.get(v));
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    geo.setIndex(local);
    geo.computeVertexNormals();
    const patch = new T.Mesh(geo, mat);
    patch.renderOrder = 4;
    const far = new T.BufferGeometry();
    for (const [key, attribute] of Object.entries(geo.attributes))
      far.setAttribute(key, attribute);
    far.setIndex(distant.map((i) => remap.get(i)));
    geo.computeBoundingBox();
    patch.userData.lod = { near: geo, far };
    patch.userData.hillside = true;
    patch.layers.enable(2);
    group.add(patch);
  }
  canopy(group, track, pos, index, flora);
  return group;
}

// One GPU particle batch for all chimney plumes. The seed, rise and wind are in
// world space, so the exhaust stays attached when the camera looks backwards.
export function steam(scene, chimneys, clock, noise) {
  if (!chimneys.length) return;
  const quads = new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(2, 2));
  const seeds = [];
  for (const [i, origin] of chimneys.entries())
    for (let n = 0; n < 16; n++)
      seeds.push(...origin.toArray(), n / 16 + random(i));
  quads.setAttribute(
    "source",
    new T.InstancedBufferAttribute(new Float32Array(seeds), 4),
  );
  quads.instanceCount = seeds.length / 4;
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { seconds: clock, noiseMap: { value: noise } },
    vertexShader: `
      uniform float seconds;
      attribute vec4 source;
      varying vec2 coord;
      varying float alpha,phase;
      void main(){
        float t=fract(seconds*.095+source.w);
        float id=source.w*54.;
        vec3 center=source.xyz+vec3(t*t*37.+t*sin(id)*3.,t*29.,t*cos(id)*4.);
        vec4 mv=viewMatrix*vec4(center,1.);
        coord=position.xy;
        phase=t+source.w;
        float radius=1.65+t*10.;
        mv.xy+=coord*radius;
        alpha=(1.-smoothstep(135.,275.,-mv.z))*smoothstep(0.,.074,t)*(1.-t)*.33;
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader: `
      varying vec2 coord;
      varying float alpha,phase;
      uniform sampler2D noiseMap;
      void main(){
        float f=texture2D(noiseMap,.17*coord+vec2(phase*.13,-phase*.31)).r;
        float cloud=1.-smoothstep(.12,.89,dot(coord,coord)+.23-f*1.5);
        gl_FragColor=vec4(mix(vec3(.087,.064,.059),vec3(.62,.47,.35),clamp(.45+.41*coord.y+f,0.,1.)),cloud*alpha);
        #include <colorspace_fragment>
      }`,
  });
  const plumes = new T.Mesh(quads, material);
  plumes.frustumCulled = false;
  scene.add(plumes);
}
