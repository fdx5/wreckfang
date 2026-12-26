import * as T from "three";
import { steelwork } from "./steel.js";
import { textures } from "./scenery.js";
import { tablet } from "./device.js";
import { waveChart } from "./water.js";

const V = T.Vector3;
const { PI, sin, cos, abs, max, min, round, sqrt, hypot } = Math;
const clamp = (x, a = 0, b = 1) => max(a, min(b, x));
const ease = (t) => t * t * (3 - 2 * t);
const up = new V(0, 1, 0);
// Lacquer, coupling and lamp colours. Every region has its own livery,
// chosen to stand out from the land behind it.
export const liveries = [
  // Turquoise and copper against red sandstone.
  { deck: 0x22cfc6, joint: 0xd9692a, lamp: 0x5ff4ff, steel: 0x2f3436 },
  // Hazard yellow and black over the refinery.
  { deck: 0xf5b50f, joint: 0x1c1d20, lamp: 0xffb02e, steel: 0x3a332d },
  // Violet with electric cyan under the storm front.
  { deck: 0xa63cf0, joint: 0x16b9d8, lamp: 0x67e4ff, steel: 0x2a2e3a },
  // Signal red and white on snow.
  { deck: 0xdf2331, joint: 0xe9eef2, lamp: 0xffa04a, steel: 0x3b454e },
  // Classic orange with leaf green in the forest.
  { deck: 0xff7d10, joint: 0x1c9a4b, lamp: 0x8dff6a, steel: 0x2a2f2b },
  // Flamingo and white over a turquoise sea.
  { deck: 0xff4f7e, joint: 0xf2f4f2, lamp: 0x46f0ff, steel: 0xb9c0c2 },
];
// Tests points against the space a car, its rider and the camera sweep
// along the suspended course. Reach and height are metres past the rails
// and above the surface.
function envelope(sky) {
  const { frames } = sky;
  const cells = new Map();
  const size = 12;
  const key = (x, z) => Math.floor(x / size) * 8192 + Math.floor(z / size);
  frames.forEach((f, i) => {
    if (i % 3 || (f.gap && i !== sky.jump.start)) return;
    const k = key(f.p.x, f.p.z);
    if (!cells.has(k)) cells.set(k, []);
    cells.get(k).push(i);
  });
  const gap = new V();
  return (p, low, high, reach = 0, ends = 14, upright = -1) => {
    const span = Math.ceil((10 + reach) / size);
    for (let i = -span; i <= span; i++)
      for (let k = -span; k <= span; k++)
        for (const n of cells.get(key(p.x + size * i, p.z + size * k)) ?? []) {
          if (min(n, frames.length - n) < ends) continue;
          const f = frames[n];
          if (f.u.y < upright) continue;
          gap.copy(p).sub(f.p);
          const h = gap.dot(f.u);
          if (
            h > low &&
            h < high &&
            abs(gap.dot(f.r)) < 9.3 + f.widthDelta + reach &&
            abs(gap.dot(f.f)) < 2 + reach
          )
            return true;
        }
    return false;
  };
}
// Trees, signs and structures of the ground course give way to the deck.
export function clearDeck(scene, track, road) {
  const inside = envelope(track.sky);
  const m = new T.Matrix4(),
    p = new V(),
    corners = [new V(), new V(), new V()];
  const plants = /^(evergreen|timber|fern|grass|outcrop|district)$/;
  const trimmed = new Set();
  // Lowest and highest deck within two dozen metres of each cell. Nearly all
  // scenery is far from the course and needs no closer look.
  const cell = 12,
    levels = new Map();
  const slot = (u, v) => u * 8192 + v;
  for (const f of track.sky.frames) {
    const u = Math.floor(f.p.x / cell),
      v = Math.floor(f.p.z / cell);
    for (let i = -2; i <= 2; i++)
      for (let j = -2; j <= 2; j++) {
        const k = slot(u + i, v + j),
          band = levels.get(k);
        if (!band) levels.set(k, [f.p.y, f.p.y]);
        else {
          if (f.p.y < band[0]) band[0] = f.p.y;
          if (f.p.y > band[1]) band[1] = f.p.y;
        }
      }
  }
  // Can this triangle touch the space over the deck at all?
  const clear = (a, b, c, over = 14) => {
    const low = min(a.y, b.y, c.y),
      high = max(a.y, b.y, c.y);
    const u1 = Math.floor(max(a.x, b.x, c.x) / cell),
      v1 = Math.floor(max(a.z, b.z, c.z) / cell);
    for (let u = Math.floor(min(a.x, b.x, c.x) / cell); u <= u1; u++)
      for (let v = Math.floor(min(a.z, b.z, c.z) / cell); v <= v1; v++) {
        const band = levels.get(slot(u, v));
        if (band && high > band[0] - 14 && low < band[1] + over) return false;
      }
    return true;
  };
  scene.updateMatrixWorld(true);
  function thin(o) {
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    const box = o.geometry.boundingBox;
    const reach = max(box.max.x, -box.min.x, box.max.z, -box.min.z);
    let kept = 0;
    for (let i = 0; i < o.count; i++) {
      o.getMatrixAt(i, m);
      p.setFromMatrixPosition(m).applyMatrix4(o.matrixWorld);
      const scale = m.getMaxScaleOnAxis();
      // Nothing grows through the wall of a funnel.
      if (
        track.sky.bowls.some(
          (w) =>
            w.radii &&
            hypot(p.x - w.centre[0], p.z - w.centre[1]) < max(...w.radii) + 8,
        )
      )
        continue;
      // Banked decks lean into a crown well beside its trunk.
      const tall = box.max.y * scale;
      if (inside(p, -1.2 * tall - 1, 9, min(12, reach * scale + 0.2 * tall), 0))
        continue;
      if (kept !== i) {
        o.setMatrixAt(kept, m);
        if (o.instanceColor)
          for (let k = 0; k < 3; k++)
            o.instanceColor.array[3 * kept + k] =
              o.instanceColor.array[3 * i + k];
      }
      kept++;
    }
    o.userData.planted = kept;
    if (kept === o.count) return;
    o.count = kept;
    o.instanceMatrix.needsUpdate = true;
    if (o.instanceColor) o.instanceColor.needsUpdate = true;
    if (!kept) o.removeFromParent();
  }
  function trim(o, geometry) {
    const { index, attributes } = geometry;
    if (!index || trimmed.has(geometry)) return;
    trimmed.add(geometry);
    if (!geometry.boundingSphere) geometry.computeBoundingSphere();
    const keep = [];
    for (let i = 0; i < index.count; i += 3) {
      corners.forEach((c, j) =>
        c
          .fromBufferAttribute(attributes.position, index.getX(i + j))
          .applyMatrix4(o.matrixWorld),
      );
      const [a, b, c] = corners;
      if (clear(a, b, c)) {
        keep.push(index.getX(i), index.getX(i + 1), index.getX(i + 2));
        continue;
      }
      const steps = clamp(
        Math.ceil(max(a.distanceTo(b), b.distanceTo(c), c.distanceTo(a)) / 1.6),
        1,
        24,
      );
      let foul = false;
      for (let u = 0; u <= steps && !foul; u++)
        for (let v = 0; v <= steps - u && !foul; v++) {
          p.set(0, 0, 0)
            .addScaledVector(a, u / steps)
            .addScaledVector(b, v / steps)
            .addScaledVector(c, 1 - (u + v) / steps);
          foul = inside(p, 0.04, 8, 0.4);
        }
      if (!foul) keep.push(index.getX(i), index.getX(i + 1), index.getX(i + 2));
    }
    if (keep.length < index.count) geometry.setIndex(keep);
  }
  // Hills and ranges are lowered under the deck instead of being cut open.
  // Neighbouring patches repeat their edge vertices, so move them together.
  function sink(patches) {
    const id = (x, z) => Math.round(x * 16) + ":" + Math.round(z * 16);
    const shared = new Map(),
      changed = new Set();
    for (const o of patches) {
      const { position } = o.geometry.attributes;
      for (let i = 0; i < position.count; i++) {
        p.fromBufferAttribute(position, i);
        // Skip everything well clear of the course.
        const u = Math.floor(p.x / cell),
          v = Math.floor(p.z / cell);
        let near = false;
        for (let i = -4; i <= 4 && !near; i += 2)
          for (let j = -4; j <= 4 && !near; j += 2)
            near = levels.has(slot(u + i, v + j));
        if (!near) continue;
        const k = id(p.x, p.z);
        if (!shared.has(k)) shared.set(k, []);
        shared.get(k).push([o, i]);
      }
    }
    // Triangles near the deck, by the keys of their corners.
    const faces = [];
    for (const o of patches) {
      const { index, attributes } = o.geometry;
      for (let i = 0; i < index.count; i += 3) {
        corners.forEach((c, j) =>
          c.fromBufferAttribute(attributes.position, index.getX(i + j)),
        );
        if (clear(...corners, 90)) continue;
        const keys = corners.map((c) => id(c.x, c.z));
        faces.push([o, i, keys]);
      }
    }
    // After the first pass only slopes that just moved need another look.
    let moved = shared;
    for (let pass = 0; pass < 24; pass++) {
      const low = new Set();
      for (const [o, i, keys] of faces) {
        if (!keys.some((k) => moved.has(k)) || keys.every((k) => low.has(k)))
          continue;
        const { index, attributes } = o.geometry;
        corners.forEach((c, j) =>
          c.fromBufferAttribute(attributes.position, index.getX(i + j)),
        );
        if (clear(...corners, 90)) continue;
        const [a, b, c] = corners;
        const steps = clamp(
          Math.ceil(
            max(a.distanceTo(b), b.distanceTo(c), c.distanceTo(a)) / 2.4,
          ),
          1,
          24,
        );
        let foul = false;
        for (let u = 0; u <= steps && !foul; u++)
          for (let v = 0; v <= steps - u && !foul; v++) {
            p.set(0, 0, 0)
              .addScaledVector(a, u / steps)
              .addScaledVector(b, v / steps)
              .addScaledVector(c, 1 - (u + v) / steps);
            foul = inside(p, -1.6, 80, 0.8, 14, 0.3);
          }
        if (foul) keys.forEach((k) => low.add(k));
      }
      if (!low.size) break;
      moved = low;
      for (const k of low)
        for (const [o, i] of shared.get(k) ?? []) {
          const { position } = o.geometry.attributes;
          position.setY(i, position.getY(i) - 4);
          position.needsUpdate = true;
          changed.add(o);
        }
    }
    for (const o of changed) {
      o.geometry.computeBoundingBox();
      o.geometry.computeBoundingSphere();
      for (const cell of o.userData.rangeCells ?? []) cell.min.y -= 96;
    }
  }
  // Tree cards grow from one root in the vertex shader. Test the whole tree.
  function fell(o) {
    const { index, attributes } = o.geometry;
    const { position, offset } = attributes;
    const keep = [];
    for (let i = 0; i < index.count; i += 6) {
      const k = index.getX(i);
      let tall = 0,
        wide = 0;
      for (let j = 0; j < 4; j++) {
        wide = max(wide, abs(offset.getX(k + j)));
        tall = max(tall, offset.getY(k + j));
      }
      p.fromBufferAttribute(position, k);
      if (inside(p, -1.15 * tall - 1, 9, min(12, wide + 0.2 * tall), 0))
        continue;
      for (let j = 0; j < 6; j++) keep.push(index.getX(i + j));
    }
    if (keep.length < index.count) o.geometry.setIndex(keep);
  }
  const plantsFound = [],
    solids = [],
    slopes = [];
  scene.traverse((o) => {
    if (!o.isMesh || o.material === road) return;
    if (
      o.userData.hillside ||
      o.userData.rangeCells ||
      o.name === "valley-floor"
    )
      slopes.push(o);
    else if (o.isInstancedMesh) {
      if (plants.test(o.name)) plantsFound.push(o);
    } else if (
      o.material.isMeshStandardMaterial ||
      o.material.isMeshLambertMaterial ||
      o.material.isMeshPhongMaterial ||
      (o.material.isMeshBasicMaterial && o.geometry.index)
    )
      solids.push(o);
  });
  plantsFound.forEach(thin);
  sink(slopes);
  for (const o of solids) {
    if (o.geometry.attributes.offset?.itemSize === 4) {
      fell(o);
      continue;
    }
    trim(o, o.geometry);
    for (const level of Object.values(o.userData.lod ?? {}))
      if (level.isBufferGeometry) trim(o, level);
  }
}
export const basin = [-52, -28, -52, -14, -52, -14];

