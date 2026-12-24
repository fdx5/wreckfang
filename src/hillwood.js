import * as T from "three";
import { crownTiles, distantCrowns } from "./arbor.js";
import { skyField } from "./cloud-deck.js";
import { grain } from "./crisp.js";
import { tablet } from "./device.js";
import { textures } from "./scenery.js";

// Standing trees on the first slopes of the range, wherever the suspended
// course comes near them. Farther out the slope shader paints the canopy.
const reach = 720;
export const hasHillwood = (id) =>
  !tablet && id > 1 && !!distantCrowns() && !!textures.range?.peaks;

const wave = (x, z) =>
  0.5 +
  0.24 * Math.sin(x * 0.021 + 1.7 * Math.sin(z * 0.013)) +
  0.18 * Math.sin(z * 0.034 - x * 0.011 + 2) +
  0.12 * Math.sin(x * 0.083 + z * 0.061);

// One tree per draw of a seeded sequence: root, height, tile, tone and the
// sky and sun that reach the ground it stands on.
export function plantSlopes(id, peaks, course, limit = 38000) {
  let state = 9176 + id * 7919;
  const rand = () =>
    (state = (Math.imul(1664525, state) + 1013904223) >>> 0) / 4294967296;
  const stations = [];
  course.forEach((f, i) => i % 24 === 0 && stations.push(f.p));
  const snowy = id === 3,
    crest = [0, 0, 285, 120, 285, 190][id],
    // The forest valleys drop far below the road, down to their rivers.
    foot = [0, 0, -44, 1, -44, 1.5][id];
  const groups = [];
  let total = 0;
  for (const { geometry, bandStarts } of peaks) {
    const p = geometry.attributes.position.array,
      light = geometry.attributes.skyAccess.array,
      index = geometry.index.array;
    // Pairs of radial bands share one draw.
    for (let band = 0; band < 8; band += 2) {
      const root = [],
        form = [],
        access = [];
      for (let i = bandStarts[band]; i < bandStarts[band + 2]; i += 3) {
        const [a, b, c] = [index[i], index[i + 1], index[i + 2]];
        const at = (v, k) => p[v * 3 + k];
        const ux = at(b, 0) - at(a, 0),
          uy = at(b, 1) - at(a, 1),
          uz = at(b, 2) - at(a, 2),
          vx = at(c, 0) - at(a, 0),
          vy = at(c, 1) - at(a, 1),
          vz = at(c, 2) - at(a, 2);
        const nx = uy * vz - uz * vy,
          ny = Math.abs(uz * vx - ux * vz),
          nz = ux * vy - uy * vx;
        const level = ny / Math.max(1e-6, Math.hypot(nx, ny, nz));
        if (level < (snowy ? 0.62 : 0.3)) continue;
        const X = (at(a, 0) + at(b, 0) + at(c, 0)) / 3,
          Z = (at(a, 2) + at(b, 2) + at(c, 2)) / 3;
        let near = Infinity;
        for (const q of stations)
          near = Math.min(near, (q.x - X) ** 2 + (q.z - Z) ** 2);
        near = Math.sqrt(near);
        if (near > reach) continue;
        const spacing = (snowy ? 95 : 44) * (1 + 1.5 * (near / reach) ** 2);
        const wanted = ny / 2 / spacing;
        const trees = Math.floor(wanted) + (rand() < wanted % 1 ? 1 : 0);
        for (let j = 0; j < trees; j++) {
          const u = Math.sqrt(rand()),
            v = rand(),
            draw = rand(),
            tone = rand();
          const s = u * (1 - v),
            t = u * v;
          const x = at(a, 0) + ux * s + vx * t,
            y = at(a, 1) + uy * s + vy * t,
            z = at(a, 2) + uz * s + vz * t;
          const patch = wave(x, z);
          // Stands thin out towards the tree line and on steep ground.
          const kept =
            Math.min(1, Math.max(0, (crest - y) / 60)) *
            Math.min(1, (level - (snowy ? 0.46 : 0.24)) * 6) *
            (snowy
              ? Math.min(1, Math.max(0, (patch - 0.5) * 6))
              : Math.min(1, 0.35 + 1.3 * patch));
          if (y < foot || draw > kept) continue;
          let open = true;
          for (const q of stations)
            if (q.y < y + 26 && (q.x - x) ** 2 + (q.z - z) ** 2 < 1500) {
              open = false;
              break;
            }
          if (!open) continue;
          const kind =
            id === 5
              ? tone > 0.74
                ? 2
                : 3
              : snowy || patch + tone < 1.12
                ? 0
                : 1;
          const h =
            (kind === 0 ? 13.5 : id === 5 ? 9 : 11) *
            (0.66 + 0.62 * rand()) *
            (0.82 + 0.36 * patch);
          root.push(x, y, z);
          form.push(h, kind, tone, crownTiles[kind][1] * (0.95 + 0.4 * rand()));
          access.push(
            light[a * 2] * (1 - s - t) + light[b * 2] * s + light[c * 2] * t,
            light[a * 2 + 1] * (1 - s - t) +
              light[b * 2 + 1] * s +
              light[c * 2 + 1] * t,
          );
        }
      }
      const count = root.length / 3;
      if (!count) continue;
      total += count;
      groups.push({ root, form, access, count });
    }
  }
  // Instances were drawn in random order within a slope, so a plain stride
  // keeps the stands even if a course ever exceeds the budget.
  if (total > limit)
    for (const g of groups) {
      const every = limit / total;
      const pick = (list, n) =>
        list.filter((_, i) => {
          const k = Math.floor(i / n);
          return Math.floor((k + 1) * every) > Math.floor(k * every);
        });
      g.root = pick(g.root, 3);
      g.form = pick(g.form, 4);
      g.access = pick(g.access, 2);
      g.count = g.root.length / 3;
    }
  return groups;
}

