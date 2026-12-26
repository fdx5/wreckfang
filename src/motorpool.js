import { trafficShadow, tyreFootprint } from "./traffic-contact.js";
import { tablet } from "./device.js";
import * as T from "three";
import { cameraOcclusion, screenDoor } from "./motion.js";
import { builder } from "./coachbuilder.js";
import { commercial } from "./commercial.js";
import { passenger } from "./passenger.js";
import { bodyFinish } from "./impact.js";
import { texture } from "./car.js";
import { fleet as catalog } from "./civilian.js";
import { trafficLenses, updateLampPower } from "./traffic-lamps.js";
import { garage, glazing, lacquer } from "./showroom.js";

export function civilianBody(spec) {
  const b = builder(spec);
  const radius = spec.heavy ? commercial(b, spec) : passenger(b, spec);
  const geo = b.geometry();
  geo.setAttribute("skin", geo.attributes.position);
  geo.userData.radius = radius;
  geo.userData.treads = b.treads;
  return geo;
}

function decals() {
  return texture(2048, 1152, (c) => {
    c.textAlign = "center";
    c.textBaseline = "middle";
    for (const [i, [text, bg, fg]] of [
      ["WF  27-81", "#efecde", "#182133"],
      ["TAXI", "#fcbe15", "#121210"],
      ["32   CENTRAL", "#0e1415", "#ffb733"],
      ["EXPRESS", "#13161e", "#e7efff"],
      ["FANG   //   LOGISTICS", "#15387a", "#fefefe"],
      ...catalog.map(({ index, name }) => [
        name.slice(0, 2).toUpperCase() + " • " + (1037 + index * 293),
        index % 4 === 2 ? "#f3c53f" : "#efecde",
        "#182133",
      ]),
    ].entries()) {
      c.save();
      c.translate((i % 4) * 512, Math.floor(i / 4) * 128);
      c.fillStyle = bg;
      c.fillRect(0, 0, 512, 128);
      c.fillStyle = fg;
      c.font = "900 98px Arial";
      c.fillText(text, 256, 68, 458);
      if (i >= 5) {
        c.fillStyle = "#123772";
        c.fillRect(0, 0, 24, 128);
        c.fillStyle = "#545252";
        for (const x of [42, 486]) c.fillRect(x, 12, 9, 9);
      }
      c.restore();
    }
  });
}

