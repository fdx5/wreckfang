import { icefall } from "./icefall.js";
import * as T from "three";
import { spans } from "./regions.js";
import { textures } from "./scenery.js";

const { sin, cos, PI, abs } = Math;
const hash = (i) => abs(sin(i * 39.41 + 2.29) * 19882.422) % 1;

// Give each face its own chart in metres. The normal map follows the
// bevels and bedding, while the larger mineral streaks continue in world space.
export function formationMaterial(id, weathering) {
  if (id === 1) return null;
  const stone = textures.vault || textures.rocks_ground_05;
  const mat = new T.MeshStandardMaterial({
    ...stone,
    vertexColors: true,
    side: T.DoubleSide,
    roughness: 0.86,
    normalScale: new T.Vector2().setScalar(id === 3 ? 0.48 : 1.64),
  });
  const firn = id === 3 ? textures.firn : null;
  mat.defines = { ...mat.defines, REGION: id, FIRN_MAP: Number(!!firn) };
  mat.onBeforeCompile = (s) => {
    if (firn) s.uniforms.firnMap = { value: firn };
    s.uniforms.fractureMap = { value: weathering };
    s.vertexShader =
      "varying vec3 shelf;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nshelf=position;",
      );
    s.fragmentShader =
      "uniform sampler2D fractureMap,firnMap;varying vec3 shelf;\n" +
      s.fragmentShader
        .replace(
          "#include <map_fragment>",
          `
     // Crossfade two differently scaled charts over broad erosion patches.
     // Keep a common weight for the pigment and the relief.
     float field=texture2D(map,shelf.xz*.058+shelf.y*.022).g;
     float blend=smoothstep(.07,.33,field);
     vec2 altUV=vMapUv*vec2(-.68,1.24)+vec2(.381,.647);
     vec3 face=mix(texture2D(map,vMapUv).rgb,texture2D(map,altUV).rgb,blend);
     vec2 root=shelf.xz*.026;
     vec2 grainUV=vec2(root.x-.7*root.y,shelf.y*.075);
     float chip=texture2D(map,vMapUv*3.71+root).g;
     float weather=texture2D(map,grainUV+face.rg*.064).g;
     float bed=shelf.y+.48*sin(dot(root,vec2(2.16,3.25)))+.47*weather+.32*face.g;
     float deposit=texture2D(map,vec2(root.x+root.y,bed*.29)).r;
     vec3 rockN=inverseTransformDirection(normalize(vNormal),viewMatrix);
     float up=abs(rockN.y);
     float film=0.;
     // Strata cross chart boundaries. Filter the narrow bedding planes
     // before differentiating the same field for displacement shading.
     float layer=bed*.42+dot(root,vec2(.54,-.84))+.17*deposit;
     #if REGION == 3
       layer+=dot(root,vec2(4.6,3.1))+.46*field;
     #endif
     float aa=1.-smoothstep(.055,.27,fwidth(layer));
     float edge=abs(fract(layer)-.5);
     float parting=(1.-smoothstep(.008,.065,edge))*aa*(1.-up);
     float lip=(1.-smoothstep(.025,.13,abs(edge-.113)))*aa;
     float inclusion=smoothstep(.29,.76,.48+.32*sin(layer*1.52)+.71*(field-.23)+.25*weather);
     float stain=smoothstep(.14,.37,weather+field*.41+.31*chip);
     float strata=.051*inclusion+.036*lip-.083*parting;
     #if REGION == 0
       float oxide=smoothstep(.08,.48,deposit+.37*chip);
       vec3 beds=mix(vec3(.48,.28,.22),vec3(1.35,1.17,.92),oxide);
       diffuseColor.rgb*=face*beds*(.59+weather*2.24+chip*.96);
       vec3 pigment=mix(vec3(.59,.46,.44),vec3(1.39,1.49,1.51),inclusion);
       pigment=mix(pigment,vec3(1.68,1.91,2.17),lip*stain*.67);
       diffuseColor.rgb*=pigment*mix(vec3(.68,.63,.59),vec3(1.12),stain);
       // Desert varnish collects in wet vertical grooves. Bleached
       // sandstone interrupts it along the softer sedimentary beds.
       float runoff=texture2D(map,vec2(root.x*7.-root.y*8.+face.r*.086,shelf.y*.026)).g;
       float varnish=smoothstep(.174,.437,runoff+.37*field+.16*deposit)*(1.-up);
       float ash=smoothstep(.59,.86,.42+.34*sin(layer*1.18)+.26*deposit+.24*weather);
       diffuseColor.rgb*=mix(vec3(1.19,1.04,.93),vec3(.23,.25,.34),varnish);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.59,.318,.173)*(.35+2.07*face.g),ash*(.81-.52*varnish));
       strata+=.045*ash-.058*varnish;
     #elif FIRN_MAP
       // A world-space stress field crosses chart and mesh boundaries.
       // The brittle surface and the deeper layer have different optical
       // paths. Only the latter shifts with the viewing angle.
       float upward=gl_FrontFacing?rockN.y:-rockN.y;
       vec3 axis=rockN*rockN;
       float axisW=smoothstep(.18,.82,axis.x/max(.001,axis.x+axis.z));
       vec3 vs=normalize(cameraPosition-shelf);
       vec3 flow=shelf*vec3(.073,.051,.073);
       float compress=.022*sin(dot(shelf.xz,vec2(.24,-.157))+.52*shelf.y);
       flow.y+=.031*field+compress;
       flow.xz+=.009*vec2(face.g,weather)+.016*sin(.49*shelf.y+shelf.xz*.32);
       vec3 wall=mix(texture2D(firnMap,flow.xy).rgb,texture2D(firnMap,flow.zy).rgb,axisW);
       vec2 below=vec2(.61*shelf.x+.72*shelf.z,shelf.y+.17*shelf.z)*vec2(.118,.091);
       vec3 travel=refract(-vs,gl_FrontFacing?rockN:-rockN,.763);
       below+=(travel.xy+.63*travel.zy)*.026+vec2(.057*field,compress);
       vec3 old=texture2D(firnMap,below).rgb;
       float lee=smoothstep(.08,.42,weather+.38*field);
       float wind=texture2D(map,shelf.xz*.139+flow.y+.079*face.rg).g;
       float ledge=upward+.37*(wind-.18)+.32*(field-.17)+.22*(face.r-.21);
       float cornice=smoothstep(.12,.5,ledge+.14*wall.b-.13*wall.r);
       float hoar=smoothstep(.23,.67,field*.76+wind*.46+chip*.22+.23*wall.g-.21*wall.r);
       float snow=clamp(cornice+.28*hoar,0.,1.);
       float body=clamp(.34+.41*sin(layer*1.1)+.33*lee+.26*weather-.26*old.r,0.,1.);
       // Light traverses more clear ice inside fissures. Cloudy crushed
       // edges scatter light back before the red wavelengths are absorbed.
       vec3 core=mix(vec3(.045,.15,.215),vec3(.27,.46,.55),body);
       float trail=wall.b*(.26+.41*lee);
       float milk=clamp(.52*hoar+trail+.27*old.b+.19*wind,0.,.86);
       vec3 iceBody=mix(core,vec3(.66,.76,.82),milk);
       iceBody*=.64+.77*face.g+.32*chip+.33*field;
       iceBody*=1.-.43*old.r;
       iceBody+=vec3(.104,.217,.245)*old.g;
       iceBody=mix(iceBody,vec3(.008,.048,.092),wall.r*.88);
       iceBody+=vec3(.35,.422,.484)*wall.g*(.51+.45*lee);
       vec3 powder=vec3(.86,.885,.915)*(.66+.34*wind+.24*chip+.26*face.g);
       diffuseColor.rgb*=mix(iceBody,powder,snow)*(.68+.32*smoothstep(-.74,.18,upward));
       film=(1.-snow)*(.91-.48*wall.b);
       strata=.049*field+.067*wind+.068*face.r+.092*snow-.174*wall.r+.039*wall.g-.014*parting;
     #elif REGION == 3
       // Ice is dense and blue below the firn line. Long transparent
       // seams reveal the older, tilted layers through adjoining blocks.
       float foldY=shelf.y*.48+dot(shelf.xz,vec2(.061,-.084))+.17*sin(dot(shelf.xz,vec2(.22,.16)));
       float shear=foldY+.043*face.g+.19*field+.058*weather;
       float column=texture2D(map,vec2(dot(shelf.xz,vec2(.37,.33))+.067*field,shelf.y*.036)).g;
       float upward=gl_FrontFacing?rockN.y:-rockN.y;
       // Wind strips the exposed wall. Thin snow fingers persist in
       // the lee of a crack and build a soft, irregular rim on ledges.
       vec2 fall=vec2(dot(shelf.xz,vec2(.173,-.244)),shelf.y*.049);
       vec3 flutes=texture2D(map,fall+.124*face.gr+weather*.087).rgb;
       float scour=smoothstep(.043,.31,flutes.g+.4*column-.32*chip);
       float snow=smoothstep(.23,.71,upward+.39*field+.32*chip+.25*scour-.18);
       float rind=smoothstep(.11,.46,column+.41*face.g+.12*deposit);
       float dust=smoothstep(.29,.7,field+weather*.52+.14*rind+.15*sin(shear*2.9));
       float rate=fwidth(shear);
       float ribbon=(1.-smoothstep(.018,.073+rate,abs(fract(shear)-.5)))*(1.-smoothstep(.035,.18,rate));
       float base=smoothstep(.15,.78,.36+.22*sin(shear*2.68)+.42*field+.24*column);
       vec3 glass=mix(vec3(.006,.052,.098),vec3(.023,.319,.36),base);
       vec3 cloudy=mix(vec3(.13,.36,.46),vec3(.63,.82,.89),rind);
       vec3 shell=mix(glass,cloudy,clamp(.19+.44*dust+.38*rind,0.,1.));
       // Intersect folded melt lines and finer stress cracks. Feather
       // subpixel fractures in screen space to avoid crawling at speed.
       float tear=dot(shelf.xz,vec2(.46,.21))+.103*shelf.y+.21*weather+.63*field;
       float cut=abs(fract(tear)-.5);
       float crack=(1.-smoothstep(.006,.026,cut))*(1.-smoothstep(.01,.14,fwidth(tear)));
       shell*=.59+.91*face.g+.44*chip;
       shell+=vec3(.33,.52,.64)*crack*(.28+.61*rind);
       shell*=.69+.48*rind;
       shell+=vec3(.19,.26,.24)*ribbon*(.46+.54*rind);
       float cleft=smoothstep(.29,.77,scour-.45*upward+.23*weather-.36*rind);
       vec3 slate=vec3(.046,.069,.081)*(.29+1.91*face.g+1.27*flutes.r+.92*deposit);
       shell=mix(shell*(.69+.43*rind+.3*chip),slate,.59*cleft);
       // Trace vertical melt channels continuously across chart seams.
       // Sample the steepest projections in world metres, then let wind
       // redistribute the snow into the resulting recesses.
       vec2 projected=rockN.xz*rockN.xz;
       float sideWeight=projected.x/max(.0001,projected.x+projected.y);
       vec3 flowUV=shelf*vec3(.263,.053,.263);
       flowUV.xz+=.054*sin(.91*shelf.y+shelf.zx*.71)+.093*field;
       float ribs=mix(texture2D(map,flowUV.xy).g,texture2D(map,flowUV.zy).g,sideWeight);
       float foot=smoothstep(.12,.44,ribs+.31*chip+.19*weather);
       float channel=smoothstep(.13,.54,.49-ribs+.23*column-.53*face.r);
       // Windblown coverage varies across a single face, even on a broad cap.
       float wind=texture2D(map,shelf.xz*.177+shelf.y*.081+face.rg*.14).g;
       float firn=.43*wind+.24*foot+.56*upward+.12*field+.12*chip-.21*channel;
       snow=smoothstep(.35,.81,firn+.14*snow);
       shell=mix(shell*vec3(.81,1.06,1.),vec3(.014,.168,.219)*(.47+1.39*ribs),channel*.61);
       shell+=vec3(.097,.152,.175)*foot*(.51+crack);
       vec3 powder=vec3(.83,.901,.94)*(.43+.61*wind+.41*chip+.34*foot+.29*face.r);
       diffuseColor.rgb*=mix(shell,powder,snow);
       diffuseColor.rgb*=.64+.36*smoothstep(-.67,.13,upward+.21*scour);
       film=(1.-snow)*(.95-.37*dust);
       strata=.013*ribbon-.012*parting+.022*column+.047*flutes.r-.041*cleft+.081*foot+.12*wind+.104*snow-.061*channel;
     #elif REGION == 5
       film=1.-smoothstep(-2.95,-.54,shelf.y+weather*.96);
       diffuseColor.rgb*=face*mix(vec3(.42,.46,.51),vec3(1.19,1.06,.87),smoothstep(.12,.63,weather+deposit*.56));
       diffuseColor.rgb*=mix(vec3(1.),vec3(.23,.35,.37),film);
     #else
       float matting=smoothstep(.31,.78,.53*up+weather+.46*deposit+chip*.6);
       vec3 granite=vec3(.75,.81,.86)*dot(face,vec3(.27,.6,.13));
       vec3 lichen=face*vec3(.57,1.03,.32);
       diffuseColor.rgb*=mix(granite,lichen,matting)*(.46+chip*1.87+weather);
       film=(1.-matting)*smoothstep(.1,.48,deposit);
     #endif
     #if REGION == 3
       diffuseColor.rgb*=1.-.23*parting*(1.-snow);
     #else
       diffuseColor.rgb*=1.-.62*parting;
     #endif
     #if REGION != 0 && REGION != 3
       diffuseColor.rgb*=mix(vec3(.59,.64,.61),vec3(1.23,1.2,1.08),.51*inclusion+.49*stain);
     #endif
     // Stone flakes, chipped lips and mineral joints share one relief
     // field. Work in physical face coordinates, including steep returns.
     vec3 flaws=texture2D(fractureMap,vMapUv*vec2(.72,1.27)+root*.32).rgb;
     #if REGION == 3
       float reach=1.-smoothstep(42.,139.,length(vViewPosition));
     #else
       float reach=1.-smoothstep(21.,81.,length(vViewPosition));
     #endif
     float splitLine=flaws.r*reach*(.58+.42*(1.-up));
     float peel=flaws.g*reach;
     float patina=smoothstep(.12,.37,weather+.31*face.g);
     #if REGION == 3
       // Scatter light on the chipped edges instead of staining them brown.
       diffuseColor.rgb*=1.-.49*splitLine;
       diffuseColor.rgb+=vec3(.18,.28,.32)*peel*film;
     #else
     diffuseColor.rgb*=1.-.73*splitLine-.32*peel;
     diffuseColor.rgb*=mix(vec3(1.),vec3(.74,.68,.56),patina*(1.-up)*.51);
     #endif
     #if REGION == 0 && defined(USE_AOMAP)
       // Registered height / roughness channels follow both eroded charts.
       vec3 deposits=mix(texture2D(aoMap,vMapUv).rgb,texture2D(aoMap,altUV).rgb,blend);
       float fissure=1.-smoothstep(.23,.63,deposits.b);
       diffuseColor.rgb*=vec3(1.08,.78,.63)*(1.-.51*fissure);
       strata+=.077*(deposits.b-.61);
     #endif
     float relief=(flaws.b*.011-.009*peel-.026*splitLine+.029*chip+strata)*reach;
   `,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
        vec2 A=texture2D(normalMap,vMapUv).rg*2.-1.;
        vec2 B=(texture2D(normalMap,altUV).rg*2.-1.)*vec2(-1.,1.);
        vec3 tx=dFdx(-vViewPosition),ty=dFdy(-vViewPosition);
        vec3 ax=cross(ty,normal),ay=cross(normal,tx);
        float det=dot(tx,ax);
        vec3 grad=(ax*dFdx(relief)+ay*dFdy(relief))*sign(det)/max(abs(det),1e-5);
        #if REGION == 3
          // Limit the high-frequency slope on white snow and clear ice.
          #if FIRN_MAP
           grad*=(.36+.56*film)*inversesqrt(1.+dot(grad,grad)*1.97);
          #else
           grad*= (.56+.56*film)*inversesqrt(1.+dot(grad,grad)*1.62);
          #endif
        #endif
        normal=normalize(normalize(tbn*vec3(mix(A,B,blend)*normalScale,1.))-grad);
        `,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          "#include <roughnessmap_fragment>\nroughnessFactor=mix(.91,.33,film);\n #if REGION == 0 && defined(USE_AOMAP)\n roughnessFactor=clamp(deposits.g+.19+.14*fissure,.44,.92);\n #endif\n",
        );
    if (id === 3)
      s.fragmentShader = s.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
      // Shallow forward scatter within the clear ice. The vertex tint
      // darkens the recessed underside even under a bright winter sky.
      float grazing=1.-abs(dot(normal,normalize(vViewPosition)));
      float forwardIce=max(0.,dot(normalize(-vViewPosition),directionalLights[0].direction));
      float wrap=smoothstep(-.71,.34,dot(normal,directionalLights[0].direction));
      float through=pow(forwardIce,3.)*(.28+.72*grazing);
      outgoingLight+=vec3(.013,.127,.148)*film*vColor.g*(.25+.6*wrap+grazing*grazing+1.56*through);
      outgoingLight+=vec3(.053,.073,.075)*snow*through*vColor.g;
      #if FIRN_MAP
       outgoingLight+=vec3(.18,.26,.31)*wall.g*(.19+through+.32*grazing)*(1.-snow);
      #endif
      #include <opaque_fragment>
    `,
      );
  };
  return mat;
}