export function hillwood(scene, track, sun, clock, deck) {
  const { id, sky } = track;
  if (!hasHillwood(id) || !sky) return;
  const quad = new Float32Array([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0]);
  const map = distantCrowns();
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: {
      map: { value: map },
      air: { value: scene.fog.color },
      sun: { value: sun },
      seconds: clock,
      grain,
      ...(deck ? { skyVolume: deck } : {}),
    },
    defines: { REGION: id, REACH: reach + ".", DECK: deck ? 1 : 0 },
    vertexShader: `
   attribute vec3 root;attribute vec4 form;attribute vec2 access;
   varying vec2 chart;varying vec4 lamp;varying vec4 veil;varying vec3 tint;varying float fade;
   uniform vec3 sun,air;uniform float seconds;
   #if DECK
   ${skyField}
   #endif
   void main(){
    vec3 delta=root-cameraPosition;
    float dist=length(delta),flatDist=max(1.,length(delta.xz));
    // Each tree sinks into the painted canopy at its own distance.
    float stand=1.-smoothstep(REACH*.72,REACH*.98,dist+REACH*.22*(form.z-.5));
    // The road probe and trees out of reach submit nothing.
    if(stand<=0.||projectionMatrix[3][2]/(projectionMatrix[2][2]+1.)<130.){gl_Position=vec4(2.,2.,2.,1.);return;}
    vec3 right=vec3(-delta.z,0.,delta.x)/flatDist;
    float h=form.x*mix(.7,1.,stand);
    fade=stand;
    vec3 p=root+right*position.x*h*form.w+vec3(0.,(position.y-.17)*h,0.);
    p.xz+=position.y*position.y*h*.006*vec2(sin(seconds*.9+root.x*.1),cos(seconds*.7+root.z*.1));
    float flip=fract(form.z*7.31)>.5?-1.:1.;
    chart=vec2((form.y+.5+flip*position.x*.976)/4.,position.y);
    vec4 eye=viewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*eye;
    float opening=1.;
    #if DECK
    opening=.19+.81*sunOpening(root,sun,seconds);
    #endif
    // Round the crown in light even though the card turns to the driver.
    vec3 body=normalize(right*position.x*2.1+vec3(0.,position.y*1.5-.45,0.)-vec3(delta.x,0.,delta.z)/flatDist*.55);
    float struck=max(0.,dot(body,sun)*.72+.28)*smoothstep(.04,.62,access.y);
    float behind=pow(max(0.,dot(delta/dist,sun)),4.)*smoothstep(.04,.62,access.y);
    lamp=vec4(struck*(.39+.82*opening)*mix(.45,1.,position.y),(.16+.5*access.x)*(.3+.8*position.y),position.y,behind*opening);
    vec3 dry=vec3(1.24,1.06,.72),lush=vec3(.78,1.,.84);
    tint=mix(lush,dry,smoothstep(.35,1.,form.z)*.75)*(.72+.56*fract(form.z*13.7));
    #if REGION == 2
    tint*=vec3(.8,.76,.9);
    #endif
    // The same air as the slope behind, so a stand never floats before it.
    float base=1.-smoothstep(0.,225.,p.y+5.);
    float valley=1.-smoothstep(8.,164.,.48*cameraPosition.y+.52*p.y+4.);
    float column=1.-smoothstep(.065,.37,delta.y/dist);
    float near=1.-smoothstep(430.,1150.,dist);
    float mist=1.-exp(-dist*(.00024+.00019*base+.00021*valley)-.53*column);
    vec3 haze=mix(vec3(.23,.37,.56),air,.28+.56*base);
    float path=1.-.92*near;
    #if REGION == 5
     haze=mix(vec3(.124,.26,.39),air,.105+.19*base);
     mist=1.-exp(-dist*(.00033+.00022*base+.00021*valley)-.28*column);
    #elif REGION == 4
     haze=mix(vec3(.43,.49,.53),air,.45+.45*base);
     mist=1.-exp(-dist*(.0006+.00025*base+.00021*valley)-.6*column);
     path=1.-.55*near;
    #endif
    float lobe=max(dot(sun,delta/dist),0.);
    #if REGION == 4
    float glare=lobe*lobe*lobe*smoothstep(180.,760.,dist);
    #else
    float glare=lobe*lobe*lobe*smoothstep(260.,1500.,dist);
    #endif
    haze=mix(haze,air*1.12+vec3(.1,.0956,.0851),.86*glare);
    mist=max(mist,.93*glare);
    float clearAir=1.-smoothstep(540.,1870.,dist);
    path*=mist*(.82-clearAir*(.38-.16*valley));
    #if REGION == 4
    path=max(path,.9*glare*smoothstep(240.,520.,dist));
    #endif
    veil=vec4(haze,clamp(path,0.,.94));
   }`,
    fragmentShader: `
   varying vec2 chart;varying vec4 lamp;varying vec4 veil;varying vec3 tint;varying float fade;
   uniform sampler2D map;uniform float grain;
   void main(){
    vec4 leaf=texture2D(map,chart);
    vec2 px=chart*vec2(textureSize(map,0));
    float level=.5*log2(max(1e-8,max(dot(dFdx(px),dFdx(px)),dot(dFdy(px),dFdy(px)))));
    leaf.a*=1.+.14*max(0.,level);
    float limit=.35;
    if(grain>0.){
      vec2 q=gl_FragCoord.xy+5.588238*mod(grain,64.);
      limit=.12+.7*fract(52.9829189*fract(dot(q,vec2(.06711056,.00583715))));
    }
    // At the edge of the stands a tree thins out into the painted canopy.
    leaf.a*=fade;
    if(leaf.a<limit)discard;
    vec3 skin=leaf.rgb*tint;
    #if REGION == 2 || REGION == 4
     // Wet needles under cloud are a grey olive, not emerald.
     skin=mix(vec3(dot(skin,vec3(.3,.6,.1))),skin,REGION==2?.55:.68)*vec3(1.06,1.,.94);
    #endif
    #if REGION == 3
     float bough=smoothstep(.02,.09,leaf.g);
     skin*=vec3(.5,.62,.6);
     skin=mix(skin,vec3(.62,.69,.78),bough*smoothstep(.2,.95,lamp.z)*.72);
     vec3 key=vec3(1.,.956,.851)*.98,fill=vec3(.76,.86,1.)*1.25;
    #elif REGION == 2
     vec3 key=vec3(.97,.98,1.)*1.42,fill=vec3(.86,.91,.95)*2.4;
    #elif REGION == 4
     vec3 key=vec3(1.,.956,.851)*1.42,fill=vec3(.84,.89,.9)*2.1;
    #else
     vec3 key=vec3(1.,.956,.851)*1.6,fill=vec3(.66,.8,1.)*2.1;
    #endif
    vec3 rgb=skin*(fill*lamp.y+key*lamp.x+key*vec3(1.1,1.15,.6)*lamp.w*.9);
    gl_FragColor=vec4(mix(rgb,veil.rgb,veil.a),1.);
    #include <colorspace_fragment>
   }`,
  });
  const course = [...sky.frames, ...track.ground.frames];
  for (const g of plantSlopes(id, textures.range.peaks, course)) {
    const geometry = new T.InstancedBufferGeometry();
    geometry.setIndex([0, 1, 2, 0, 2, 3]);
    geometry.setAttribute("position", new T.BufferAttribute(quad, 3));
    for (const [name, size] of [
      ["root", 3],
      ["form", 4],
      ["access", 2],
    ])
      geometry.setAttribute(
        name,
        name === "access"
          ? new T.InstancedBufferAttribute(new Uint8Array(g.access), 2, true)
          : new T.InstancedBufferAttribute(new Float32Array(g[name]), size),
      );
    geometry.instanceCount = g.count;
    const box = new T.Box3(),
      v = new T.Vector3();
    for (let i = 0; i < g.root.length; i += 3)
      box.expandByPoint(v.fromArray(g.root, i));
    box.expandByScalar(9);
    box.max.y += 9;
    const mesh = new T.Mesh(geometry, material);
    mesh.name = "hillwood";
    // Culled with the range, by the four side planes.
    mesh.frustumCulled = false;
    mesh.matrixAutoUpdate = false;
    mesh.userData.rangeCells = [box];
    mesh.userData.mirrorless = true;
    mesh.userData.skipProbe = true;
    mesh.renderOrder = 5;
    scene.add(mesh);
  }
}
