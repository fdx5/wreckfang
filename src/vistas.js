import { softFoliage } from "./crisp.js";
import { millCharts } from "./sites.js";
import { crownTiles, distantCrowns } from "./arbor.js";
import { valleyFog } from "./valley-fog.js";
import { sunlight } from "./range-layout.js";
import * as T from "three";
import { scans, reducedRock, stoneMaterial, textures } from "./scenery.js";
const { sin, cos, PI } = Math;
const seed = (i) => Math.abs(sin(i * 7.233 + 4.274) * 7832.575) % 1;
// Brick bays between concrete floors, each with a photographed steel sash.
// Everything is laid out in metres so neighbouring mills share one scale.
const millFront = `
   if(panelSize.x>5. && panelSize.y>5. && vertical>.7){
     vec2 metres=tex*panelSize;
     vec2 bays=max(vec2(1.),floor(panelSize/vec2(5.6,6.4)));
     vec2 grid=tex*bays,cell=floor(grid),bay=panelSize/bays;
     vec2 local=(fract(grid)-.5)*bay;
     vec2 opening=bay*.5-vec2(.85,1.2);
     vec2 mx=dFdx(metres),my=dFdy(metres);
     float pixel=max(length(mx),length(my));
     vec3 masonry=texture2D(brickMap,metres*.31).rgb;
     float mean=dot(masonry,vec3(.3,.59,.11));
     // Soot settles below the sills and rain washes the parapets pale.
     float tone=fract(sin(dot(floor(site.xz*.021),vec2(12.99,78.23)))*4375.5);
     masonry=mix(vec3(mean),masonry,.55+.3*tone)*mix(vec3(.62,.6,.6),vec3(1.05,.98,.92),tone);
     float grime=texture2D(weatherMap,vec2(metres.x*.09,metres.y*.012)).r;
     vec3 wall=masonry*(.55+1.1*smoothstep(.05,.5,grime));
     vec3 slabs=texture2D(concrete,metres*.16).rgb;
     float floorBand=1.-smoothstep(.24,.24+pixel,bay.y*.5-abs(local.y));
     float pier=1.-smoothstep(.34,.34+pixel,bay.x*.5-abs(local.x));
     wall=mix(wall,wall*1.18,pier*(1.-floorBand));
     wall=mix(wall,slabs*(.75+.6*grime),floorBand);
     vec2 inset=opening-abs(local);
     float sill=(1.-smoothstep(.0,.16+pixel,abs(local.y+opening.y+.1)))*step(abs(local.x),opening.x+.2);
     wall=mix(wall,slabs*1.15,sill*.8);
     float streak=smoothstep(-opening.y,-bay.y*.5,local.y)*smoothstep(.3,.7,grime+.2*sin(metres.x*7.));
     wall*=1.-.35*streak;
     float glazed=smoothstep(-.5*pixel,.5*pixel+.01,min(inset.x,inset.y));
     vec2 scale=vec2(.8,.465)/(2.*opening);
     vec2 pane=local*scale+vec2(.4,.2475);
     vec3 frame=textureGrad(sashMap,pane,mx*scale,my*scale).rgb;
     float steel=smoothstep(.08,.24,dot(frame,vec3(.333)));
     vec2 light=floor(pane/vec2(.0727,.1163));
     float id=fract(sin(dot(light+cell*17.,vec2(41.3,289.1)))*9173.1);
     // Old panes tilt slightly, so each one mirrors another part of the sky.
     vec3 mirror=mix(vec3(.035,.042,.05),vec3(.33,.37,.41),smoothstep(.35,1.,id)*(.45+.55*fract(grid.y)));
     float lamp=step(.955,fract(sin(dot(cell,vec2(7.7,3.1))+tone*50.)*931.7));
     mirror=mix(mirror,vec3(.95,.6,.28)*(.5+.5*id),lamp*.75);
     vec3 sashColour=frame*1.1*daylight;
     vec3 glass=mirror*(.55+.45*id)+frame*.5*daylight;
     // The wall is half a metre thick; its reveal shades the head and a jamb.
     float reveal=smoothstep(0.,.42,opening.y-local.y)*smoothstep(0.,.3,local.x+opening.x);
     vec3 window=mix(glass,sashColour,steel)*(.35+.65*reveal);
     outgoingLight=mix(wall*daylight,window,glazed);
     outgoingLight*=.6+.4*smoothstep(0.,6.,metres.y);
   }`;