// Stencilled lettering, laid along the deck so it reads from the car.
function stencils(id) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const c = canvas.getContext("2d");
  c.fillStyle = "#000";
  c.fillRect(0, 0, 1024, 512);
  c.fillStyle = "#fff";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = "italic 900 176px Anton, Impact, sans-serif";
  c.fillText("WRECKFANG", 512, 132, 960);
  c.font = "italic 900 150px Anton, Impact, sans-serif";
  c.fillText("SKYWAY 0" + (id + 1), 512, 382, 900);
  // Bridges of a cut stencil, and paint that has flaked.
  c.fillStyle = "#000";
  for (let i = 0; i < 26; i++) c.fillRect(24 + i * 39.5, 0, 3.4, 512);
  const map = new T.CanvasTexture(canvas);
  map.anisotropy = 8;
  return map;
}
// The burners are attached to the deck. Work in its local metric chart so
// a loop overhead cannot receive a pool of light from another level.
function firelight(shader, spill, wall) {
  if (!spill) return;
  shader.uniforms.wfBurners = spill.pairs;
  shader.uniforms.wfBurnerCount = spill.count;
  shader.fragmentShader =
    "uniform vec2 wfBurners[8];uniform int wfBurnerCount;\n" +
    shader.fragmentShader.replace(
      "#include <emissivemap_fragment>",
      `
    #include <emissivemap_fragment>
    if(wfBurnerCount>0){
      float clearance=${wall ? "1.29-.55*clamp(lane.x,0.,1.)" : "9.93-abs(lane.x)"};
      float irradiance=0.;
      for(int i=0;i<8;i++){
        if(i>=wfBurnerCount)break;
        float alongJet=lane.y-wfBurners[i].x;
        float r2=alongJet*alongJet+clearance*clearance;
        irradiance+=wfBurners[i].y*max(0.,1.-r2*.009)/(3.2+r2);
      }
      vec3 warm=vec3(1.,.268,.042)*(vec3(.075)+diffuseColor.rgb*.88);
      totalEmissiveRadiance+=warm*irradiance*${wall ? "13." : "17."};
    }`,
    );
}