// One physical material per body. Surface ids select base coat, trim, glass,
// metal, tyre rubber, projector, stop light, marker or printed decal.
function enamel(map, probe, state, spec, power) {
  const mat = new T.MeshPhysicalMaterial({
    map,
    vertexColors: true,
    side: T.DoubleSide,
    clearcoat: 0.94,
    clearcoatRoughness: 0.077,
  });
  mat.onBeforeCompile = (s) => {
    s.uniforms.dynamic = { value: state };
    s.uniforms.lampVoltage = { value: power };
    s.uniforms.localMap = { value: probe.texture };
    s.uniforms.localMix = probe.weight;
    s.uniforms.cabin = {
      value: new T.Vector4(
        spec.width * 0.5,
        spec.height,
        spec.length * 0.5,
        spec.heavy ? 1 : 0,
      ),
    };
    s.vertexShader =
      `
      varying float kind;
      varying vec3 cabinRay;
      varying vec3 panelCurve;
      attribute float surfaceKind;
      attribute vec3 axle;
      uniform vec4 cabin;
      uniform vec4 dynamic;
      vec3 animatePart(vec3 v,float point){
        if(axle.x<.5)return v;
        vec2 center=axle.yz*point;
        bool drum=axle.x>1.5;
        float angle=drum?dynamic.y:-dynamic.x;
        mat2 spin=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
        if(drum){
          vec3 dir=normalize(vec3(0.,.0708,1.));
          vec3 q=v-vec3(0.,center);
          return vec3(0.,center)+q*cos(angle)+cross(dir,q)*sin(angle)+dir*dot(dir,q)*(1.-cos(angle));
        }
        return vec3(v.x,center+spin*(v.yz-center));
      }
    ` +
      s.vertexShader
        .replace(
          "#include <beginnormal_vertex>",
          `
      #include <beginnormal_vertex>
      objectNormal=animatePart(objectNormal,0.);
    `,
        )
        .replace(
          "#include <begin_vertex>",
          `
      #include <begin_vertex>
      kind=surfaceKind;
      panelCurve=normalMatrix*vec3(position.x*.12,(position.y/cabin.y-.51)*.16,position.z*.044);
      cabinRay=position-(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix);
      transformed=animatePart(transformed,1.);
    `,
        );
    s.fragmentShader =
      `
      varying float kind;
      varying vec3 cabinRay;
      varying vec3 panelCurve;
      float roadFilm=0.;
      uniform vec4 lampVoltage;
      uniform vec4 cabin;
      uniform vec4 dynamic;
      uniform samplerCube localMap;
      uniform float localMix;
    ` +
      s.fragmentShader
        .replace(
          "#include <map_fragment>",
          `
      if(opacity<.999 && fract(dot(floor(gl_FragCoord.xy),vec2(.75487766,.56984029)))>opacity)discard;
      bool coated=kind<.5, pane=abs(kind-2.)<.5, alloy=abs(kind-3.)<.5;
      if(kind>7.5)diffuseColor*=texture2D(map,vMapUv);
    `,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          `
      if(coated){
        // Pigment under lacquer absorbs on both passes. Road film collects
        // on the sills and fades out by the door handles.
        vec3 tint=sqrt(max(diffuseColor.rgb,vec3(0.)));
        float chroma=max(tint.r,max(tint.g,tint.b))-min(tint.r,min(tint.g,tint.b));
        diffuseColor.rgb*=mix(vec3(.88),.42+.46*tint,smoothstep(.04,.3,chroma));
        roadFilm=(1.-smoothstep(.3,1.05,panel.y))*(.55+.45*sin(panel.z*2.3+panel.y*5.+1.7*sin(panel.z*5.1)));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.118,.1),.5*clamp(roadFilm,0.,1.));
      }
      float roughnessFactor=coated?.204+.4*clamp(roadFilm,0.,1.):pane?.058:alloy?.25:kind<1.5?.52:.79;
    `,
        )
        .replace(
          "#include <metalnessmap_fragment>",
          `
      float metalnessFactor=coated?${tablet ? ".46" : ".16"}:pane?.67:alloy?.81:.074;
    `,
        )
        .replace(
          "#include <lights_physical_fragment>",
          `
      #include <lights_physical_fragment>
      if(!coated&&!pane)material.clearcoat=.0;
    `,
        )
        .replace(
          "#include <opaque_fragment>",
          `
      if(pane||coated){
        vec3 eye=normalize(vViewPosition);
        // A slight crown on stamped panels keeps a long highlight from
        // snapping across an entire flat door when the car passes.
        vec3 polish=coated?normalize(normal+panelCurve):normal;
        vec3 ray=inverseTransformDirection(reflect(-eye,polish),viewMatrix);
        float edge=pow(1.-min(1.,abs(dot(eye,normal))),3.);
        vec3 env=min(textureLod(localMap,ray,pane?.26:.65).rgb,vec3(4.));
        float reflectance=pane?.37+.52*edge:.125+.68*edge;
        if(coated)reflectance*=1.-.75*clamp(roadFilm,0.,1.);
        outgoingLight=mix(outgoingLight,env*vec3(.88,.94,1.),reflectance*localMix);
        // The road hides most of the sky from the lower flanks.
        if(coated)outgoingLight*=mix(1.,.52,1.-smoothstep(.18,.78,panel.y));
        if(pane){
          float laminate=smoothstep(.04,.35,abs(dot(normal,eye)));
          outgoingLight*=${tablet ? "mix(vec3(.83,.89,.98),vec3(.51,.68,.76),laminate)" : "mix(vec3(.9,.92,.93),vec3(.5,.56,.56),laminate)"};
          // The glass charts cover a single atlas cell. Black ceramic edging,
          // a sun strip and a recessed parcel shelf follow each pane.
          vec2 paneUV=vec2(vMapUv.x*4.,(1.-vMapUv.y)*9.);
          vec2 border=min(paneUV,1.-paneUV);
          float frame=smoothstep(.008,.04,min(border.x*1.82,border.y));
          float skyBand=smoothstep(.72,1.,paneUV.y);
          vec3 rayIn=normalize(cabinRay);
          vec3 seat=panel+rayIn*mix(.46,.84,cabin.w);
          float h=seat.y/cabin.y;
          float dx=abs(abs(seat.x)/cabin.x-.48);
          vec2 pad=vec2(dx,abs(h-.756)*1.66)-vec2(.096,.042);
          float head=length(max(pad,0.))-.052;
          float back=max(dx-.235+.28*max(0.,h-.54),h-.695);
          float posts=max(abs(dx-.067)-.01,h-.748);
          float seatMask=1.-smoothstep(-.012,.014,min(head,min(back,posts)));
          float cab=1.-smoothstep(.22,.68,abs(rayIn.y));
          float inside=smoothstep(.55,.74,h)*(1.-seatMask)*cab;
          float shelf=1.-smoothstep(.04,.23,paneUV.y);
          vec3 interior=vec3(.008,.012,.016)+vec3(.042,.056,.061)*inside;
          interior*=1.-.68*shelf;
          vec3 tinted=outgoingLight*(.51+.32*edge)+interior;
          tinted*=mix(vec3(1.),${tablet ? "vec3(.46,.63,.72)" : "vec3(.5,.54,.55)"},skyBand);
          outgoingLight=mix(vec3(.009,.012,.015)+outgoingLight*.26,tinted,frame);
        }
      }
      if(kind>4.5&&kind<7.5){
        int side=(panel.z>0.?2:0)+(panel.x>0.?1:0);
        outgoingLight+=diffuseColor.rgb*lampVoltage[side]*(kind<5.5?5.:kind<6.5?dynamic.w:1.02);
      }
      outgoingLight*=.22+.78*dynamic.z;
      #include <opaque_fragment>
    `,
        );
  };
  return mat;
}