// Fill the industrial valley with a skyline that has real depth. Each type
// shares a mesh, regardless of the number of districts visible from the road.
export function districts(scene, track, clock, stacks, noise, compact = false) {
  const coast = track.id === 5;
  if (!coast && track.id !== 1) return;
  const rows = [[], [], [], []];
  const placed = [];
  const material = new T.MeshLambertMaterial();
  const { brick, sash } = !compact && !coast ? millCharts(track.id) : {};
  const scanned = !!(brick && sash);
  material.onBeforeCompile = (s) => {
    if (scanned) {
      s.uniforms.brickMap = { value: brick.map };
      s.uniforms.sashMap = { value: sash.map };
    }
    s.uniforms.weatherMap = { value: noise };
    s.uniforms.concrete = {
      value: (textures.concrete || textures.rocks_ground_05).map,
    };
    s.uniforms.localTime = clock;
    s.vertexShader =
      "varying vec3 site; varying vec2 panelSize; varying vec2 tex;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `
  #include <begin_vertex>
  site=(instanceMatrix*vec4(position,1.)).xyz;
  panelSize=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
  ${scanned ? "if(abs(normal.x)>.5)panelSize.x=length(instanceMatrix[2].xyz);" : ""}
  tex=uv;
 `,
      );
    s.fragmentShader =
      (scanned ? "uniform sampler2D brickMap,sashMap;\n" : "") +
      "varying vec3 site; varying vec2 panelSize; varying vec2 tex;uniform sampler2D weatherMap,concrete;uniform float localTime;\n" +
      s.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
   float rust=texture2D(weatherMap,vec2(dot(site.xz,vec2(.123,.086)),site.y*.033)).r;
   float vertical=1.-abs(inverseTransformDirection(normal,viewMatrix).y);
   ${scanned ? "vec3 daylight=outgoingLight/max(diffuseColor.rgb,vec3(.02));" : ""}
   outgoingLight*=.58+.57*smoothstep(.04,.32,rust)+.28*smoothstep(.1,.83,tex.y);
   float span=max(fwidth(site.y),.001);
   ${scanned ? millFront : ""}
   if(${coast || scanned ? "false" : "true"} && panelSize.x>5. && panelSize.y>5. && vertical>.7){
      vec2 q=tex*max(vec2(1.),floor(panelSize/vec2(2.28,3.51)));
      vec2 frame=abs(fract(q)-.5);
      float intensity=fract(37.23*fract(dot(floor(q),vec2(.31,.156))));
      float border=max(frame.x,frame.y*1.5);
      outgoingLight*=.73+.27*smoothstep(.26,.38,border);
      outgoingLight*=.81+.19*smoothstep(.026,.088,fract(tex.y*panelSize.y*.289));
      float window=(1.-smoothstep(.265,.315,border))*(1.-smoothstep(.48,1.9,span));
      vec3 slab=texture2D(concrete,tex*panelSize*.18).rgb;
      outgoingLight*=.4+3.6*slab;
      float panes=smoothstep(.018,.059,min(abs(fract(q.x*4.)-.5),abs(fract(q.y*3.)-.5)));
      // By day a pane mirrors the sky at a slightly different angle in each
      // sash. A handful of offices still have their lights on.
      float warmth=step(.94,intensity)*(.72+.44*rust);
      vec3 glazing=mix(vec3(.022,.028,.034),vec3(.2,.235,.27),smoothstep(.2,.9,fract(q.y)*.5+intensity*.62));
      glazing=mix(glazing,vec3(.62,.36,.17),warmth);
      outgoingLight=mix(outgoingLight,glazing*(.18+.82*panes),window);
      outgoingLight*=.52+.48*smoothstep(.0,.082,abs(fract(q.x)-.164));
   }
   if(panelSize.y>11. && panelSize.x<5.){
     float seam=abs(fract(site.y*.32)-.5);
     outgoingLight*=1.-.52*(1.-smoothstep(.018,.052,seam))*(1.-smoothstep(.1,.7,span));
   }
   if(vColor.r>.96&&vColor.g<.24)outgoingLight+=vec3(4.,.29,.025)*smoothstep(-.48,.12,sin(localTime*3.9+site.x*.21));
   #include <opaque_fragment>
 `,
      );
  };
  const point = new T.Object3D();
  function prop(type, x, y, z, w, h, d, color, yaw = 0, tilt = 0) {
    point.position.set(x, y, z);
    point.rotation.set(0, yaw, tilt, "YXZ");
    point.scale.set(w, h, d);
    point.updateMatrix();
    rows[type].push([point.matrix.clone(), new T.Color(color)]);
  }
  const tank = (x, y, z, w, h, color) => prop(1, x, y, z, w, h, w, color);
  const deck = (x, y, z, w, h, d, color, angle = 0) =>
    prop(0, x, y, z, w, h, d, color, angle);
  const metal = 0x4a4d54,
    steel = 0x948676;
  // A luffing cable, counter-jib, cabin and travelling hook share the mill's
  // existing box instances. Anchor each mast outside the track clearance.
  function crane(x, y, z, angle) {
    const ochre = 0xe79831;
    const part = (u, v, w, h, depth, color, tilt = 0, side = 0) =>
      prop(
        0,
        x + u * cos(angle) + side * sin(angle),
        y + v,
        z - u * sin(angle) + side * cos(angle),
        w,
        h,
        depth,
        color,
        angle,
        tilt,
      );
    function tie(u, v, a, b, r, col, side = 0) {
      part(
        (u + a) * 0.5,
        (v + b) * 0.5,
        Math.hypot(a - u, b - v),
        r,
        r,
        col,
        Math.atan2(b - v, a - u),
        side,
      );
    }
    for (const side of [-1, 1]) {
      for (const u of [-1, 1]) part(u, -25, 0.26, 54, 0.26, ochre, 0, side);
      const step = compact ? 8 : 4;
      for (let floor = compact ? -48 : -52; floor < 0; floor += step) {
        tie(-1, floor, 1, floor + step, 0.16, ochre, side);
        tie(1, floor, -1, floor + step, 0.16, ochre, side);
        part(0, floor, 2.12, 0.18, 0.18, metal, 0, side);
      }
      part(12, 0, 54, 0.21, 0.21, ochre, 0, side);
      for (let i = -15; i < 39; i += 3) {
        tie(i, 0, i + 1.5, 1.65, 0.13, ochre, side);
        tie(i + 1.5, 1.65, i + 3, 0, 0.13, ochre, side);
      }
      tie(side * 1.65, 1, 0, 9, 0.27, ochre);
    }
    part(12, 1.65, 54, 0.22, 1.92, ochre);
    for (const end of [-14, 19, 38]) tie(0, 9, end, 1.65, 0.105, metal);
    part(-12, 0.7, 5.1, 3, 2.6, metal);
    part(2, -1.3, 2.9, 2.3, 2.7, ochre);
    part(2, -1.1, 3, 1.34, 2.78, 0x26465a);
    for (const u of [21.7, 22.3]) part(u, -5.6, 0.079, 11, 0.079, metal);
    part(22, -11.33, 1.04, 1.12, 0.81, ochre);
    for (const u of [-15, 39]) part(u, 2.06, 0.5, 0.54, 0.56, 0xff340d);
  }
  const spacing = (coast ? 47 : 24) * (compact ? 2 : 1);
  for (let i = 0; i < track.length; i += spacing) {
    for (const side of [-1, 1]) {
      if (track.at(i).deck) continue;
      const k = i + side * 322;
      const p = track.roadside(
        i,
        side * (coast ? 65 + seed(k) * 96 : 44 + seed(k) * 105),
      );
      const { x, z } = p;
      let nearest = Infinity;
      for (let j = 0; j < track.length; j += 8) {
        const q = track.frames[j].p;
        nearest = Math.min(nearest, (q.x - x) ** 2 + (q.z - z) ** 2);
      }
      if (
        nearest < 38 ** 2 ||
        placed.some(
          (q) => (x - q.x) ** 2 + (z - q.z) ** 2 < (coast ? 47 : 25) ** 2,
        )
      )
        continue;
      placed.push(p);
      const y = track.at(i).p.y,
        a = seed(k + 9) * PI;
      if (!coast && placed.length % 9 === 1)
        crane(x, y + 35 + 11 * seed(k + 63), z, a);
      if (coast) {
        // An archipelago of sea stacks with alternating lookout towers.
        if (seed(k + 4) < 0.46) continue;
        const h = 6 + seed(k + 20) * 21;
        for (let j = 0; j < (compact ? 3 : 7); j++) {
          const top = h * (1 - j * 0.112),
            r = 10 + seed(k + j) * 11;
          prop(
            3,
            x + sin(j * 2.4) * j * 2.3,
            -6,
            z + cos(j * 2.4) * j * 2.3,
            r / 2.51,
            (top + 6) / 1.872,
            r * 0.41,
            0xe5dbcb,
            a + j,
          );
        }
        if (placed.length % 3 === 0) {
          prop(2, x, h + 3, z, 6, 18, 6, 0xfaf4db);
          // Tapered masonry, narrow inset windows and a lantern gallery.
          tank(x, h - 2.3, z, 6.12, 0.92, 0x82786b);
          tank(x, h - 1.72, z, 5.95, 0.32, 0xbcb098);
          for (let storey = 0; storey < 4; storey++) {
            const level = 0.12 + storey * 3.42;
            const radius = 3 - (1.62 * (level + 6)) / 18;
            for (let face = 0; face < 4; face++) {
              const yaw = (face * PI) / 2;
              const offset = radius - 0.054;
              deck(
                x + offset * sin(yaw),
                h + level,
                z + offset * cos(yaw),
                0.55,
                1.32,
                0.26,
                0x20303b,
                yaw,
              );
              deck(
                x + offset * sin(yaw),
                h + level - 0.67,
                z + offset * cos(yaw),
                0.81,
                0.14,
                0.52,
                0xc6c0ac,
                yaw,
              );
            }
          }
          tank(x, h + 8, z, 4.1, 2.1, 0xc63519);
          tank(x, h + 11.46, z, 3.94, 0.55, 0xfaf4db);
          for (let j = 0; j < 12; j++) {
            const yaw = (j * PI) / 6;
            const at = (r, y, w, height, col, a = yaw) =>
              deck(
                x + r * sin(a),
                h + y,
                z + r * cos(a),
                w,
                height,
                0.095,
                col,
                a,
              );
            at(1.55, 13.08, 0.107, 1.86, metal);
            at(2.53, 12.86, 0.091, 1.26, metal);
            for (const level of [12.85, 13.48])
              at(2.45, level, 1.34, 0.068, metal, yaw + PI / 12);
          }
          tank(x, h + 12, z, 5.4, 0.55, metal);
          tank(x, h + 13, z, 3.1, 1.6, 0x23374b);
          prop(2, x, h + 14.5, z, 4.8, 1.5, 4.8, 0xc63519);
          tank(x, h + 15.46, z, 0.62, 0.42, metal);
          tank(x, h + 15.78, z, 0.48, 0.38, 0xff4517);
          tank(x, h + 16.81, z, 0.083, 1.72, metal);
        }
        continue;
      }
      const h = y + 8 + seed(k + 7) * 21;
      const patina = [0x69635e, 0x8f5e48, 0x474544, 0x686469][
        placed.length % 4
      ];
      deck(
        x,
        h - 4 - (h + 39) * 0.5,
        z,
        16 + 5 * seed(k),
        h + 39,
        17,
        patina,
        a,
      );
      deck(x, h - 4, z, 21, 0.56, 18, metal, a);
      // At tablet draw distances a service rail is subpixel. Keep the
      // roof ledge and stack silhouettes without submitting every fitting.
      if (!compact)
        for (const side of [-1, 1]) {
          const dx = side * 8.79 * sin(a),
            dz = side * 8.79 * cos(a);
          for (const y of [h - 3.61, h - 2.99, h - 2.48])
            deck(x + dx, y, z + dz, 21, 0.094, 0.1, steel, a);
          for (let k = -5; k <= 5; k++) {
            const u = x + dx + 2 * k * cos(a),
              v = z + dz - 2 * k * sin(a);
            deck(u, h - 3.05, v, 0.082, 1.32, 0.089, metal, a);
            if (k % 4 === 0) tank(u, h - 17, v, 0.22, 27, steel);
          }
        }
      for (let j = -1; j <= 1; j++) {
        const px = x + cos(a) * j * 6,
          pz = z - sin(a) * j * 6,
          top = h + seed(k + j * 9) * 23;
        tank(px, (h + top) * 0.5 - 2, pz, 2.5, top - h + 4, j ? steel : patina);
        if (!compact)
          for (const d of [0, 2.8, 5.6])
            tank(px, top - d, pz, 3.26, 0.45, metal);
        if (!j) {
          tank(px, top - 1.45, pz, 2.56, 1.96, 0xca4c28);
          tank(px, top + 0.37, pz, 0.68, 0.49, 0xff3811);
          if (placed.length % 3 === 1)
            stacks.push(new T.Vector3(px, top + 0.75, pz));
        }
      }
      // External process mains and elbows meet the vertical feeds at
      // the eaves. Keep the large silhouettes at tablet distances.
      const offset = 10.1 * (seed(k + 11) > 0.5 ? 1 : -1);
      const pipe = (u, v, r, length, across, color) => {
        prop(
          1,
          x + cos(a) * u + sin(a) * offset,
          h + v,
          z - sin(a) * u + cos(a) * offset,
          r,
          length,
          r,
          color,
          a,
          across ? PI * 0.5 : 0,
        );
      };
      const pipeY = -6.7 - 3.2 * seed(k + 84);
      for (const j of [-1, 1]) {
        const clr = j < 0 ? 0xa55529 : steel;
        const y = pipeY + 1.15 * j;
        pipe(0, y, 0.97, 17.9, true, clr);
        pipe(j * 8.65, y - 6.6, 1.02, 13.7, false, clr);
        pipe(j * 8.65, y - 0.93, 1.24, 0.32, false, metal);
        pipe(j * 8.65, y - 12.96, 1.24, 0.43, false, metal);
        // Recess the supply return into the wall behind the riser.
        const u = j * 8.65,
          zMid = offset * 0.81;
        prop(
          1,
          x + cos(a) * u + sin(a) * zMid,
          h + y - 13.19,
          z - sin(a) * u + cos(a) * zMid,
          1.04,
          4.5,
          1.04,
          clr,
          a - PI * 0.5,
          PI * 0.5,
        );
      }
      if (compact) continue;
      for (const side of [-1, 1]) {
        const dx = side * 11.2 * sin(a),
          dz = side * 11.2 * cos(a);
        prop(1, x + dx, h - 7, z + dz, 1.1, 26, 1.1, 0x9f522d, a, PI * 0.5);
        for (const j of [-1, 1])
          deck(
            x + dx + j * 9 * cos(a),
            h / 2 - 19,
            z + dz - j * 9 * sin(a),
            0.6,
            h + 31,
            0.62,
            metal,
            a,
          );
      }
    }
  }
  if (!coast) {
    // A backstop under the yards. Keep it below the lowest hollow.
    deck(298, -33, -120, 1970, 2, 1970, 0x6b4b36);
    if (!compact) {
      // The mill feeder crosses the basin north of the loop. Reuse the
      // district's instanced steel and its existing beacon shader.
      const stations = [-126, 75, 258, 460, 658];
      const z = -212;
      const girder = (a, b, width, color = metal) => {
        const from = new T.Vector3(...a),
          to = new T.Vector3(...b);
        point.position.lerpVectors(from, to, 0.5);
        point.scale.set(width, from.distanceTo(to), width);
        point.quaternion.setFromUnitVectors(point.up, to.sub(from).normalize());
        point.updateMatrix();
        rows[0].push([point.matrix.clone(), new T.Color(color)]);
      };
      for (const [i, x] of stations.entries()) {
        const leg = (h, j) => {
          const r = 1.26 + 5.2 * ((64 - h) / 92) ** 2;
          return [x + (j % 4 < 2 ? r : -r), h, z + (j % 3 === 0 ? r : -r)];
        };
        for (let h = -28; h < 64; h += 11.5) {
          for (let j = 0; j < 4; j++) {
            const next = (j + 1) % 4;
            girder(leg(h, j), leg(h + 11.5, j), 0.38);
            girder(leg(h, j), leg(h + 11.5, next), 0.185);
            girder(leg(h, next), leg(h + 11.5, j), 0.185);
            girder(leg(h, j), leg(h, next), 0.235);
          }
        }
        for (const h of [49, 61]) {
          const reach = h === 61 ? 8 : 11;
          deck(x, h, z, 0.82, 0.51, 2 * reach, steel);
          for (const sign of [-1, 1]) {
            const line = z + reach * sign;
            girder([x, h + 3, z], [x, h, line], 0.23, steel);
            tank(x, h - 1.44, line, 0.51, 2.88, 0x355856);
            if (!i) continue;
            const span = x - stations[i - 1];
            const wire = (t) => [
              x - t * span,
              h - 2.88 - 33 * t * (1 - t),
              line,
            ];
            for (let j = 0; j < 12; j++)
              girder(wire(j / 12), wire((j + 1) / 12), 0.116, 0x24242a);
          }
        }
        deck(x, 64, z, 3, 0.43, 3, steel);
        tank(x, 64.6, z, 0.62, 1.04, 0xff2b0a);
      }
    }
  }
  const shapes = [
    new T.BoxGeometry(),
    new T.CylinderGeometry(0.5, 0.5, 1, compact ? 6 : 9),
    new T.CylinderGeometry(0.23, 0.5, 1, 8),
  ];
  rows.forEach((list, j) => {
    if (!list.length) {
      shapes[j]?.dispose();
      return;
    }
    // The stacks stand in open water, where a hundred triangles read as a cone.
    if (j === 3)
      shapes[j] = compact
        ? reducedRock("granite", scans.granite)
        : scans.granite.clone();
    const seaCliff = !compact && textures.vault;
    const surface =
      j === 3 ? stoneMaterial("granite", 0xc2a788, 0.82, 1.35) : material;
    if (j === 3)
      surface.onBeforeCompile = (s) => {
        s.vertexShader =
          "varying vec3 rockPos;\n" +
          s.vertexShader.replace(
            "#include <begin_vertex>",
            "#include <begin_vertex>\nrockPos=(instanceMatrix*vec4(position,1.)).xyz;",
          );
        if (seaCliff) {
          s.uniforms.cliff = { value: seaCliff.map };
          s.uniforms.cliffBump = { value: seaCliff.normalMap };
          s.fragmentShader =
            "varying vec3 rockPos;uniform sampler2D cliff,cliffBump;\n" +
            s.fragmentShader
              .replace(
                "#include <map_fragment>",
                `
       // Weathered limestone in metres, bedded towards the water, with scrub
       // rooted on the shelves and a dark, wet tide line.
       vec3 facing=inverseTransformDirection(normalize(vNormal),viewMatrix);
       vec3 w=facing*facing;w*=w;w/=max(.001,w.x+w.y+w.z);
       vec3 q=rockPos*vec3(.071,.054,.071);
       vec3 face=w.x*texture2D(cliff,q.zy).rgb+w.y*texture2D(cliff,q.xz).rgb+w.z*texture2D(cliff,q.xy).rgb;
       float broad=texture2D(cliff,rockPos.xz*.013+rockPos.y*.009).g;
       float grit=dot(face,vec3(.3,.59,.11));
       float bed=rockPos.y*.55+2.4*broad+1.2*grit;
       float joint=1.-smoothstep(.03,.16+fwidth(bed),abs(fract(bed)-.5));
       vec3 lime=mix(vec3(grit),face,.45)*vec3(1.12,1.04,.92);
       lime*=(.62+1.2*broad)*(1.-.35*joint);
       float shelf=smoothstep(.3,.62,facing.y+.9*(broad-.2)+.5*(grit-.2));
       vec3 scrub=mix(vec3(.022,.041,.012),vec3(.082,.098,.03),smoothstep(.1,.4,grit+.4*broad))*(.55+1.7*grit);
       diffuseColor.rgb=mix(lime,scrub,shelf*smoothstep(-1.,3.5,rockPos.y+2.*broad)*.92);
       diffuseColor.rgb*=mix(vec3(.3,.33,.31),vec3(1.),smoothstep(-3.4,-.6,rockPos.y+grit*2.));
     `,
              )
              .replace(
                "#include <normal_fragment_maps>",
                `
       vec2 bx=texture2D(cliffBump,q.zy).rg*2.-1.,by=texture2D(cliffBump,q.xz).rg*2.-1.,bz=texture2D(cliffBump,q.xy).rg*2.-1.;
       vec3 relief=w.x*vec3(0.,bx.y,bx.x)+w.y*vec3(by.x,0.,by.y)+w.z*vec3(bz,0.);
       normal=normalize(normal+mat3(viewMatrix)*relief*(1.1-.5*shelf));
     `,
              );
          return;
        }
        s.fragmentShader =
          "varying vec3 rockPos;\n" +
          s.fragmentShader.replace(
            "#include <map_fragment>",
            `
       #include <map_fragment>
       vec3 mottling=texture2D(map,rockPos.xz*.131+rockPos.y*.074).rgb;
       float ledge=inverseTransformDirection(normalize(vNormal),viewMatrix).y;
       diffuseColor.rgb*=.51+1.63*mottling;
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.026,.12,.037)*(.53+mottling.r*2.),smoothstep(.24,.77,ledge+.41*mottling.r)*smoothstep(-1.,4.,rockPos.y));
       diffuseColor.rgb*=.41+.59*smoothstep(-2.8,-.84,rockPos.y+mottling.g*.81);
     `,
          );
      };
    const mesh = new T.InstancedMesh(shapes[j], surface, list.length);
    list.forEach(([matrix, color], i) => {
      mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(i, color);
    });
    mesh.name = "district";
    mesh.userData.skipProbe = compact;
    scene.add(mesh);
  });
}