// Separate UV charts share a physical corner. Blend normals there once
// while building the mesh, retaining sharp breaks at recessed joints.
export function weatherEdges(normals, joints, ice = false) {
  const mean = new T.Vector3(),
    v = new T.Vector3();
  for (const indices of joints.values()) {
    mean.set(0, 0, 0);
    for (const i of indices) mean.add(v.fromBufferAttribute(normals, i));
    mean.normalize();
    for (const i of indices) {
      v.fromBufferAttribute(normals, i);
      const weight = ice
        ? T.MathUtils.smoothstep(v.dot(mean), 0.05, 0.81) * 0.94
        : T.MathUtils.smoothstep(v.dot(mean), 0.22, 0.77) * 0.79;
      v.lerp(mean, weight).normalize();
      normals.setXYZ(i, v.x, v.y, v.z);
    }
  }
}

// Bisect long exposed edges once, in world space. UV islands keep their
// own attributes but share the displaced point and its smoothing group.
export function splitIce(data, refine = false) {
  const { pos, uv, colors, joints, index } = data;
  const points = [];
  for (const [p, ids] of joints) {
    // Face tints describe broad glacial recesses. Carry the average
    // across chart seams before interpolation to avoid horizontal bands.
    for (const i of ids) points[i] = p;
    if (!refine && ids.length > 1) {
      for (let channel = 0; channel < 3; channel++) {
        let avg = 0;
        for (const i of ids) avg += colors[i * 3 + channel];
        avg /= ids.length;
        for (const i of ids)
          colors[i * 3 + channel] = 0.87 * avg + 0.13 * colors[i * 3 + channel];
      }
    }
  }
  const edges = new Map(),
    out = [];
  const threshold = refine ? 3.65 : 5.76;
  const chart = new Map();
  function cut(a, b) {
    const p = points[a],
      q = points[b];
    if (!p || !q || p.distanceToSquared(q) < threshold) return -1;
    // A face diagonal can share its UV and normal. A boundary between
    // separate texture charts shares only the displaced position.
    const pair = Math.min(a, b) * points.length + Math.max(a, b);
    if (chart.has(pair)) return chart.get(pair);
    const l = joints.get(p)[0],
      r = joints.get(q)[0];
    const key = Math.min(l, r) * points.length + Math.max(l, r);
    let m = edges.get(key);
    if (!m) {
      m = p.clone().lerp(q, 0.5);
      const t = 2.26 * m.x + 0.83 * m.y + 1.17 * m.z;
      const amp = refine
        ? Math.min(0.253, p.distanceTo(q) * 0.079)
        : Math.min(0.29, p.distanceTo(q) * 0.061);
      m.x += amp * sin(t);
      m.z += amp * cos(t * 1.53);
      m.y += amp * 0.66 * sin(t * 0.51);
      if (refine) {
        const drift = sin(0.92 * m.x + 0.74 * m.y - 1.67 * m.z);
        // Broken cornices on the exposed top, less undercut at the foot.
        m.y += amp * (0.48 + 1.29 * drift) * T.MathUtils.smoothstep(m.y, -3, 4);
        m.z += amp * 0.66 * drift;
        // Long edges follow recessed flutes with narrower, raised ribs.
        const melt =
          sin(2.7 * m.x - 1.67 * m.z + 0.24 * m.y) +
          0.46 * cos(5.78 * m.x + 3.41 * m.z);
        m.x += amp * 0.63 * melt;
        m.z -= amp * 0.48 * melt;
      }
      joints.set(m, []);
      edges.set(key, m);
    }
    const k = pos.length / 3;
    chart.set(pair, k);
    joints.get(m).push(k);
    pos.push(m.x, m.y, m.z);
    for (let i = 0; i < 2; i++) uv.push(0.5 * (uv[2 * a + i] + uv[2 * b + i]));
    for (let i = 0; i < 3; i++)
      colors.push(0.5 * (colors[3 * a + i] + colors[3 * b + i]));
    return k;
  }
  function triangle(a, b, c, ab, bc, ca) {
    if (ab < 0 && bc < 0 && ca < 0) {
      out.push(a, b, c);
      return;
    }
    if (ab < 0 || (bc < 0 && ca >= 0)) return triangle(b, c, a, bc, ca, ab);
    if (bc < 0) out.push(a, ab, c, ab, b, c);
    else if (ca < 0) out.push(a, ab, c, ab, b, bc, ab, bc, c);
    else out.push(a, ab, ca, ab, b, bc, ca, bc, c, ab, bc, ca);
  }
  for (let i = 0; i < index.length; i += 3) {
    const a = index[i],
      b = index[i + 1],
      c = index[i + 2];
    triangle(a, b, c, cut(a, b), cut(b, c), cut(c, a));
  }
  data.index = out;
}