function deckMaterial(id, noise, clock, spill) {
  const { deck, joint, lamp } = liveries[id];
  // Reuse the ground circuit's paired scan. Keep the concrete fallback for
  // compact devices and interrupted downloads.
  const paving = !tablet && textures.paving;
  const relief = paving || textures.concrete || textures.rocks_ground_05;
  const lettering = stencils(id);
  const mat = new T.MeshPhysicalMaterial({
    color: deck,
    roughness: 0.5,
    metalness: 0,
    // A pale sky in a strong clear coat washed the paint out to pink.
    specularIntensity: 0.55,
    clearcoat: tablet ? 0 : 0.16,
    clearcoatRoughness: 0.34,
    side: T.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  mat.defines = {
    ...mat.defines,
    REGION: id,
    PAVED: paving ? 1 : 0,
    CHIP_BED: paving && textures.chips ? 1 : 0,
  };
  mat.customProgramCacheKey = () => "skyway-deck-" + id;
  mat.onBeforeCompile = (s) => {
    s.uniforms.grain = { value: noise };
    s.uniforms.plate = { value: relief.normalMap };
    if (paving) s.uniforms.aggregate = { value: paving.map };
    if (textures.chips) s.uniforms.chipsMap = { value: textures.chips.map };
    s.uniforms.jointTint = { value: new T.Color(joint) };
    s.uniforms.lampTint = { value: new T.Color(lamp) };
    s.uniforms.seconds = clock;
    s.uniforms.letters = { value: lettering };
    s.vertexShader =
      "attribute vec3 deck;varying vec3 lane;varying vec3 along;varying vec3 across;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nlane=deck;",
      );
    s.fragmentShader =
      "varying vec3 lane;uniform sampler2D grain,plate,letters,aggregate,chipsMap;uniform vec3 jointTint,lampTint;uniform float seconds;\n" +
      s.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
      #include <color_fragment>
      float x=lane.x,z=lane.y;
      float px=max(fwidth(z),.0008),pw=max(fwidth(x),.0008);
      float near=1.-smoothstep(.02,.16,px);
      vec3 broad=texture2D(grain,vec2(x*.031,z*.0137)).rgb;
      vec3 fine=texture2D(grain,vec2(x*.27,z*.083)).rgb;
      vec3 grit=texture2D(grain,vec2(x*.93,z*.71)).rgb;
      float mottled=broad.g*1.7+fine.r*.6;
      // Sun-bleached lacquer over a darker primer coat.
      diffuseColor.rgb*=.4+.5*mottled;
      // Every plate was sprayed on another day and has weathered since.
      float batch=fract(sin(floor((z+6.)/12.)*91.17+floor((x+13.86)/4.62)*37.3)*4375.5);
      diffuseColor.rgb*=.8+.34*batch;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15))),.12*broad.r);
      // Years of sun take the purity out of a pigment before its hue.
      diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.25,.6,.15))),diffuseColor.rgb,.74);
      vec3 weather=texture2D(grain,vec2(x*.071,z*.0061)).rgb;
      float grime=smoothstep(.2,.52,weather.g+.35*fine.b);
      diffuseColor.rgb*=mix(1.,.62,grime*.7);
      // The coloured coat survives on the flanks. Traffic has worn the lanes
      // down to dark asphalt, with the pigment left between the stones.
      vec3 stones=texture2D(grain,vec2(x*2.3,z*2.1)).rgb;
      float chip=mix(.5,smoothstep(.12,.42,stones.g),near);
      vec3 tarmac=vec3(.074,.072,.072)*(.5+.75*mottled)*(.62+.8*chip);
      float used=1.-smoothstep(4.6,6.3,abs(x)+4.*(broad.g-.2));
      used*=.86+.13*smoothstep(.1,.34,weather.g*.8+.45*fine.g);
      used=max(used,.3*smoothstep(.3,.5,fine.g+.3*weather.b));
      // Keep the livery along the shoulders. The exposed lane centre is
      // neutral bitumen, even on a deck painted bright orange or violet.
      used=mix(used,1.,.76*(1.-smoothstep(3.9,6.1,abs(x))));
      diffuseColor.rgb=mix(diffuseColor.rgb,tarmac+diffuseColor.rgb*(.009+.027*(1.-chip)),used);
      // Racing graphics: broken lane lines, flank bands and lettering.
      float flake=smoothstep(.14,.3,fine.g+.5*grit.r*near);
      float dash=step(fract(z/12.),.42);
      float lanes=(1.-smoothstep(.07,.075+pw,abs(abs(x)-2.75)))*dash;
      float band=smoothstep(6.02-pw,6.02+pw,abs(x))*(1.-smoothstep(6.62-pw,6.62+pw,abs(x)));
      float slash=step(.5,fract((z-abs(x)*1.1)/5.));
      vec2 page=vec2((x+5.2)/10.4,fract(z/180.)*180./11.);
      float text=page.y<1.&&abs(page.x-.5)<.5&&lane.z<=.001
        ?smoothstep(.3,.7,texture2D(letters,vec2(page.x,page.y*.5+(mod(floor(z/180.),2.)<.5?.5:0.))).r):0.;
      vec3 chalk=vec3(.74,.72,.66)*(.6+.5*mottled);
      diffuseColor.rgb=mix(diffuseColor.rgb,chalk,(lanes*.85+text*.8)*(.3+.7*flake));
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(jointTint*.8,jointTint*.45,slash),band*smoothstep(.1,.145,fine.g+.35*grit.r*near)*step(.25,fract(z/60.)));
      // Rubber is laid down in two wheel paths that wander with traffic.
      float wander=.85*sin(z*.0131)+.42*sin(z*.041+1.3);
      float path=min(abs(x-wander-.92),abs(x-wander+.92));
      float second=min(abs(x+3.1-.6*wander-.92),abs(x+3.1-.6*wander+.92));
      float rubber=exp(-path*path*3.1)*(.5+.9*fine.g)+.55*exp(-second*second*3.7)*smoothstep(.16,.42,broad.r+.2*fine.b);
      float offset=(x-wander)*.33;
      rubber+=.34*exp(-offset*offset);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.028,.026,.026),clamp(rubber*.74,0.,.83));
      // Anti-slip aggregate and long scratches that show the primer.
      diffuseColor.rgb*=mix(1.,.76+.62*grit.g,near);
      float scratch=smoothstep(.985,1.,sin(x*37.+11.*sin(z*.09)+fine.r*8.))*smoothstep(.22,.4,fine.b)*near;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.32,.3),scratch*.5);
      // Twelve-metre deck plates: recessed joint, seal and bolt rows.
      float bay=abs(mod(z+6.,12.)-6.);
      float seam=1.-smoothstep(.018,.034+px,bay);
      float strap=(1.-smoothstep(.18,.21+px,bay))*(1.-smoothstep(.09,.46,px));
      float rib=1.-smoothstep(.01,.022+pw,abs(abs(x)-4.62));
      vec2 stud=vec2(bay-.13,mod(x+.2,.4)-.2);
      float bolt=(1.-smoothstep(.024,.036+px,length(stud)))*.036/(.036+px)*near;
      float washer=(1.-smoothstep(.04,.055+px,length(stud)))*near;
      float groove=max(seam*.046/(.046+px),rib*.031/(.031+pw));
      // Rolled expansion plates with a black seal and countersunk fasteners.
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.102,.102,.098)*(.58+fine.r+grit.g),strap*.85);
      diffuseColor.rgb*=1.-.69*washer;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.009),groove);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.35,.34,.31),bolt);
      // Painted edge line, worn off where tyres ride over it.
      float wear=smoothstep(.09,.3,fine.g+.35*grit.r-.12);
      float line=(1.-smoothstep(.085,.09+pw,abs(abs(x)-7.95)))*(.35+.65*wear);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.77,.72),line*.9);
      float shoulder=smoothstep(8.2,8.26,abs(x));
      diffuseColor.rgb=mix(diffuseColor.rgb,jointTint*(.5+.7*mottled),shoulder*.92);
      // Dust, leaves and grit collect against the kerb.
      float silt=smoothstep(7.1,9.2,abs(x)+1.5*(broad.r-.3))*(.35+.8*fine.b);
      vec3 dust=REGION==0?vec3(.33,.17,.1):REGION==1?vec3(.17,.13,.1):REGION==5?vec3(.55,.47,.33):vec3(.14,.13,.1);
      float gateLight=0.;
      #if REGION==3
        float rime=smoothstep(.3,.62,.62*abs(x)/9.+broad.g*.9+.25*fine.r-.18*rubber);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.81,.88)*(.7+.5*grit.g),rime*.82);
      #else
        diffuseColor.rgb=mix(diffuseColor.rgb,dust,silt*.52);
      #endif
      // Kerb blocks mark the banked turns.
      float turning=smoothstep(.0,.5,-lane.z);
      float block=step(.5,fract(z/6.));
      float kerb=smoothstep(8.2,8.26,abs(x))*turning;
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.72,.71,.67),jointTint,block)*(.6+.6*mottled),kerb*.92);
      #if PAVED
        // Aggregate in plate coordinates, with a slower diagonal layer for
        // uneven binder coverage. Keep the bare expansion steel separate.
        vec2 chipUV=lane.xy*.4;
        float meanChip=max(.001,textureLod(aggregate,chipUV,9.).g);
        float mineral=clamp(texture2D(aggregate,chipUV).g/meanChip,.32,2.1);
        vec2 rollUV=mat2(.108,.023,-.023,.108)*lane.xy;
        float patchTone=clamp(texture2D(aggregate,rollUV).g/meanChip,.57,1.59);
        float gritWeight=(1.-strap)*(.37+.63*used);
        float wornRubber=clamp(rubber,0.,1.);
        diffuseColor.rgb*=1.+gritWeight*((mineral-1.)*.89+(patchTone-1.)*.52);
        diffuseColor.rgb*=1.-.29*wornRubber*(1.-strap);
        #if CHIP_BED
          vec3 chips=texture2D(chipsMap,lane.xy*.625+.14*broad.xy).rgb;
          float porous=near*gritWeight*(.95-.57*wornRubber);
          diffuseColor.rgb*=1.+porous*clamp((chips.b-.452)*2.7,-.8,1.);
        #endif
      #endif
      // Less sky reaches the toe of the rail.
      diffuseColor.rgb*=1.-.47*smoothstep(8.27,9.03,abs(x));
      // Fixed glass modules over the running lamps. Only the wave
      // travels. The steel lips and gaskets stay locked to the deck.
      float glazing=0.,rail=0.,rimSlope=0.;
      if(lane.z>.001){
        float edge=abs(x);
        float frame=abs(edge-6.17);
        float spread=min(.52,px+.72*pw);
        float panel=lane.z*(1.-smoothstep(5.98-pw,5.98+pw,edge));
        rail=lane.z*(1.-smoothstep(.14-pw,.14+pw,frame));
        float slot=abs(mod(x+.75,1.5)-.75);
        float crossbar=abs(mod(z+.625,1.25)-.625);
        float vertical=(1.-smoothstep(.018,.028+pw,slot))*.034/(pw+.034);
        float horizontal=(1.-smoothstep(.021,.032+px,crossbar))*.04/(px+.04);
        float joint=max(max(vertical,horizontal),strap*.75);
        float scuff=clamp(.94+.58*grit.g-.27*rubber-.18*grime,.56,1.2);
        glazing=panel*(1.-joint);
        vec3 glass=vec3(.025,.034,.048)*scuff;
        diffuseColor.rgb=mix(diffuseColor.rgb,glass,panel*.89);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.007,.009,.012),panel*joint);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.235,.25,.26)*scuff,rail*.9);
        rimSlope=rail*sign(edge-6.17)*smoothstep(.065,.12,frame)*sign(x);
        float phase=mod(z+edge*.72-seconds*21.+1.35,4.4)-2.2;
        float bandEdge=abs(phase);
        float beam=1.-smoothstep(.53-spread,.64+spread,bandEdge);
        float core=1.-smoothstep(.16-spread,.27+spread,bandEdge);
        float fall=1.-smoothstep(.27,1.42,bandEdge);
        float strip=1.-smoothstep(.018,.03+pw,frame);
        gateLight=(.58*beam+.39*core+.11*fall)*glazing*scuff
          +.082*panel*fall+.31*strip*rail*.046/(.046+pw);
      }
      `,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          `
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(.44+.22*used+.34*fine.g+.3*clamp(rubber,0.,1.)+.2*silt-.08*broad.r,.2,.95);
      #if PAVED
        roughnessFactor=clamp(roughnessFactor-.32*wornRubber+.16*(mineral-1.),.34,.91);
      #endif
      roughnessFactor=mix(roughnessFactor,.38+.33*grit.g,strap);
      #if REGION==2
        float film=smoothstep(.065,.24,broad.g*.9+.3*fine.r+.032)*(1.-.29*clamp(rubber,0.,1.));
        roughnessFactor=mix(roughnessFactor,.07,film*.85);
        diffuseColor.rgb*=1.-.36*film;
      #elif REGION==3
        roughnessFactor=mix(roughnessFactor,.72,rime);
      #endif
      roughnessFactor=mix(roughnessFactor,.29+.13*grit.g+.16*clamp(rubber,0.,1.),glazing);
      roughnessFactor=mix(roughnessFactor,.29+.19*grit.g,rail);`,
        )
        .replace(
          "#include <metalnessmap_fragment>",
          `#include <metalnessmap_fragment>
      metalnessFactor=mix(metalnessFactor,.68,max(rail,strap*(1.-groove)));`,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
      #include <normal_fragment_maps>
      {
        #if PAVED
          vec2 tilt=texture2D(plate,chipUV).rg*2.-1.;
          tilt*=mix(.14,1.65,gritWeight)*(1.-.32*wornRubber);
          #if CHIP_BED
            tilt+=(chips.xy*2.-1.)*porous*.66;
          #endif
          #if REGION==2
            tilt*=1.-.85*film;
          #endif
        #else
          vec2 tilt=(texture2D(plate,lane.xy*.31).rg*2.-1.)*.16;
        #endif
        vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);
        vec2 s0=dFdx(lane.xy),s1=dFdy(lane.xy);
        vec3 tx=q0*s1.y-q1*s0.y,tz=q1*s0.x-q0*s1.x;
        float unitLength=inversesqrt(max(1e-9,max(dot(tx,tx),dot(tz,tz))));
        float bevel=(seam*.46-.17*(1.-smoothstep(.0,.026+px,abs(bay-.19))))*sign(mod(z+6.,12.)-6.);
        tilt+=vec2(stud.y,stud.x*sign(mod(z+6.,12.)-6.))*(bolt*15.);
        tilt*=1.-.82*glazing;
        tilt.x+=.52*rimSlope;
        tilt.y+=bevel;
        normal=normalize(normal+(tx*tilt.x+tz*tilt.y)*sign(s0.x*s1.y-s1.x*s0.y)*unitLength*near);
      }`,
        )
        .replace(
          "#include <emissivemap_fragment>",
          `
      #include <emissivemap_fragment>
      totalEmissiveRadiance+=lampTint*gateLight*3.4;`,
        )
        .replace(
          "#include <opaque_fragment>",
          `#include <opaque_fragment>
          #if REGION==2 && PAVED
            // Continue the road film across the suspended sections.
            // Shed water on steep banks, vertical loops and boost pads.
            float level=dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.));
            gl_FragColor.a=1.-.74*film*smoothstep(.66,.96,level)*(1.-clamp(gateLight,0.,1.));
          #endif`,
        );
    firelight(s, spill, false);
  };
  return mat;
}