// Share the vertex buffers of a parked body, but not its draw range.
function shareGeometry(source, start, count) {
  const geo = new T.BufferGeometry();
  for (const [name, attribute] of Object.entries(source.attributes))
    geo.setAttribute(name, attribute);
  geo.setIndex(source.index);
  geo.boundingBox = source.boundingBox;
  geo.boundingSphere = source.boundingSphere;
  geo.userData = source.userData;
  geo.setDrawRange(start, count);
  return geo;
}

// Livery on plain panels: a lit roof sign and a haulier's side lettering.
function livery(name, atlas) {
  const cell = (geo, index) => {
    const { uv } = geo.attributes;
    for (let i = 0; i < uv.count; i++)
      uv.setXY(
        i,
        ((index % 4) + uv.getX(i)) / 4,
        1 - (Math.floor(index / 4) + 1 - uv.getY(i)) / 9,
      );
    return geo;
  };
  const group = new T.Group();
  if (name === "City Cab") {
    const sign = new T.Mesh(
      cell(new T.BoxGeometry(0.62, 0.17, 0.2), 1),
      new T.MeshStandardMaterial({
        map: atlas,
        emissiveMap: atlas,
        emissive: 0xffffff,
        emissiveIntensity: 0.55,
        roughness: 0.4,
      }),
    );
    sign.position.set(0, 1.44, 0.12);
    group.add(sign);
  } else if (name === "City 32") {
    const sign = new T.Mesh(
      cell(new T.PlaneGeometry(0.908, 0.211), 2),
      new T.MeshBasicMaterial({ map: atlas }),
    );
    sign.rotation.y = Math.PI;
    sign.position.set(0, 2.593, -5.495);
    group.add(sign);
  } else if (name === "Freight") {
    const material = new T.MeshStandardMaterial({
      map: atlas,
      roughness: 0.42,
    });
    for (const side of [-1, 1]) {
      const panel = new T.Mesh(
        cell(new T.PlaneGeometry(2.9, 0.62), 4),
        material,
      );
      panel.rotation.y = (side * Math.PI) / 2;
      panel.position.set(side * 1.222, 2.05, 1.05);
      group.add(panel);
    }
  } else return null;
  return group;
}