// Scatter foliage in triangle coordinates, so the trunks stay planted even
// where the crest breaks into small spurs. One cutout draw for the entire valley.
export function canopy(group, track, positions, indices, map, floor = -5) {
  const snowy = track.id === 3,
    coast = track.id === 5;
  if (track.id < 2) return;
  const crowns = distantCrowns();
  const root = [],
    uv = [],
    size = [],
    index = [];
  const a = new T.Vector3(),
    b = new T.Vector3(),
    c = new T.Vector3();
  for (let i = 0; i < indices.length; i += 3) {
    if (seed(i + 7) > (snowy ? 0.53 : 0.83)) continue;
    a.fromArray(positions, indices[i] * 3);
    b.fromArray(positions, indices[i + 1] * 3);
    c.fromArray(positions, indices[i + 2] * 3);
    const point = a
      .clone()
      .lerp(b, seed(i + 1))
      .lerp(c, seed(i + 9) * 0.75);
    if (
      point.y < (coast ? 0.4 : floor) ||
      point.y > (snowy ? 42 : coast ? 84 : 106)
    )
      continue;
    const area = new T.Vector3().crossVectors(b.sub(a), c.sub(a));
    if (
      area.y < (coast ? 0.28 : 0.36) * area.length() ||
      // Small facets around a summit carry a tree now and then.
      area.y < 6 * seed(i + 83)
    )
      continue;
    const density =
      0.5 +
      0.3 * sin(0.071 * point.x + 0.035 * point.z) +
      0.2 * sin(point.z * 0.13);
    if (seed(i + 29) > 0.4 + density) continue;
    // Large patches have space for multiple crowns. Plant each one
    // directly in the source triangle, keeping all of them in one draw.
    const trees =
      1 + Math.min(3, Math.floor((area.y * density) / (coast ? 41 : 73)));
    for (let j = 0; j < trees; j++) {
      const key = i + 17971 * j;
      if (j) {
        const u = Math.sqrt(seed(key + 57)),
          v = seed(key + 29);
        point
          .copy(a)
          .addScaledVector(b, u * (1 - v))
          .addScaledVector(c, u * v);
        if (point.y < (coast ? 0.4 : floor)) continue;
      }
      const h =
        (coast ? 4.1 : 6) *
        (0.69 + 1.34 * seed(key + 20) + 0.54 * density) *
        (j ? 0.72 : 1) *
        (crowns ? (coast ? 1.35 : snowy ? 1.72 : 1.5) : 1);
      const broad = coast || (!snowy && seed(i + 27) > 0.89);
      const draw = seed(key + 71);
      const kind = crowns
        ? crownTiles[
            coast ? (draw > 0.72 ? 2 : 3) : snowy || draw < 0.72 ? 0 : 1
          ]
        : null;
      const width = kind
        ? kind[1] * (0.88 + 0.3 * seed(key + 47)) * (snowy ? 0.74 : 1)
        : (broad ? 0.85 : 0.43) + seed(key + 47) * 0.32;
      const k = root.length / 3;
      for (const [x, y] of [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
      ]) {
        root.push(point.x, point.y - h * 0.135, point.z);
        const flip = seed(key) > 0.5 ? 1 - x : x;
        if (kind) uv.push((kind[0] + 0.012 + flip * 0.976) / 4, y);
        else
          uv.push(
            (broad ? 830 + flip * 420 : 441 + flip * 349) / 1254,
            1 - (414 - y * 411) / 1254,
          );
        size.push((x - 0.5) * h * width, y * h, y, seed(key + 13));
      }
      index.push(k, k + 1, k + 2, k, k + 2, k + 3);
    }
  }
  const g = new T.BufferGeometry();
  g.setIndex(index);
  for (const [key, values, n] of [
    ["position", root, 3],
    ["uv", uv, 2],
    ["offset", size, 4],
  ])
    g.setAttribute(key, new T.Float32BufferAttribute(values, n));
  const mat = new T.MeshBasicMaterial({
    map: crowns || map,
    alphaTest: crowns ? 0.3 : 0.4,
    alphaToCoverage: true,
    side: T.DoubleSide,
  });
  if (crowns) mat.customProgramCacheKey = () => "crowns-" + track.id;
  mat.onBeforeCompile = (s) => {
    s.uniforms.sunAxis = {
      value: new T.Vector3(...sunlight[track.id]).normalize(),
    };
    s.vertexShader =
      "uniform vec3 sunAxis;attribute vec4 offset;varying vec3 tones;varying vec3 place;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `
   vec3 right=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));
   vec3 transformed=position+right*offset.x+vec3(0.,offset.y,0.);
   // Light the crown on the side facing the actual sun, even as the
   // cutout turns to face the driver. Let deep stands share a shadow.
   float side=dot(right,sunAxis)*offset.x;
   float key=smoothstep(-2.,3.,side+1.9*offset.z+sin(dot(position.xz,vec2(.17,.061))));
   float back=max(0.,dot(normalize(position-cameraPosition),sunAxis));
   tones=vec3(offset.zw,key+.26*back*back*offset.z);place=transformed;
   `,
      );
    s.fragmentShader =
      "varying vec3 tones;varying vec3 place;\n" +
      s.fragmentShader.replace(
        "#include <map_fragment>",
        crowns
          ? `
   #include <map_fragment>
   // The chart already holds sky occlusion between the leaves. Add only
   // the course sun, the shade of the stand and slight species drift.
   float key=clamp(tones.z,0.,1.25);
   ${snowy ? "float texel=diffuseColor.g;" : ""}
   diffuseColor.rgb*=mix(vec3(.4,.48,.6),vec3(1.62,1.5,1.2),key)*(.42+.58*tones.x)*(.72+.5*tones.y);
   ${coast ? "float glade=.5+.5*sin(place.x*.031+1.7*sin(place.z*.023))*sin(place.z*.037+tones.y);diffuseColor.rgb*=mix(vec3(1.05,1.12,1.),vec3(1.95,1.7,1.12),glade*(.35+.65*tones.y));" : ""}
   ${
     snowy
       ? `// Snow lies on the upper side of the boughs. The needles below it stay
   // dark, so each tree keeps its own outline within the stand.
   float bough=smoothstep(.025,.095,texel);
   diffuseColor.rgb*=vec3(.42,.56,.5)*mix(.45,1.,smoothstep(.0,.6,tones.x));
   float load=bough*smoothstep(.1,.75,tones.x+.3*tones.y)*(.26+.64*tones.y);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.6,.68,.78)*(.3+.66*key),clamp(load,0.,.8));`
       : ""
   }
   `
          : `
   #include <map_fragment>
   float top=tones.x;
   diffuseColor.rgb*=mix(vec3(.13,.23,.32),vec3(1.09,1.12,.97),top)*(.56+tones.y*.86);
   diffuseColor.rgb*=mix(vec3(.26,.4,.58),vec3(1.31,1.14,.84),tones.z);
   float colour=smoothstep(-1.,1.,sin(place.x*.106+place.z*.24)+.44*tones.y);
   diffuseColor.rgb*=mix(vec3(.72,.94,1.07),vec3(1.24,1.03,.72),colour);
   ${snowy ? "diffuseColor.rgb+=vec3(.45,.63,.84)*top*smoothstep(.016,.074,diffuseColor.g);" : ""}
   `,
      );
    valleyFog(s);
  };
  const grove = new T.Mesh(g, softFoliage(mat));
  grove.layers.enable(2);
  grove.renderOrder = 4;
  group.add(grove);
}