// A stack of irregular, broken rock beds. Radius changes independently
// at each corner. Project into the banked road frame only after cutting the
// profile so the toe cannot push past the guardrail on the inside of a bend.
export function formBank(track, s, side, emit, crag = null) {
  const id = track.id,
    ice = id === 3,
    coast = id === 5,
    mesa = id === 0,
    wood = id === 2 || id === 4;
  if (id === 1 || s < 117 || s > track.length - 114) return;
  const seed = s + side * 1367 + id * 7149;
  const r = (n) => hash(n + seed);
  s += Math.floor(11 * r(951)) - 5;
  const k = track.at(s).k * side;
  if (k > 0.018 || spans[id].some(([l, h]) => s > l - 13 && s < h + 13)) return;
  for (let j = -12; j <= 12; j += 2) {
    const a = track.at(s + j);
    if (
      a.cave ||
      a.gap ||
      a.ramp ||
      a.deck ||
      a.loop ||
      a.landing ||
      a.works * side > 0 ||
      (id === 2 && (s + j) % 610 < 76)
    )
      return;
  }
  // Keep the sea and the inside of hairpins open.
  if (coast && side < 0) return;
  const mass =
    0.49 +
    0.29 * sin(s * 0.037 + side * 2.5) +
    0.19 * cos(s * 0.067 + id) +
    0.21 * r(37);
  if (mass < 0.32 || r(89) < (k > 0.004 ? 0.53 : 0.12)) return;
  if (ice && crag) return crag(s, mass, r);
  if (ice) return icefall(track, s, side, mass, r, emit);
  const height = mesa
    ? 7 + mass * 16
    : coast
      ? 3 + mass * 7
      : 2 + mass * (id === 2 ? 5 : 7);
  const radius = mesa ? 5.7 : coast ? 2.2 : 3.8;
  const foot = coast ? -3.4 : -1.55;
  const pitch = (r(84) - 0.5) * 0.41;
  const count = (mesa || wood ? 2 : coast ? 4 : 3) + Math.floor(r(279) * 3);
  const width = mesa ? 6.1 : coast ? 2.48 : 5.3;
  for (let j = 0; j < count; j++) {
    const key = j * 211;
    const along = (j - (count - 1) * 0.5) * width;
    const centre = s + along + (r(key + 251) - 0.5) * width * 0.62;
    const setback = (wood ? 12.78 : mesa ? 14.9 : 13.16) + r(key + 44) * 2.8;
    const tall = height * (0.45 + 0.59 * r(key + 2)) * (1 - 0.041 * abs(along));
    const depth = radius * (0.8 + 0.52 * r(key + 6));
    const half = width * (0.56 + 0.31 * r(key + 3));
    const tilt = (r(key + 79) - 0.5) * (mesa ? 2.1 : 0.89);
    const layers = mesa
      ? 3 + Math.floor(3 * r(key + 381))
      : coast
        ? 2
        : 2 + Math.floor(2 * r(key + 341));
    const edges = coast ? 8 : 14;
    const cuts = [];
    // A common fracture direction through the entire stack. Preserve the
    // sharp corners of a broken slab instead of tapering every bed evenly.
    const jointAngle = r(key + 61) * 2 * PI;
    const jointDepth = (mesa ? 0.31 : 0.24) * (0.65 + 0.56 * r(key + 63));
    const bevel = (x) => Math.sign(x) * abs(x) ** (mesa ? 0.72 : 0.84);
    for (let n = 0; n < edges; n++) {
      const q = ((n + 0.34 * r(key + n + 4)) * 2 * PI) / edges;
      const slot = Math.max(0, cos(q * 3 + jointAngle)) ** 5;
      const block = 1 - jointDepth * slot;
      cuts.push([
        bevel(cos(q)) * half * block * (0.79 + 0.32 * r(key + n + 68)),
        bevel(sin(q)) * depth * block * (0.78 + 0.32 * r(key + n + 93)),
        slot,
      ]);
    }
    // Spend the corners of the buried back wall on an exposed cleft.
    // One shoulder and one recess per fault keep the cap fan watertight.
    if (!coast) {
      const fault = Math.floor(edges * (0.61 + 0.22 * r(key + 525)));
      const [z, x] = cuts[fault],
        [dz, dx] = cuts[fault + 1];
      const depthScale = 0.49 + 0.29 * r(key + 522);
      const mix = (t, scale, slot) => [
        (z + (dz - z) * t) * scale,
        (x + (dx - x) * t) * scale,
        slot,
      ];
      cuts.splice(fault + 1, 0, mix(0.31, 1.08, 0), mix(0.59, depthScale, 1));
      cuts.splice(3, 1);
      cuts.splice(1, 1);
    }
    const scale =
      (mesa ? 0.14 : wood ? 0.28 : 0.19) * (0.82 + 0.37 * r(key + 333));
    // The stepped cap, recessed joint and basal apron are separate
    // surfaces, including their returns when seen from behind.
    const ring = (y, radius, level, split) =>
      cuts.map(([z, x, slot], n) => {
        const t = (y - foot) / (tall - foot);
        const size =
          radius * (1 - (mesa ? 0.26 + 0.18 * r(key + 124) : 0.24) * t) +
          // A persistent vertical fault limits unsupported overhangs.
          split *
            (0.21 * (r(key + n + level * 11) - 0.5) +
              0.42 * (r(key + n + 165) - 0.5));
        const offset = z * size + tilt * t + (r(key + 453) - 0.5) * half * t;
        const vertical =
          y +
          pitch * offset -
          slot * Math.max(0, t) * tall * 0.16 +
          (0.15 + abs(pitch) * 0.4) * x +
          (r(key + n + 302) - 0.5) * (mesa ? 1.29 : 0.41) * (0.58 + 0.4 * t);
        const dist = Math.max(
          11.85,
          setback + depth + x * size + t * (mesa ? 1.55 : tilt),
        );
        return track.roadside(centre + offset, dist * side, vertical);
      });
    const stone = mesa
      ? [0xe6b89d, 0xb99783, 0xffdcbb, 0xe9b18f][j % 4]
      : wood
        ? 0xb8c5a4
        : 0xaba89b;
    let prev = ring(foot - 2.4, 1.16, 0, 0.14);
    const base = prev;
    // Unwrap the entire stack as one continuous chart. Use arclength
    // along the walls so narrow ledges do not stretch the normal map.
    const arc = [r(key)],
      rise = base.map((p) => p.y * scale);
    for (let a = 0; a < edges; a++)
      arc.push(
        arc[a] + 0.67 * scale * base[a].distanceTo(base[(a + 1) % edges]),
      );
    function belt(row, tint) {
      const next = row.map((p, i) => rise[i] + scale * p.distanceTo(prev[i]));
      const colour = new T.Color(stone).multiplyScalar(tint);
      const shaded = new T.Color();
      for (let a = 0; a < edges; a++) {
        const b = (a + 1) % edges;
        const u = arc[a],
          v = arc[a + 1];
        emit(
          prev[a],
          prev[b],
          row[b],
          row[a],
          [u, rise[a], v, rise[b], v, next[b], u, next[a]],
          shaded
            .copy(colour)
            .multiplyScalar(1 - 0.408 * (cuts[a][2] + cuts[b][2])),
        );
      }
      for (let n = 0; n < edges; n++) rise[n] = next[n];
      prev = row;
    }
    for (let t = 1; t <= layers; t++) {
      const end =
        foot +
        (tall - foot) *
          (t / layers +
            (t === layers ? 0 : ((r(key + 122 + t) - 0.5) * 0.31) / layers));
      const bevel = Math.min(((tall - foot) / layers) * 0.23, 0.44);
      const size = 1.03 + 0.083 * r(key + 13 + t) - (0.11 * t) / layers;
      // Break up long vertical faces with a second erosion profile.
      if (mesa && tall > 7) {
        const middle = end - ((tall - foot) / layers) * 0.45;
        belt(
          ring(middle, size + 0.017, t + 13, 0.19),
          0.72 + 0.4 * r(key + t + 41),
        );
      }
      belt(
        ring(end - bevel, size, t, 0.183),
        (0.78 + 0.43 * r(key + 42 + t)) * (t === 1 ? 0.78 : 1),
      );
      belt(
        ring(
          end,
          size - (t === layers ? 0.12 + 0.24 * r(key + 319) : 0.068),
          t,
          0.17,
        ),
        1.12,
      );
      if (t < layers)
        belt(
          ring(end + 0.084, size - 0.084 - 0.086 * r(key + t + 421), t, 0.165),
          0.41,
        );
    }
    const bottom = base
      .reduce((v, p) => v.add(p), new T.Vector3())
      .multiplyScalar(1 / edges);
    bottom.y -= 0.36;
    const centreTop = prev
      .reduce((v, p) => v.add(p), new T.Vector3())
      .multiplyScalar(1 / edges);
    centreTop.y += 0.25;
    const uv = (p) => [p.x * scale, p.z * scale];
    for (let a = 0; a < edges; a += 2) {
      const b = (a + 1) % edges,
        c = (a + 2) % edges;
      emit(
        bottom,
        base[c],
        base[b],
        base[a],
        [...uv(bottom), ...uv(base[c]), ...uv(base[b]), ...uv(base[a])],
        stone,
      );
      emit(
        centreTop,
        prev[a],
        prev[b],
        prev[c],
        [...uv(centreTop), ...uv(prev[a]), ...uv(prev[b]), ...uv(prev[c])],
        stone,
      );
    }
  }
}