function shellMaterial(id, noise, spill) {
  const formed = !tablet && textures.formed?.map;
  const mat = new T.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.38,
    clearcoat: tablet ? 0 : 0.5,
    clearcoatRoughness: 0.2,
    side: T.DoubleSide,
  });
  mat.customProgramCacheKey = () =>
    "skyway-shell-" + (id === 3 ? "ice" : "dry") + (formed ? "-formed" : "");
  mat.onBeforeCompile = (s) => {
    if (formed) s.uniforms.stamping = { value: formed };
    s.uniforms.grain = { value: noise };
    s.vertexShader =
      "attribute vec3 deck;varying vec3 lane;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nlane=deck;",
      );
    s.fragmentShader =
      (formed ? "uniform sampler2D stamping;\n" : "") +
      "varying vec3 lane;uniform sampler2D grain;\n" +
      s.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
      #include <color_fragment>
      float z=lane.y,v=lane.x;
      float px=max(fwidth(z),.001);
      vec3 broad=texture2D(grain,vec2(v*.09,z*.021)).rgb;
      vec3 fine=texture2D(grain,vec2(v*.61,z*.17)).rgb;
      diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.25,.6,.15))),diffuseColor.rgb,.78);
      diffuseColor.rgb*=.62+1.15*broad.g+.3*fine.r;
      // Rain streaks and road film run down from the lip.
      float streak=smoothstep(.2,.42,texture2D(grain,vec2(z*.33,v*.04)).g);
      diffuseColor.rgb*=1.-.34*streak*(1.-lane.z);
      float seam=abs(mod(z+6.,12.)-6.);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.013),(1.-smoothstep(.02,.035+px,seam))*(1.-smoothstep(.1,.5,px)));
      // Tyres and body panels scuff the inner face of the rail.
      float scuff=lane.z*smoothstep(.3,.5,texture2D(grain,vec2(z*.047,v*1.7)).r+.3*fine.b);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03),scuff*.6);
      // Both inner faces use height above the deck, even on inverted loops.
      float h=lane.x;
      float mount=abs(mod(z+1.5,3.)-1.5);
      float close=lane.z*(1.-smoothstep(.18,.56,px));
      float post=close*(1.-smoothstep(.063,.076+px,mount));
      float socket=length(vec2(mount,abs(h-.43)-.23));
      float nut=close*(1.-smoothstep(.025,.041+px,socket));
      diffuseColor.rgb*=1.-.46*lane.z*(1.-smoothstep(.04,.38,h));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.095,.098,.102),post*.87);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.48,.46,.42),nut);
      float skid=close*smoothstep(.11,.23,fine.r+.16*broad.r)*(1.-smoothstep(.0,.074,abs(h-.34+.053*broad.r)));
      diffuseColor.rgb*=1.-.56*skid;
      ${
        formed
          ? `
      // The joint is centred on the supporting upright. Sample once for
      // material, ambient occlusion and the pressed profile on both faces.
      vec3 plate=texture2D(stamping,vec2(z/3.+.5,h+.073)).rgb;
      float panel=lane.z*(1.-smoothstep(.24,1.3,px));
      float fastener=panel*smoothstep(.72,.88,plate.b);
      float channel=panel*(1.-smoothstep(.24,.57,plate.b));
      diffuseColor.rgb*=mix(1.,clamp(plate.b*1.58,.16,1.),panel);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.038,.042,.047),channel*.65);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.398,.368),fastener);
      // Long abrasions expose the primer at tyre and door height.
      vec3 rub=texture2D(grain,vec2(z*.031,.7+h*4.3)).rgb;
      float graze=panel*smoothstep(.21,.45,rub.r+.39*broad.b+.17*fine.r)
        *(1.-smoothstep(.028,.094,abs(h-.48-.038*streak)));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.128,.129,.125),.78*graze);
      diffuseColor.rgb*=1.-panel*.26*streak*(1.-h);
      `
          : ""
      }`,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          `
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(.32+.5*fine.g+.4*scuff+.17*skid-.16*nut,.16,.9);
      ${formed ? "roughnessFactor=clamp(roughnessFactor+.17*graze-.18*fastener,.18,.87);" : ""}`,
        );
    if (formed)
      s.fragmentShader = s.fragmentShader
        .replace(
          "#include <metalnessmap_fragment>",
          `
        #include <metalnessmap_fragment>
        metalnessFactor=max(metalnessFactor,.77*fastener+.16*channel+.19*graze);`,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
        #include <normal_fragment_maps>
        // Derive a tangent frame in metres. The left and right rail UVs
        // have opposite winding and the road can be fully inverted.
        vec3 dpdx=dFdx(-vViewPosition),dpdy=dFdy(-vViewPosition);
        vec2 dsdx=dFdx(lane.yx),dsdy=dFdy(lane.yx);
        vec3 ax=cross(dpdy,normal),ay=cross(normal,dpdx);
        vec3 along=ax*dsdx.x+ay*dsdy.x,upRail=ax*dsdx.y+ay*dsdy.y;
        vec2 emboss=plate.rg*2.-1.;
        float norm=inversesqrt(max(1.e-12,max(dot(along,along),dot(upRail,upRail))));
        normal=normalize(normal+norm*panel*1.35*(along*emboss.x+upRail*emboss.y));`,
        )
        .replace(
          "#include <clearcoat_normal_fragment_begin>",
          `
        #include <clearcoat_normal_fragment_begin>
        #ifdef USE_CLEARCOAT
        clearcoatNormal=normal;
        #endif`,
        );
    firelight(s, spill, true);
  };
  return mat;
}

function lampMaterial(clock) {
  const mat = new T.MeshBasicMaterial({
    vertexColors: true,
    side: T.DoubleSide,
  });
  mat.customProgramCacheKey = () => "skyway-lamp";
  mat.onBeforeCompile = (s) => {
    s.uniforms.seconds = clock;
    s.vertexShader =
      "attribute vec2 pulse;varying vec2 beat;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nbeat=pulse;",
      );
    s.fragmentShader =
      "varying vec2 beat;uniform float seconds;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `
      #include <color_fragment>
      // Lamps chase in the driving direction; gates pulse together.
      float run=.5+.5*sin(beat.x*.21-seconds*9.);
      diffuseColor.rgb*=mix(.75+1.7*run*run*run,2.4+.9*sin(seconds*11.+beat.x),beat.y);`,
      );
  };
  return mat;
}

// The wall of a vortex. Water or storm cloud turns with the traffic.
function vortexMaterial(id, noise, clock) {
  const wet = id === 5;
  const mat = new T.MeshPhysicalMaterial({
    color: wet ? 0x0d6f86 : 0x39405a,
    roughness: wet ? 0.22 : 0.8,
    clearcoat: wet && !tablet ? 0.6 : 0,
    clearcoatRoughness: 0.12,
    side: T.DoubleSide,
  });
  mat.defines = { ...mat.defines, WET: wet ? 1 : 0 };
  mat.customProgramCacheKey = () => "skyway-vortex-" + (wet ? "sea" : "storm");
  mat.onBeforeCompile = (s) => {
    // The swell chart is smooth at every scale. Boosted photographic grain
    // turned the wall into static.
    s.uniforms.grain = { value: waveChart() };
    s.uniforms.seconds = clock;
    s.uniforms.lampTint = { value: new T.Color(liveries[id].lamp) };
    s.vertexShader =
      "attribute vec3 swirl;varying vec3 wind;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nwind=swirl;",
      );
    s.fragmentShader =
      "varying vec3 wind;uniform sampler2D grain;uniform float seconds;uniform vec3 lampTint;\n" +
      "vec3 film(vec2 p){vec3 w=texture2D(grain,p).rgb;return clamp(vec3(.5+(w.r-.5)*1.3,.5+(w.b-.5)*1.55,.5+(w.g-.5)*1.3),0.,1.);}\n" +
      s.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
      #include <color_fragment>
      // wind: turns around the axis, metres down the wall, share of the drop.
      // Whole repeats around the axis keep the texture free of a seam.
      float lean=wind.y*.011;
      float t=seconds*(.05+.09*wind.z);
      vec3 far=film(vec2(wind.x*2.+lean-t,wind.y*.0042));
      // Large billows fold the smaller ones, as in a real shear layer.
      vec2 fold=(far.rb-.5)*.34;
      vec3 mid=film(vec2(wind.x*5.+lean*2.6-t*2.1,wind.y*.0125+.3)+fold);
      vec3 fine=film(vec2(wind.x*17.+lean*9.-t*5.,wind.y*.047)+fold*2.+(mid.rb-.5)*.3);
      // Spray finer than a pixel would only glitter. Let it blur into mist.
      #if WET==1
      float blur=smoothstep(.04,.26,fwidth(wind.y));
      #else
      // Cloud has no glitter, so its billows can stay legible further out.
      float blur=smoothstep(.12,.9,fwidth(wind.y));
      #endif
      fine=mix(fine,vec3(.45),.55+.45*blur);mid=mix(mid,vec3(.45),.3+.4*blur);
      // Long arms wind down into the throat, torn up by the noise.
      float arm=.5+.5*sin(6.28318*(5.*wind.x+wind.y*.019-t*3.)+3.4*far.g+1.8*mid.r);
      float strand=.5+.5*sin(6.28318*(13.*wind.x+wind.y*.06-t*7.)+3.6*mid.g+.8*fine.r);
      float crest=smoothstep(.62,.98,arm*.72+.42*mid.g)*(.68+.32*fine.g);
      crest=max(crest,smoothstep(.86,1.,strand)*(.25+.5*mid.b));
      // Sample the unwarped chart separately. Derivatives of a folded
      // chart otherwise average out all small waves on the far wall.
      vec3 chop=film(vec2(wind.x*19.+lean*3.-t*1.8,wind.y*.059-t*.47));
      float churn=.48*chop.g+.34*mid.g+.18*far.g;
      #if WET==1
        // Deep water between the arms, light through the thin crests and
        // foam that tears into strands and bubbles.
        float sheet=.5*far.g+.32*mid.g+.18*fine.g;
        diffuseColor.rgb=mix(vec3(.004,.045,.066),vec3(.03,.27,.29),smoothstep(.3,.74,sheet));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.07,.42,.4),smoothstep(.35,.9,arm)*.45*sheet);
        vec3 froth=film(vec2(wind.x*41.+lean*14.-t*7.,wind.y*.13)+(fine.rb-.5)*.5);
        float strands=smoothstep(.3,.72,froth.g*.55+fine.g*.45);
        float lacy=mix(.19+.81*strands,.56,smoothstep(.3,.9,blur));
        float breaker=smoothstep(.48,.71,churn+.21*crest+.08*(chop.r-.5));
        float foam=clamp(crest*lacy*.54+breaker*(.33+.56*strands),0.,.95);
        diffuseColor.rgb*=vec3(.56,.66,.78)*(.54+.86*churn);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.82,.83),foam);
        diffuseColor.rgb+=vec3(.02,.05,.05)*strands*(1.-crest)*mid.g;
      #else
        // Heavy vapour: slate in the folds, pale where a billow turns outwards.
        float dense=.38*far.g+.27*mid.g+.12*fine.g+.23*chop.g;
        float lobe=smoothstep(.3,.92,dense+.42*(mid.b-.5)+.24*(fine.b-.5));
        diffuseColor.rgb=mix(vec3(.026,.031,.042),vec3(.3,.325,.37),lobe*lobe*(.55+.45*lobe));
        diffuseColor.rgb*=(.72+.56*smoothstep(.2,.9,arm))*(.68+.62*churn);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.47,.52),crest*lobe*.4);
      #endif
      diffuseColor.rgb*=1.-.45*wind.z*wind.z;`,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          `
      #include <roughnessmap_fragment>
      #if WET==1
        roughnessFactor=mix(.17,.79,foam);
      #endif`,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `#include <normal_fragment_maps>
          #if WET==1
            // Slopes in the chart's circumferential and downhill directions.
            vec3 up=mat3(viewMatrix)*vec3(0.,1.,0.);
            vec3 tangent=cross(up,normal);
            tangent*=inversesqrt(max(1.e-6,dot(tangent,tangent)));
            vec2 slope=(chop.rb-.5)*.84+(far.rb-.5)*.58;
            normal=normalize(normal+(tangent*slope.x+cross(tangent,normal)*slope.y)*(1.-.68*foam));
          #endif`,
        )
        .replace(
          "#include <clearcoat_normal_fragment_maps>",
          `#include <clearcoat_normal_fragment_maps>
          #ifdef USE_CLEARCOAT
          clearcoatNormal=normal;
          #endif`,
        )
        .replace(
          "#include <emissivemap_fragment>",
          `
      #include <emissivemap_fragment>
      #if WET==0
        // Lightning travels inside the cloud, never as a full flash.
        float cell=floor(seconds*1.7);
        float spot=fract(sin(cell*43.7)*917.3),beat=fract(seconds*1.7);
        float strike=step(.45,fract(sin(cell*17.1)*431.7))*exp(-beat*5.)*(.6+.4*sin(beat*46.));
        float around=abs(fract(wind.x-spot+.5)-.5);
        totalEmissiveRadiance+=lampTint*strike*exp(-around*around*90.)*(.1+1.5*mid.g*mid.g)*1.5;
      #endif`,
        );
  };
  return mat;
}