export function motorPool(scene, race, assets, probe, bodies = new Map()) {
  const atlas = decals();
  const fleet = race.traffic.map((c, index) => {
    const body = bodies.get(c.name);
    const geo = body
      ? shareGeometry(body.geo, 0, body.geo.userData.near)
      : civilianBody(c.spec);
    const state = new T.Vector4();
    const lenses = trafficLenses(geo, c.spec, body && garage[c.name][0]);
    const power = new T.Vector4();
    const material = body
      ? lacquer(body, probe, state, false, { lenses, power })
      : enamel(atlas, probe, state, c.spec, power);
    const paints = { paint: material };
    const car = new T.Mesh(geo, material);
    let panes = null,
      extra = null;
    if (body) {
      const { near, glass } = body.geo.userData;
      if (glass) {
        paints.glass = glazing(probe, state);
        panes = new T.Mesh(shareGeometry(body.geo, near, glass), paints.glass);
        car.add(panes);
      }
      extra = livery(c.name, atlas);
      if (extra) {
        // The lettering is a canvas; its first upload costs several frames.
        for (const part of extra.children) part.userData.launchDraw = true;
        car.add(extra);
      }
    }
    const { patches, spray } = tyreFootprint(geo);
    const finish = bodyFinish(paints, assets.wearplate, false, spray, lenses);
    // A modelled body brings its own charts and buffers. Hand them to the
    // driver on the grid, not when the car first appears in the race.
    if (!index || body) car.userData.launchDraw = true;
    if (panes) panes.userData.launchDraw = true;
    car.name = c.name;
    car.receiveShadow = true;
    const shadow = trafficShadow(c, patches);
    const root = new T.Group();
    root.add(car, shadow);
    scene.add(root);
    return {
      root,
      car,
      panes,
      extra,
      shadow,
      state,
      finish,
      c,
      lenses,
      power,
      rear: patches.at(-1),
    };
  });
  const { track, player } = race;
  function pose(root, c) {
    root.position.copy(track.point(c.s, c.x));
    root.quaternion
      .copy(track.at(c.s).q)
      .slerp(track.at(c.s + 1).q, c.s - Math.floor(c.s));
    root.rotateY(-c.yaw);
  }
  function hit(e) {
    const { c } = e;
    const { root, finish } = fleet[c.id - race.cars.length];
    fleet[c.id - race.cars.length].car.userData.damaged = true;
    pose(root, c);
    const point = e.impact
      ? root.worldToLocal(e.impact.clone())
      : new T.Vector3(
          e.part === "left"
            ? -c.halfWidth
            : e.part === "right"
              ? c.halfWidth
              : 0,
          0.72,
          e.part === "front"
            ? -c.halfLength
            : e.part === "rear"
              ? c.halfLength
              : 0,
        );
    finish.hit(point, e.kind, e.amount);
  }
  function draw(dt, look) {
    for (const {
      root,
      car,
      panes,
      extra,
      shadow,
      state,
      finish,
      c,
      power,
    } of fleet) {
      const delta = race.gap(player, c),
        range = Math.abs(delta);
      const behind = look ? delta : -delta;
      const opacity =
        c.alpha * Math.min(1, (215 - range) / 38, c.dead ? c.dead * 2 : 1);
      root.visible = opacity > 0;
      if (!root.visible) continue;
      pose(root, c);
      const fade =
        behind < 11 + c.halfLength
          ? cameraOcclusion(behind, player.x - c.x, c.halfWidth, c.halfLength)
          : 0;
      car.material.opacity = opacity * (1 - 0.855 * fade);
      if (extra) extra.visible = car.material.opacity > 0.67 && !c.dead;
      if (range < 14 && opacity < 0.999) screenDoor.value = 1;
      car.castShadow = range < 52 && opacity > 0.65;
      car.rotation.z = c.roll;
      shadow.material.opacity = opacity * 0.94;
      shadow.userData.conform(track, root);
      const geo = car.geometry;
      const far = range > (geo.drawRange.start ? 53 : 61);
      const { near, distant, glass = 0 } = geo.userData;
      geo.setDrawRange(far ? near + glass : 0, far ? distant : near);
      if (panes) {
        panes.visible = !far;
        panes.material.opacity = car.material.opacity;
      }
      state.set(
        c.spin / geo.userData.radius,
        c.spin * 0.041,
        c.dead ? 0 : 1,
        c.braking ? 6.4 : 1.49,
      );
      if (c.hp === c.maxHP && car.userData.damaged) finish.reset();
      car.userData.damaged = c.hp < c.maxHP;
      updateLampPower(power, finish.glow, c.dead ? 0 : opacity);
      const frame = track.at(c.s);
      finish.tick(
        { v: Math.abs(c.v), dead: c.dead },
        dt,
        frame.dirt && track.id !== 3,
        track.id === 2,
        frame,
        track.id,
      );
    }
  }
  return { draw, hit, fleet };
}