// Talus fans rest on the actual triangles of the verge. Interpolate the
// same diagonal as land.quad so even a steep bank supports each fragment.
// Keep these short clusters in the existing rock batch (no new material).
export function talus(id, s, side, bank, feature, emit) {
  const seed = s * 61 + side * 1997 + id * 773;
  if (
    id === 1 ||
    s < 82 ||
    s % 3 ||
    feature.deck ||
    feature.cave ||
    feature.gap ||
    feature.works ||
    feature.ramp ||
    feature.loop ||
    feature.landing
  )
    return;
  const r = (n) => hash(seed + n);
  const spread =
    0.45 + 0.25 * sin(s * 0.058 + side) + 0.21 * cos(s * 0.142 + id);
  if (r(14) > spread) return;
  const shelf = id === 0;
  const cold = id === 3;
  const j = 1 + Math.floor(r(6) * (cold ? 2 : 3));
  const scale = (0.38 + r(43) ** 2 * 1.1) * (cold ? 0.69 : 1);
  const tint = new T.Color(
    [0xdca581, 0, 0xa9afa0, 0xe5f6ff, 0xb8b893, 0xe2c9a3][id],
  );
  const a = bank(s, j),
    b = bank(s, j + 1),
    c = bank(s + 1, j + 1),
    d = bank(s + 1, j);
  const along = d.clone().sub(a);
  along.y = 0;
  along.normalize();
  const out = new T.Vector3(along.z, 0, -along.x);
  // The clockwise ring makes the upper fan face the sky.
  out.negate();
  const plates = 2 + Math.floor(3 * r(34));
  for (let n = 0; n < plates; n++) {
    const k = 37 * n;
    const u = r(k + 11),
      v = r(k + 12);
    const foot = a
      .clone()
      .multiplyScalar(1 - Math.max(u, v))
      .addScaledVector(c, Math.min(u, v))
      .addScaledVector(u > v ? d : b, Math.abs(u - v));
    const radius = scale * (n ? 0.22 + 0.53 * r(k + 5) : 1);
    const h =
      radius * (shelf ? 0.44 + 0.42 * r(k + 13) : 0.76 + 0.81 * r(k + 13));
    const lean = (r(k + 9) - 0.5) * 0.59;
    const phase = r(k + 3) * 2 * PI;
    const bottom = [],
      rim = [],
      cap = [];
    const tone = tint.clone().multiplyScalar(0.53 + 0.75 * r(k + 10));
    const base = foot.clone();
    base.y -= h * 0.61;
    const peak = foot.clone();
    peak.y += h * 0.96;
    for (let i = 0; i < 5; i++) {
      const q = phase + i * PI * 0.4;
      const dz = radius * cos(q) * (0.68 + 0.43 * r(k + 16 + i));
      const dx = 0.67 * radius * sin(q);
      const ring = (rise, width) => {
        const pt = foot
          .clone()
          .addScaledVector(along, dz * width)
          .addScaledVector(out, dx * width);
        pt.y += rise * h + lean * dz;
        return pt;
      };
      bottom.push(ring(-0.57, 0.87));
      rim.push(ring(0.28 + 0.18 * r(k + 22 + i), 1));
      cap.push(ring(0.69 + 0.24 * r(k + 29 + i), 0.53 + 0.2 * r(k + 25 + i)));
    }
    // All faces use one consistent length per texture unit. Include a
    // bottom return even on the downslope edge where it may be visible.
    const face = (a, b, c, d, light) => {
      const u0 = r(k + 92),
        v0 = r(k + 93);
      emit(
        a,
        b,
        c,
        d,
        [
          u0,
          v0,
          u0 + 0.35 * Math.max(a.distanceTo(b), c.distanceTo(d)),
          v0 + 0.35 * a.distanceTo(d),
        ],
        tone.clone().multiplyScalar(light),
      );
    };
    for (let i = 0; i < 5; i++) {
      const t = (i + 1) % 5;
      face(bottom[i], bottom[t], rim[t], rim[i], 0.44);
      face(rim[i], rim[t], cap[t], cap[i], 0.87);
      face(cap[i], cap[t], peak, peak, cold ? 1.62 : 1.14);
      face(bottom[t], bottom[i], base, base, 0.29);
    }
  }
}