// Cross-section of the channel in metres: lateral position, height, tint
// (0 lacquer, 1 lip, 2 underside) and whether the face can be scuffed.
const profile = [
  [8.98, 0, 0, 1],
  [9.24, 0.1, 0, 1],
  [9.36, 0.82, 0, 1],
  [9.48, 0.98, 1, 0],
  [9.76, 0.98, 1, 0],
  [9.88, 0.82, 0, 0],
  [9.88, -0.42, 0, 0],
  [9.5, -0.86, 2, 0],
  [6.6, -1.02, 2, 0],
];
const outline = [
  ...profile,
  ...profile.map(([x, y, a, b]) => [-x, y, a, b]).reverse(),
];

function signTexture(lines, tint) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const c = canvas.getContext("2d");
  c.fillStyle = "#0a0d11";
  c.fillRect(0, 0, 1024, 256);
  for (let i = 0; i < 1024; i += 8) {
    c.fillStyle = i % 16 ? "#0d1116" : "#080a0d";
    c.fillRect(i, 0, 4, 256);
  }
  c.fillStyle = tint;
  for (let i = 0; i < 4; i++)
    for (const side of [0, 1]) {
      const x = side ? 1024 - 26 - i * 34 : 26 + i * 34;
      c.beginPath();
      c.moveTo(x - 14, 176);
      c.lineTo(x, 80 + 0);
      c.lineTo(x + 14, 176);
      c.lineTo(x, 146);
      c.fill();
    }
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = "#fff6e6";
  c.font = "italic 900 118px Arial Black, Arial, sans-serif";
  c.fillText(lines[0], 512, 104, 690);
  c.fillStyle = tint;
  c.font = "700 54px Arial, sans-serif";
  c.fillText(lines[1], 512, 206, 690);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

export function buildSkyway(track, noise) {
  const { sky, id } = track;
  const { frames } = sky;
  const n = frames.length;
  const group = new T.Group();
  group.name = "skyway";
  const clock = { value: 0 };
  const paint = liveries[id];
  const spill = tablet
    ? null
    : {
        count: { value: 0 },
        pairs: { value: Array.from({ length: 8 }, () => new T.Vector2()) },
      };
  const surface = deckMaterial(id, noise, clock, spill),
    shell = shellMaterial(id, noise, spill),
    lamp = lampMaterial(clock);
  const tints = [
    new T.Color(paint.deck),
    new T.Color(paint.joint),
    new T.Color(0x23272c),
  ];
  const lampColor = new T.Color(paint.lamp);
  const floor = basin[id];
  const at = (i) => frames[clamp(round(i), 0, n - 1)];
  const point = (i, x, y) => {
    const f = at(i);
    return f.p.clone().addScaledVector(f.r, x).addScaledVector(f.u, y);
  };

  // Clearance to every other road, including the ground circuit below.
  const roads = [];
  track.ground.frames.forEach((f, i) => i % 5 === 0 && roads.push([f.p, -1]));
  frames.forEach((f, i) => i % 5 === 0 && !f.gap && roads.push([f.p, i]));
  const blocked = (p, station, top, room = 15) =>
    roads.some(
      ([q, i]) =>
        (i < 0 || abs(i - station) > 30) &&
        q.y < top + 1 &&
        (q.x - p.x) ** 2 + (q.z - p.z) ** 2 < room * room,
    );
  const lampGeo = () => ({ pos: [], color: [], pulse: [], index: [] });
  const strip = (out, a, b, c, d, station, gate = 0, gain = 1) => {
    const k = out.pos.length / 3;
    for (const p of [a, b, c, d]) {
      out.pos.push(p.x, p.y, p.z);
      out.color.push(
        lampColor.r * gain,
        lampColor.g * gain,
        lampColor.b * gain,
      );
      out.pulse.push(station, gate);
    }
    out.index.push(k, k + 1, k + 2, k, k + 2, k + 3);
  };
  const add = (mesh, shadow = true) => {
    mesh.castShadow = shadow;
    mesh.receiveShadow = shadow;
    mesh.matrixAutoUpdate = false;
    // The suspended course lives above the baked height and light volumes.
    mesh.userData.movingScenery = true;
    mesh.userData.skyway = true;
    if (shadow) mesh.layers.enable(2);
    group.add(mesh);
    return mesh;
  };
  // No beam or stay may cross the space above any part of the deck.
  const inside = envelope(sky);
  const probe = new V();
  const free = (a, b) => {
    const n = Math.ceil(a.distanceTo(b) / 1.4);
    for (let i = 0; i <= n; i++)
      if (inside(probe.copy(a).lerp(b, i / max(1, n)), 0.35, 5.4, -0.35, 0))
        return false;
    return true;
  };
  const framing = () => {
    const work = steelwork();
    return {
      ...work,
      bar: (a, b, ...rest) => free(a, b) && work.bar(a, b, ...rest),
      tube: (path, ...rest) =>
        free(path[0], path.at(-1)) && work.tube(path, ...rest),
    };
  };
  const rims = (i) => {
    // The rails grow out of the road over the first few metres.
    const taper = ease(clamp((min(i, n - 1 - i) - 2) / 26));
    const w = 1 + at(i).widthDelta / 9.3;
    return [taper, w];
  };
  const gated = (i) => {
    for (const b of sky.boosters)
      if (i >= b.s - 1 && i <= b.s + b.length + 1)
        return ease(clamp(min(i - b.s + 1, b.s + b.length + 1 - i) / 3));
    return 0;
  };
  const size = 120;
  for (let first = 0; first < n - 1; first += size) {
    const last = min(n - 1, first + size);
    const road = { pos: [], normal: [], deck: [], index: [] },
      wall = { pos: [], color: [], deck: [], index: [] },
      glow = lampGeo();
    const steel = framing();
    let rows = 0,
      used = false;
    const cols = 8;
    let open = false;
    const span = sky.jump.end - sky.jump.start;
    for (let i = first; i <= last; i += 1) {
      const f = at(i);
      const void_ = f.gap && i !== sky.jump.start;
      if (void_) {
        open = false;
        continue;
      }
      const active = f.loop || f.roll || abs(f.bend) > 0.003;
      const stride = active ? 2 : 4;
      if (
        (i - first) % stride &&
        i !== last &&
        i !== sky.jump.start &&
        i !== sky.jump.end
      )
        continue;
      const [taper, w] = rims(i);
      const base = road.pos.length / 3;
      for (let j = 0; j <= cols; j++) {
        const x = (j / cols - 0.5) * 17.98 * w;
        const p = point(i, x, 0.012);
        road.pos.push(p.x, p.y, p.z);
        road.normal.push(f.u.x, f.u.y, f.u.z);
        road.deck.push(
          (j / cols - 0.5) * 17.98,
          i,
          gated(i) || -clamp((abs(f.bend) - 0.0025) * 260),
        );
      }
      // Flat-shaded folds: two vertices per profile corner.
      const wbase = wall.pos.length / 3;
      for (let j = 0; j < outline.length; j++) {
        const next = outline[(j + 1) % outline.length],
          here = outline[j];
        for (const [k, c] of [here, next].entries()) {
          const y = c[1] > 0 ? c[1] * taper : c[1] * (0.25 + 0.75 * taper);
          const p = point(i, c[0] * w, y);
          wall.pos.push(p.x, p.y, p.z);
          const lip = here[2] === 1 && next[2] === 1;
          const under = here[2] === 2 || next[2] === 2;
          // Blue couplings clamp the plates together every 24 metres.
          const t = tints[under ? 2 : lip ? 1 : 0];
          wall.color.push(t.r, t.g, t.b);
          const inner = here[3] && next[3];
          wall.deck.push(inner ? y : j + k + y, i, inner ? 1 : 0);
        }
      }
      if (open) {
        const up0 = base - cols - 1;
        for (let j = 0; j < cols; j++)
          road.index.push(
            up0 + j,
            up0 + j + 1,
            base + j + 1,
            up0 + j,
            base + j + 1,
            base + j,
          );
        const m = outline.length * 2,
          prev = wbase - m;
        for (let j = 0; j < m; j += 2) {
          if (j === m - 2) continue;
          wall.index.push(
            prev + j,
            wbase + j,
            prev + j + 1,
            prev + j + 1,
            wbase + j,
            wbase + j + 1,
          );
        }
        const from = open;
        for (const side of [-1, 1]) {
          const [t0, w0] = rims(from);
          const e = (s, ww, y) =>
            point(s, side * (9.27 * ww + 0.02 * y - 0.03), y);
          strip(
            glow,
            e(from, w0, 0.46 * t0),
            e(i, w, 0.46 * taper),
            e(i, w, 0.56 * taper),
            e(from, w0, 0.56 * t0),
            i,
            0,
            0.8,
          );
        }
      }
      open = i || 0.001;
      used = true;
      rows++;
    }
    if (used && rows > 1) {
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(road.pos, 3));
      g.setAttribute("normal", new T.Float32BufferAttribute(road.normal, 3));
      g.setAttribute("deck", new T.Float32BufferAttribute(road.deck, 3));
      g.setIndex(road.index);
      add(new T.Mesh(g, surface)).name = "sky-deck";
      const h = new T.BufferGeometry();
      h.setAttribute("position", new T.Float32BufferAttribute(wall.pos, 3));
      h.setAttribute("color", new T.Float32BufferAttribute(wall.color, 3));
      h.setAttribute("deck", new T.Float32BufferAttribute(wall.deck, 3));
      h.setIndex(wall.index);
      h.computeVertexNormals();
      add(new T.Mesh(h, shell)).name = "sky-shell";
    }

    // Structure under the plates, and everything that carries it.
    const { bar, tube } = steel;
    const dark = paint.steel,
      mid = new T.Color(paint.steel).lerp(new T.Color(0x8a8f92), 0.4).getHex();
    const solid = (i) => i >= 0 && i < n && !at(i).gap;
    const high = (i) => at(i).p.y - floor > 6 && min(i, n - i) > 34;
    for (let i = first; i < last; i++) {
      const f = at(i);
      if (!solid(i)) continue;
      const twist = f.loop || f.roll;
      if (i % 6 === 0 && high(i))
        bar(
          point(i, -9.4, -1.22),
          point(i, 9.4, -1.22),
          0.34,
          0.46,
          dark,
          "girder",
          f.u,
        );
      if (i % 6 === 0 && solid(i + 6) && high(i))
        for (const x of twist ? [-8.6, 8.6] : [-6.2, 6.2])
          bar(
            point(i, x, -1.52),
            point(i + 6, x, -1.52),
            0.52,
            0.82,
            mid,
            "girder",
            f.u,
          );
      if (
        i % 12 === 0 &&
        solid(i + 12) &&
        high(i) &&
        !f.roll &&
        !at(i + 12).roll &&
        !tablet
      )
        bar(
          point(i, -6.2, -1.62),
          point(i + 12, 6.2, -1.62),
          0.2,
          0.2,
          dark,
          "bar",
          f.u,
        );
      if (i % 24 === 0 && min(i, n - i) > 30)
        for (const side of [-1, 1]) {
          // Injection-moulded style coupling, scaled up to a bolted casting.
          bar(
            point(i - 0.9, side * 10.02, 0.1),
            point(i + 0.9, side * 10.02, 0.1),
            0.34,
            1.7,
            paint.joint,
            "column",
            f.u,
          );
          bar(
            point(i - 0.6, side * 10.24, 0.1),
            point(i + 0.6, side * 10.24, 0.1),
            0.2,
            1.0,
            0xd8d6cc,
            "bar",
            f.u,
          );
        }
    }
    // Metres of tower leg that would stand in a guard wall or over a deck.
    const fouls = (foot, head, base, crown, leg, stout = 1) => {
      const steps = Math.ceil((head.y - foot.y) / 1.5);
      let n = 0;
      for (const a of [-1, 1])
        for (const b of [-1, 1])
          for (let k = 0; k <= steps; k++) {
            const s = (base + ((crown - base) * k) / steps) / 2;
            probe.copy(foot).lerp(head, k / steps);
            probe.x += a * s;
            probe.z += b * s;
            const post = leg * (stout + ((1 - stout) * k) / steps);
            if (inside(probe, -1.6, 6, 1 + post * 0.85, 0)) n++;
          }
      return n;
    };
    // The tallest towers spread and thicken towards the foot, as real ones do.
    const build = (wide, narrow, size, height = 0) => {
      const stout = 1 + (clamp(height / 90, 1, 1.8) - 1) * size;
      const crown = narrow + 1.2 * size,
        base = max(wide * (1 + 0.25 * size) * stout, crown);
      return [base, crown, crown * (0.13 + 0.2 * size), stout ** 0.7];
    };
    const lattice = (foot, head, wide, narrow) => {
      const height = head.y - foot.y;
      if (height < 1) return;
      const bays = max(1, round(height / (13 * clamp(height / 90, 1, 1.7))));
      // Heavy box legs, plated at every node: this has to look able to carry
      // a road. Slimmer towers read as scaffolding about to fold.
      // Beside another deck the tower slims down until it clears the guards.
      let shape,
        least = Infinity;
      for (const size of [1, 0.75, 0.5, 0.25]) {
        const next = build(wide, narrow, size, height);
        const n = fouls(foot, head, ...next);
        if (n < least) [shape, least] = [next, n];
        if (!n) break;
      }
      const [base, crown, slim, stout] = shape;
      const corner = (t, a, b) => {
        const s = (base + (crown - base) * t) / 2;
        return foot
          .clone()
          .lerp(head, t)
          .add(new V(a * s, 0, b * s));
      };
      const ring = [
        [1, 1],
        [1, -1],
        [-1, -1],
        [-1, 1],
      ];
      for (let k = 0; k < bays; k++) {
        const t = k / bays,
          q = (k + 1) / bays;
        const leg = slim * (stout + (1 - stout) * t);
        ring.forEach(([a, b], j) => {
          const [c, d] = ring[(j + 1) % 4];
          const low = corner(t, a, b),
            high = corner(q, a, b);
          bar(low, high, leg, leg, mid, "column", up, head);
          bar(
            high,
            corner(q, c, d),
            leg * 0.55,
            leg * 0.62,
            dark,
            "bar",
            up,
            head,
          );
          if (!tablet || k % 2)
            bar(
              low,
              corner(q, c, d),
              leg * 0.42,
              leg * 0.42,
              dark,
              "bar",
              up,
              head,
            );
          if (!tablet)
            bar(
              corner(t, c, d),
              high,
              leg * 0.42,
              leg * 0.42,
              dark,
              "bar",
              up,
              head,
            );
          const plate = 1.5 / low.distanceTo(high);
          bar(
            high.clone().lerp(low, plate),
            high.clone().lerp(low, -plate * 0.4),
            leg * 1.24,
            leg * 1.24,
            mid,
            "column",
            up,
            head,
          );
        });
      }
    };
    for (let i = first; i < last; i++) {
      if (i % 66 !== 33 || !solid(i)) continue;
      let s = i;
      const fit = (j) => {
        const f = at(j);
        if (!solid(j) || !solid(j - 6) || f.loop || f.roll || f.u.y < 0.5)
          return false;
        if (f.p.y - floor < 16 || min(j, n - j) < 110) return false;
        return !blocked(f.p, j, f.p.y - 6);
      };
      for (const d of [0, 8, -8, 16, -16, 24, -24])
        if (fit(i + d)) {
          s = i + d;
          break;
        }
      if (!fit(s)) continue;
      const f = at(s);
      const deck = point(s, 0, -2.1);
      // On a climb the uphill legs top out lower, clear of the sloping deck.
      const lean = Math.sqrt(1 - min(1, f.u.y) ** 2) / f.u.y;
      const head = new V(deck.x, deck.y - 4 - 1.5 * lean, deck.z);
      const tall = head.y - floor;
      lattice(
        new V(head.x, floor, head.z),
        head,
        min(11, 4.2 + tall * 0.045),
        3.6,
      );
      for (const side of [-1, 1]) {
        bar(head, point(s, side * 7.4, -1.9), 1.5, 1.5, mid, "column");
        bar(head, point(s + 7, side * 6.2, -1.9), 0.95, 0.95, dark);
        bar(head, point(s - 7, side * 6.2, -1.9), 0.95, 0.95, dark);
      }
      // Cable stays on the open climbs and the high plateau.
      if (((i - 33) / 66) % 2 || tall < 70 || abs(f.bend) > 0.004) continue;
      if (blocked(f.p, s, f.p.y + 34, 26)) continue;
      const mast = (side, y) => point(s, side * 11.1, 0).add(new V(0, y, 0));
      for (const side of [-1, 1]) {
        bar(
          mast(side, -2.4),
          mast(side, 27),
          1.35,
          1.35,
          paint.joint,
          "column",
          f.f,
        );
        bar(
          point(s, side * 7.4, -1.9),
          mast(side, -2.2),
          0.7,
          0.7,
          mid,
          "column",
        );
        for (const d of [-44, -31, -18, 18, 31, 44]) {
          if (!solid(s + d)) continue;
          tube(
            [
              mast(side, 26 - (44 - abs(d)) * 0.24),
              point(s + d, side * 10, -0.2),
            ],
            0.055,
            0xb9bcbd,
            5,
          );
        }
        strip(
          glow,
          mast(side, 27.1).addScaledVector(f.r, -0.5),
          mast(side, 27.1).addScaledVector(f.r, 0.5),
          mast(side, 28).addScaledVector(f.r, 0.5),
          mast(side, 28).addScaledVector(f.r, -0.5),
          0,
          1,
        );
      }
      bar(mast(-1, 20), mast(1, 20), 0.7, 0.9, paint.joint, "girder");
      bar(mast(-1, 24.4), mast(1, 24.4), 0.5, 0.6, mid, "girder");
    }

    // Launch gates: three lit portals over the running chevrons.
    for (const b of sky.boosters) {
      if (b.s < first || b.s >= last) continue;
      for (const d of [1, 13, 25]) {
        const s = b.s + d,
          f = at(s);
        if (!solid(s)) continue;
        const frame = (x, y, o = 0) => point(s, x, y).addScaledVector(f.f, o);
        const arch = [
          [-10.5, -1],
          [-10.7, 4.4],
          [-8.6, 7.4],
          [8.6, 7.4],
          [10.7, 4.4],
          [10.5, -1],
        ];
        for (let k = 0; k < 5; k++) {
          const [ax, ay] = arch[k],
            [bx, by] = arch[k + 1];
          bar(frame(ax, ay), frame(bx, by), 0.85, 0.62, dark, "column", f.f);
          const inset = (x, y) => [x * 0.957, y > 5 ? y - 0.45 : y];
          const [cx, cy] = inset(ax, ay),
            [dx, dy] = inset(bx, by);
          for (const o of [-0.24, 0.24])
            strip(
              glow,
              frame(cx, cy, o - 0.07),
              frame(dx, dy, o - 0.07),
              frame(dx, dy, o + 0.07),
              frame(cx, cy, o + 0.07),
              d * 0.4,
              1,
            );
        }
        for (const side of [-1, 1])
          bar(
            frame(side * 10.6, 1),
            frame(side * 10.6, 1, d === 25 ? -2.4 : 2.4),
            1.1,
            1.9,
            paint.joint,
            "column",
            f.u,
          );
      }
    }
    // Corkscrew hoops around the axis of rotation.
    for (const r of sky.rolls)
      for (
        let s = r.start, hoops = max(7, round((r.end - r.start) / 36));
        s <= r.end;
        s += (r.end - r.start) / hoops
      ) {
        if (s < first || s >= last) continue;
        const f = at(s);
        const axis = f.p.clone().addScaledVector(f.u, 8.4);
        const a = f.f.clone().cross(up).normalize(),
          b = a.clone().cross(f.f);
        const rim = (k, rad = 15.2, o = 0) =>
          axis
            .clone()
            .addScaledVector(a, rad * cos((k * PI) / 12))
            .addScaledVector(b, rad * sin((k * PI) / 12))
            .addScaledVector(f.f, o);
        for (let k = 0; k < 24; k++) {
          bar(
            rim(k),
            rim(k + 1),
            0.8,
            0.62,
            k % 6 < 1 ? paint.joint : dark,
            "column",
            f.f,
          );
          strip(
            glow,
            rim(k, 14.75, -0.1),
            rim(k + 1, 14.75, -0.1),
            rim(k + 1, 14.75, 0.1),
            rim(k, 14.75, 0.1),
            s,
            1,
            0.8,
          );
        }
        for (const side of [14, 22]) {
          const top = rim(side);
          if (!blocked(top, s, top.y))
            lattice(new V(top.x, floor, top.z), top, 4.4, 2);
        }
        for (const side of [-1, 1]) {
          const edge = point(s, side * 9.4, -1.3);
          const way = edge.clone().sub(axis).normalize();
          bar(edge, axis.clone().addScaledVector(way, 15.1), 0.5, 0.5, mid);
        }
      }
    // A sweep hangs from masts on its outside. Its own deck is too steep to
    // stand on.
    for (const w of sky.bowls) {
      if (w.type !== "sweep") continue;
      for (let s = max(first, w.start + 12); s < min(last, w.end - 12); s++) {
        if ((s - w.start) % 44 !== 12) continue;
        const f = at(s);
        const out = f.u.clone().setY(0).normalize().negate();
        const head = f.p.clone().addScaledVector(out, 11);
        if (blocked(head, s, f.p.y - 14)) continue;
        head.y += 9;
        lattice(new V(head.x, floor, head.z), head, 6.4, 3.2);
        for (const x of [-7, 0, 7])
          for (const d of [-6, 6])
            bar(
              new V(head.x, min(head.y, point(s, x, 0).y), head.z),
              point(s + d, x, -1.6),
              1.05,
              1.05,
              mid,
              "column",
            );
      }
    }
    // One gantry carries each ring, or both turns of a helix.
    for (const l of sky.loops) {
      if (l.start < first || l.start >= last) continue;
      const f0 = at(l.start - 4)
          .f.clone()
          .setY(0)
          .normalize(),
        r0 = f0.clone().cross(up);
      const mid0 = new V();
      const count = l.end - l.start;
      for (let k = 0; k < count; k++)
        mid0.addScaledVector(at(l.start + k).p, 1 / count);
      const R = l.radius,
        reach = R + 7,
        base = at(l.start).p.y;
      let half = 11.5 * l.turns + 13;
      const place = (a, b, y) =>
        new V(mid0.x, base + y, mid0.z)
          .addScaledVector(f0, a * reach)
          .addScaledVector(r0, b * half);
      const top = 2 * R + 6;
      // Stand the gantry far enough out for its heavy legs to miss the road.
      const strike = () => {
        let n = 0;
        for (const a of [-1, 1])
          for (const b of [-1, 1]) {
            const head = place(a, b, top);
            n += fouls(
              new V(head.x, floor, head.z),
              head,
              ...build(6.5, 3.4, 1, head.y - floor),
            );
          }
        return n;
      };
      let best = half,
        least = Infinity;
      for (const stop = half + 10; half <= stop && least; half++) {
        const n = strike();
        if (n < least) [best, least] = [half, n];
      }
      half = best;
      for (const a of [-1, 1])
        for (const b of [-1, 1]) {
          const head = place(a, b, top);
          lattice(new V(head.x, floor, head.z), head, 6.5, 3.4);
        }
      for (const b of [-1, 1]) {
        bar(
          place(-1, b, top),
          place(1, b, top),
          1.2,
          1.7,
          paint.joint,
          "girder",
        );
        bar(
          place(-1, b, top - 6),
          place(1, b, top - 6),
          0.6,
          0.8,
          mid,
          "girder",
        );
        for (let k = -4; k < 4; k++) {
          bar(
            place(k / 4, b, k % 2 ? top : top - 6),
            place((k + 1) / 4, b, k % 2 ? top - 6 : top),
            0.32,
            0.32,
            dark,
          );
        }
      }
      for (const a of [-1, -0.34, 0.34, 1])
        bar(place(a, -1, top), place(a, 1, top), 0.9, 1.3, mid, "girder");
      for (let k = 0; k < l.turns; k++) {
        const crest = l.start + ((k + 0.5) * count) / l.turns;
        for (const d of [-13, 13])
          for (const x of [-8, 8]) {
            const p = point(crest + d, x, -1.5);
            bar(p, new V(p.x, base + top, p.z), 0.46, 0.46, mid);
          }
        for (const q of [0.25, 0.75]) {
          const side = l.start + ((k + q) * count) / l.turns;
          const a = q < 0.5 ? 1 : -1;
          for (const x of [-8, 8]) {
            const p = point(side, x, -1.5);
            const b = clamp(p.clone().sub(mid0).dot(r0) / half, -1, 1);
            bar(p, place(a, b, R), 0.42, 0.42, mid);
          }
          bar(place(a, -1, R), place(a, 1, R), 0.8, 1.1, mid, "girder");
        }
      }
    }
    if (steel.count()) {
      const mesh = add(steel.finish());
      mesh.name = "sky-steel";
    }
    addGlow(glow);
    void span;
  }
  function addGlow(glow) {
    if (!glow.index.length) return;
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(glow.pos, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(glow.color, 3));
    g.setAttribute("pulse", new T.Float32BufferAttribute(glow.pulse, 2));
    g.setIndex(glow.index);
    const mesh = add(new T.Mesh(g, lamp), false);
    mesh.layers.enable(2);
    mesh.name = "sky-lamps";
  }

  // The wall of a funnel lies just under the road and closes the space
  // between its coils. It opens wherever another stretch passes through.
  for (const w of sky.bowls) {
    if (w.type !== "funnel") continue;
    const [r0, r1] = w.radii,
      [y0, y1] = w.levels;
    const narrow = min(r0, r1),
      wide = max(r0, r1),
      low = min(y0, y1),
      steep = abs(y1 - y0) / (wide - narrow);
    const drop = 1.5 / cos(Math.atan(steep));
    // From the rim down the cone, then into the throat.
    const curve = [];
    const rows = 22;
    for (let k = 0; k <= rows; k++) {
      const rho = wide - 3 - ((wide - narrow + 5) * k) / rows;
      curve.push([rho, low + (rho - narrow) * steep - drop]);
    }
    const [r2, y2] = curve.at(-1);
    for (let k = 1; k <= 9; k++) {
      const t = k / 9;
      curve.push([
        r2 * (1 - 0.62 * (1 - (1 - t) ** 2)),
        y2 - t * (y2 - floor - 1),
      ]);
    }
    const around = 144;
    const pos = [],
      swirl = [],
      index = [];
    let fall = 0;
    curve.forEach(([rho, y], k) => {
      if (k) fall += hypot(rho - curve[k - 1][0], y - curve[k - 1][1]);
      for (let j = 0; j <= around; j++) {
        const a = (j / around) * 2 * PI;
        pos.push(w.centre[0] + rho * cos(a), y, w.centre[1] + rho * sin(a));
        swirl.push((w.dir * j) / around, fall, k / (curve.length - 1));
      }
    });
    const corner = new V();
    const open = curve.flatMap((_, k) =>
      Array.from({ length: around + 1 }, (_, j) => {
        corner.fromArray(pos, 3 * (k * (around + 1) + j));
        return inside(corner, -0.6, 7.5, 0.8, 0);
      }),
    );
    for (let k = 0; k < curve.length - 1; k++)
      for (let j = 0; j < around; j++) {
        const a = k * (around + 1) + j,
          c = a + around + 1;
        if (open[a] || open[a + 1] || open[c] || open[c + 1]) continue;
        index.push(a, a + 1, c, c, a + 1, c + 1);
      }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("swirl", new T.Float32BufferAttribute(swirl, 3));
    g.setIndex(index);
    g.computeVertexNormals();
    const wall = add(new T.Mesh(g, vortexMaterial(id, noise, clock)), false);
    // Cloud scatters light through its depth. A crisp shadow, or the straight
    // edge of the shadow map, would turn the vapour into a painted board.
    wall.receiveShadow = id === 5;
    wall.layers.enable(2);
    wall.name = "sky-vortex";
  }

  // A sweep turns around a lit tower.
  for (const w of sky.bowls) {
    if (w.type !== "sweep") continue;
    const a = at(w.start + 30),
      b = at(round((w.start + w.end) / 2));
    const ahead = (f) => f.u.clone().setY(0).normalize();
    // The deck faces the axis, so two surface normals meet there.
    const ua = ahead(a),
      ub = ahead(b);
    const cross = ua.x * ub.z - ua.z * ub.x;
    const dx = b.p.x - a.p.x,
      dz = b.p.z - a.p.z;
    const reach = (dx * ub.z - dz * ub.x) / cross;
    const axis = new V(a.p.x + ua.x * reach, floor, a.p.z + ua.z * reach);
    const top = at(w.end).p.y + 34;
    if (blocked(axis, -99, top, 19)) continue;
    const tower = steelwork(),
      halo = lampGeo();
    const sides = 12;
    const radius = (y) => 9.4 - 3.6 * clamp((y - floor) / (top - floor)) ** 0.7;
    const rim = (k, y, r = radius(y)) =>
      new V(
        axis.x + r * cos((k * 2 * PI) / sides),
        y,
        axis.z + r * sin((k * 2 * PI) / sides),
      );
    const floors = round((top - floor) / 13);
    for (let q = 0; q < floors; q++) {
      const y = floor + ((top - floor) * q) / floors,
        z = floor + ((top - floor) * (q + 1)) / floors;
      for (let k = 0; k < sides; k++) {
        tower.bar(rim(k, y), rim(k, z), 0.7, 0.7, paint.steel, "column");
        tower.bar(
          rim(k, z),
          rim(k + 1, z),
          0.6,
          0.8,
          q % 3 ? paint.steel : paint.joint,
          "girder",
        );
        if ((k + q) % 2)
          tower.bar(rim(k, y), rim(k + 1, z), 0.3, 0.3, 0x787d80);
        if (q % 2)
          strip(
            halo,
            rim(k, z + 0.5, radius(z) + 0.7),
            rim(k + 1, z + 0.5, radius(z) + 0.7),
            rim(k + 1, z + 1.3, radius(z) + 0.7),
            rim(k, z + 1.3, radius(z) + 0.7),
            k * 2 + q * 5,
            1,
          );
      }
    }
    add(tower.finish()).name = "sky-tower";
    addGlow(halo);
  }

  // Flying rings across the open gap, each on its own guyed mast.
  const { jump } = sky;
  const rings = steelwork(),
    halo = lampGeo(),
    fire = { pos: [], corner: [], seed: [], index: [] };
  for (const [t, ring] of sky.rings.entries()) {
    const s = ring.i,
      way = at(s).f.clone().setY(0).normalize();
    way.y = ring.slope;
    way.normalize();
    // Square to the arc that threads it.
    const f = { r: at(s).r, f: way, u: at(s).r.clone().cross(way) };
    const centre = at(s).p.clone().setY(ring.y);
    const radius = ring.radius;
    const rim = (k, r, o = 0) =>
      centre
        .clone()
        .addScaledVector(f.r, r * cos((k * PI) / 18))
        .addScaledVector(f.u, r * sin((k * PI) / 18))
        .addScaledVector(f.f, o);
    for (let k = 0; k < 36; k++) {
      rings.bar(
        rim(k, radius, -0.6),
        rim(k + 1, radius, -0.6),
        0.42,
        0.42,
        paint.steel,
        "column",
        f.f,
      );
      rings.bar(
        rim(k, radius, 0.6),
        rim(k + 1, radius, 0.6),
        0.42,
        0.42,
        paint.steel,
        "column",
        f.f,
      );
      rings.bar(
        rim(k, radius, -0.6),
        rim(k + 1, radius, 0.6),
        0.16,
        0.16,
        paint.joint,
      );
      strip(
        halo,
        rim(k, radius - 0.35, -0.2),
        rim(k + 1, radius - 0.35, -0.2),
        rim(k + 1, radius - 0.35, 0.2),
        rim(k, radius - 0.35, 0.2),
        k * 2,
        1,
      );
      // A burner row. Each tongue is one billboard in the plane of the ring.
      const q = fire.pos.length / 3,
        root = rim(k + 0.5, radius + 0.1);
      const out = rim(k + 0.5, radius + 1)
        .sub(root)
        .normalize();
      const flame = out.clone().multiplyScalar(0.45).add(up).normalize();
      const side = f.f.clone().cross(flame).normalize();
      const h = 4.6;
      for (const [x, y] of [
        [-1, 0],
        [1, 0],
        [1, 1],
        [-1, 1],
      ]) {
        const p = root
          .clone()
          .addScaledVector(side, x * 1.7)
          .addScaledVector(flame, y * h - 0.4);
        fire.pos.push(p.x, p.y, p.z);
        fire.corner.push(x, y);
        fire.seed.push(k * 0.37 + t * 9);
      }
      fire.index.push(q, q + 1, q + 2, q, q + 2, q + 3);
    }
    const low = rim(27, radius + 0.4);
    // Over the landing hill a mast would stand on the road.
    if (s < jump.end - 40 && !blocked(low, s, low.y)) {
      const foot = new V(low.x, floor, low.z);
      const mastTop = low.clone();
      const bays = round((mastTop.y - foot.y) / 12);
      for (let k = 0; k < bays; k++) {
        const y0 = foot.y + ((mastTop.y - foot.y) * k) / bays,
          y1 = foot.y + ((mastTop.y - foot.y) * (k + 1)) / bays;
        const c = (y, a, b) => new V(low.x + a * 1.5, y, low.z + b * 1.5);
        const sq = [
          [1, 1],
          [1, -1],
          [-1, -1],
          [-1, 1],
        ];
        sq.forEach(([a, b], j) => {
          const [e, g] = sq[(j + 1) % 4];
          rings.bar(
            c(y0, a, b),
            c(y1, a, b),
            0.3,
            0.3,
            k % 2 ? 0xd9d6cc : 0xc8371a,
          );
          rings.bar(c(y0, a, b), c(y1, e, g), 0.15, 0.15, 0x8b8e90);
        });
      }
    }
  }
  add(rings.finish()).name = "sky-rings";
  addGlow(halo);
  const flames = new T.BufferGeometry();
  flames.setAttribute("position", new T.Float32BufferAttribute(fire.pos, 3));
  flames.setAttribute("corner", new T.Float32BufferAttribute(fire.corner, 2));
  flames.setAttribute("seed", new T.Float32BufferAttribute(fire.seed, 1));
  flames.setIndex(fire.index);
  const burner = new T.Mesh(
    flames,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      uniforms: { grain: { value: noise }, seconds: clock },
      vertexShader: `attribute vec2 corner;attribute float seed;varying vec2 c;varying float id;
      void main(){c=corner;id=seed;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 c;varying float id;uniform sampler2D grain;uniform float seconds;
      void main(){
        float t=seconds*.62+id;
        float a=texture2D(grain,vec2(c.x*.11+id*.31,c.y*.2-t)).g;
        float b=texture2D(grain,vec2(c.x*.23-id*.17,c.y*.41-t*1.9)).r;
        float turb=a*1.5+b*.9;
        float width=(1.-c.y)*(.55+.45*turb);
        float body=smoothstep(width,width*.25,abs(c.x+.5*(a-.25)*c.y*2.));
        float tip=1.-smoothstep(.25,1.,c.y+.55*(.5-turb));
        float heat=body*tip*smoothstep(0.,.05,c.y);
        vec3 glow=mix(vec3(1.,.16,.02),vec3(1.,.72,.3),heat*heat);
        gl_FragColor=vec4(glow*heat*2.6,1.);
      }`,
    }),
  );
  burner.renderOrder = 12;
  burner.matrixAutoUpdate = false;
  burner.userData.movingScenery = true;
  burner.frustumCulled = true;
  group.add(burner);

  // Overhead boards announce each act on the approach.
  const words = {
    climb: () => [
      "SKYWAY",
      round(frames[jump.start].p.y - frames[0].p.y) + " M CLIMB",
    ],
    sweep: (a) => ["CAROUSEL", round(a.turns * 360) + "° WALL SWEEP"],
    funnel: (a) =>
      a.down ? ["WHIRLPOOL", "DOWN THE FUNNEL"] : ["TORNADO", "UP THE FUNNEL"],
    invert: () => ["UPSIDE DOWN", "KEEP YOUR SPEED"],
    tower: (a) => [a.angle + "° WALL", a.height + " M STRAIGHT UP"],
    jump: () => ["MEGA JUMP", "SPEED = DISTANCE"],
    dive: (a) => ["FREEFALL", a.angle + "° · " + a.height + " M DROP"],
    loop: (a) => [a.turns + "× 360°", "LOOP · FULL THROTTLE"],
    roll: (a) => [
      a.turns > 1 ? a.turns + "× CORKSCREW" : "CORKSCREW",
      a.turns > 1 ? a.turns * 360 + "° WITHOUT A BREAK" : "BARREL ROLL AHEAD",
    ],
  };
  const boards = framing();
  for (const section of sky.sections) {
    if (!words[section.type]) continue;
    const s =
      section.type === "climb"
        ? 74
        : section.type === "dive" || section.type === "tower"
          ? section.start - 26
          : section.start - 142;
    const f = at(s);
    if (s < 40 || f.gap || f.loop || f.roll || at(s).u.y < 0.8) continue;
    if (section.type === "climb" && section.start > 60) continue;
    const map = signTexture(
      words[section.type](section),
      "#" + lampColor.getHexString(),
    );
    const board = new T.Mesh(
      new T.PlaneGeometry(15.2, 3.8),
      new T.MeshStandardMaterial({
        map,
        emissiveMap: map,
        emissive: 0xffffff,
        emissiveIntensity: 1.15,
        roughness: 0.5,
      }),
    );
    board.position.copy(point(s, 0, 9.6));
    board.quaternion.setFromRotationMatrix(
      new T.Matrix4().makeBasis(f.r, f.u, f.f.clone().negate()),
    );
    board.updateMatrix();
    add(board, false).name = "sky-board";
    for (const side of [-1, 1]) {
      boards.bar(
        point(s + 0.5, side * 10.7, -1.4),
        point(s + 0.5, side * 10.7, 12.2),
        0.7,
        0.7,
        paint.steel,
        "column",
        f.f,
      );
      boards.bar(
        point(s + 0.5, side * 10.7, 12),
        point(s + 0.5, side * 7, 12),
        0.5,
        0.5,
        paint.joint,
      );
    }
    for (const y of [7.5, 11.8])
      boards.bar(
        point(s + 0.5, -10.7, y),
        point(s + 0.5, 10.7, y),
        0.42,
        0.42,
        paint.steel,
        "girder",
        f.u,
      );
    for (let k = -4; k < 4; k++)
      boards.bar(
        point(s + 0.7, k * 2.6, k % 2 ? 7.5 : 11.8),
        point(s + 0.7, (k + 1) * 2.6, k % 2 ? 11.8 : 7.5),
        0.16,
        0.16,
        0x767b7e,
      );
  }
  if (boards.count()) add(boards.finish()).name = "sky-gantries";
  group.updateMatrixWorld(true);
  return {
    group,
    spill,
    update(seconds) {
      clock.value = seconds;
    },
  };
}