// The weathered foot of a cliff is much wider than its exposed rock.
// Sweep a broken, buried hexagonal ledge over the actual roadside grid.
// Every edge has a return, also when looking back from a jump.
export function apron(track, start, side, bank, emit) {
  const id = track.id,
    snow = id === 3,
    coast = id === 5;
  if (id === 1 || start < 100 || start > track.length - 121) return;
  const n = start + side * 841 + id * 1613;
  const r = (k) => hash(n * 17 + k);
  const drift = 0.5 + 0.26 * sin(n * 0.069) + 0.19 * cos(n * 0.117);
  if (r(22) > drift + 0.19 || (coast && side < 0 && r(33) < 0.76)) return;
  const length = 6 + Math.floor(9 * r(4));
  if (spans[id].some(([a, b]) => start <= b && start + length >= a)) return;
  for (let i = start; i <= start + length; i++) {
    const f = track.at(i);
    if (
      f.cave ||
      f.ramp ||
      f.landing ||
      f.deck ||
      f.works ||
      f.gap ||
      f.loop ||
      side * f.k > 0.017 ||
      (id === 2 && i % 610 < 76)
    )
      return;
  }
  const row = snow ? 2 : 1 + Math.floor(r(8) * (coast ? 2 : 3));
  const height =
    (snow ? 2.65 : id === 0 ? 2.09 : 1.43) *
    (0.36 + 0.76 * r(11) + 0.38 * drift);
  const tone = new T.Color(
    [0xeab18c, 0, 0x8c9788, 0xe6f6ff, 0xadba83, 0xe8d2a9][id],
  );
  const face = (a, b, c, d, tint) => {
    const u = 0.21 * (a.distanceTo(b) + d.distanceTo(c)) * 0.5;
    const v = 0.21 * (a.distanceTo(d) + b.distanceTo(c)) * 0.5;
    emit(
      a,
      b,
      c,
      d,
      [0, 0, u, 0, u, v, 0, v],
      tone.clone().multiplyScalar(tint),
    );
  };
  let last;
  for (let i = 0; i <= 4; i++) {
    const s = start + Math.round((i * length) / 4);
    const left = bank(s, row),
      right = bank(s, row + 2);
    const t = i === 0 || i === 4 ? 0.23 : 0.72 + 0.38 * r(12 + i);
    const h = height * t;
    const at = (u, y) => {
      const pt = left.clone().lerp(right, u);
      pt.y += y;
      return pt;
    };
    const toe = 0.06 + 0.24 * r(34 + i);
    const ring = [
      at(toe, -1.61),
      at(toe * 0.8, h * (0.19 + 0.23 * r(43 + i))),
      at(0.26 + 0.21 * r(i + 65), h * 0.81),
      at(0.48 + 0.29 * r(71 + i), h),
      at(0.96, h * 0.31),
      at(0.91, -1.61),
    ];
    if (last)
      for (let j = 0; j < 6; j++) {
        const k = (j + 1) % 6;
        face(
          last[j],
          last[k],
          ring[k],
          ring[j],
          [0.39, 0.84, 1.26, 0.81, 0.47, 0.25][j],
        );
      }
    if (i === 0 || i === 4) {
      const [a, b, c, d, e, f] = i ? ring : ring.slice().reverse();
      face(a, b, c, d, 0.73);
      face(a, d, e, f, 0.57);
    }
    last = ring;
  }
}
