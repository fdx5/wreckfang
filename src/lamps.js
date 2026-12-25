import * as T from "three";
import { builds } from "./race.js";

// One depth-tested halo batch per car. Orient each quad in view space, but
// retain the physical lamp's axis and cut the glare at grazing angles.
export function lamps(root, kit, player) {
  const { mats, shell } = root.userData;
  // The GT wears white LED strips; the older cars keep filament bulbs.
  const warm = [1, 4, 5, 7].includes(kit);
  const beam = warm ? 0xffdb9e : 0xc5eaff;
  const { front, rear } = builds[kit];
  const lampHits = { value: new Float32Array(4) },
    braking = { value: 0 },
    on = { value: 1 };
  const geometry = new T.BufferGeometry();
  const anchors = [],
    corners = [],
    index = [];
  for (const side of [-1, 1]) {
    const [x, y] = front;
    for (const [a, b, z] of [
      [x, y, kit === 2 ? -2.15 : -2.32],
      [...rear, kit === 2 ? 2.42 : 2.34],
    ]) {
      const start = anchors.length / 3;
      for (const [u, v] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ]) {
        anchors.push(a * side, b, z);
        corners.push(u, v);
      }
      index.push(start, start + 1, start + 2, start, start + 2, start + 3);
    }
  }
  geometry.setAttribute("position", new T.Float32BufferAttribute(anchors, 3));
  // dress() moves these vertices onto the fitted lenses in place.
  root.userData.lensAnchors = geometry.attributes.position;
  root.userData.warmBeam = warm;
  geometry.setAttribute("corner", new T.Float32BufferAttribute(corners, 2));
  geometry.setIndex(index);
  const flare = new T.Mesh(
    geometry,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: { braking, on, lampHits, beam: { value: new T.Color(beam) } },
      vertexShader: `
 attribute vec2 corner;uniform float lampHits[4];
 uniform float braking;
 varying float back,angle;
 varying vec2 coords;
 void main(){
   back=step(0.,position.z);coords=corner;
   vec4 center=modelViewMatrix*vec4(position,1.);
   vec3 direction=normalize(modelViewMatrix[2].xyz)*sign(position.z);
   angle=smoothstep(.09,.87,dot(direction,normalize(-center.xyz)));
   angle*=1.-smoothstep(9.,29.,lampHits[(position.z>0.?2:0)+(position.x>0.?1:0)]);
   center.xy+=corner*vec2(1.21,.72)*mix(1.,.48+.39*braking,back);
   gl_Position=projectionMatrix*center;
   // Lift only the depth over the lens. Moving the quad itself made the
   // glare slide off the lamp when seen from the side.
   center.z+=.15;
   vec4 lifted=projectionMatrix*center;
   gl_Position.z=lifted.z/lifted.w*gl_Position.w;
 }`,
      fragmentShader: `
 uniform float braking,on;
 uniform vec3 beam;
 varying float back,angle;
 varying vec2 coords;
 void main(){
  float d=length(coords*vec2(1.62,1.));
  // A tight core and a faint veil. A wide halo reads as paint, not glare.
  float lens=mix(.95*exp(-19.*d)+.022*exp(-5.5*d),1.15*exp(-13.*d)+.128*exp(-4.6*d),back);
  // Integrate the horizontal streak over the pixel footprint at distance.
  float band=max(.012,fwidth(coords.y)*.53);
  float streak=exp(-abs(coords.y)/band)*(.012/band)*pow(max(0.,1.-abs(coords.x)),3.);
  vec3 color=mix(beam*1.85,vec3(1.,.027,.003)*(.43+braking*2.8),back);
  gl_FragColor=vec4(color,angle*on*(.68*lens+.19*streak));
  #include <colorspace_fragment>
 }`,
    }),
  );
  flare.renderOrder = 3;
  shell.add(flare);
  // Red running lights and separate high-intensity stop emitters. Headlights
  // keep the same output when the driver brakes.
  mats.light.onBeforeCompile = (shader) => {
    shader.uniforms.braking = braking;
    shader.vertexShader =
      "varying float incidence;\n" +
      shader.vertexShader.replace(
        "#include <project_vertex>",
        `
      #include <project_vertex>
      incidence=abs(dot(normalize(normalMatrix*normal), normalize(-mvPosition.xyz)));
    `,
      );
    shader.fragmentShader =
      "varying float incidence; uniform float braking;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `
    #include <color_fragment>
    if(vColor.b>3.*vColor.g && vColor.r>4.*vColor.b){
       // Moulded round tail lens. Its bulb and bowl are stored per vertex.
       float bead=sin(panel.x*330.)*sin(panel.y*330.)*(1.-smoothstep(.3,1.4,fwidth(panel.x)*330.));
       diffuseColor.rgb=vColor.rgb*(1.9+braking*8.)*(1.+.3*bead)*(.5+.6*smoothstep(.1,.9,incidence));
       diffuseColor.gb+=vColor.r*vColor.r*vec2(.05,.012)*(1.+3.*braking);
    }else if(vColor.g<.09 && vColor.r>.2){
       bool stopOnly=vColor.r<.36;
       // Prismatic reflector flutes resolve into a continuous strip in the distance.
       float cell=panel.x*52.+panel.y*21.;
       float detail=1.-smoothstep(.24,.73,fwidth(cell));
       float lens=sin(cell*6.28318);
       float driver=(stopOnly?.082+braking*18.:1.76+braking*5.2);
       // Lens ribs over individual light pipes on the rear cluster.
       float strip=abs(panel.x)*23.+.07;
       float pipeAA=clamp(fwidth(strip),.002,.65);
       float pipe=1.-smoothstep(.22-pipeAA*.3,.43+pipeAA*.3,abs(fract(strip)-.5));
       float module=mix(.72,pipe,1.-smoothstep(.31,.64,pipeAA));
       float ruby=1.-smoothstep(.034,.083,abs(panel.y-.69));
       float axis=smoothstep(.21,.96,incidence);
       // Keep the dark partitions visible through the tinted housing.
       // Resolve the narrow core into the same average at a distance.
       float core=smoothstep(.7,1.,module)*axis;
       diffuseColor.rgb*=driver*(.28+1.09*module+.27*detail*lens)*(.58+.52*axis);
       diffuseColor.gb+=diffuseColor.r*vec2(.022,.003)*module*(.56+.44*ruby);
       diffuseColor.gb+=vec2(.046,.01)*core*(.28+braking);
       diffuseColor.gb+=vec2(.11,.019)*braking+vColor.r*vec2(.042,.012)*detail*smoothstep(.43,1.,lens);
    }else {
       float prism=panel.y*91.;
       float aperture=smoothstep(.2,.93,incidence);
       float optic=panel.x*62.+panel.y*12.;
       float facets=sin(optic*6.28318)*(1.-smoothstep(.26,.61,fwidth(optic)));
       diffuseColor.rgb*=(.38+.72*aperture+.19*facets)*vec3(.95,.98,1.06);
       diffuseColor.rgb*=2.21+.64*sin(prism*6.28318)*(1.-smoothstep(.28,.55,fwidth(prism)));
    }
    `,
      );
  };
  const heads = [];
  let spill;
  if (player) {
    for (const s of [-1, 1]) {
      const lamp = new T.SpotLight(beam, 186, 32, 0.325, 0.78, 2);
      lamp.position.set(s * front[0], front[1], -2.41);
      lamp.target.position.set(s * 1.38, -0.5, -13.7);
      root.add(lamp, lamp.target);
      heads.push(lamp);
    }
    spill = new T.PointLight(0xff1b07, 1.26, 3.9);
    spill.position.set(0, 0.64, 2.68);
    root.add(spill);
  }
  root.userData.setLamps = (c, fade) => {
    braking.value = c.braking ? 1 : 0;
    on.value = c.dead ? 0 : 1 - fade;
    flare.visible = on.value > 0.05;
    mats.light.color.setScalar(c.dead ? 0.015 : 1);
    const hits = root.userData.finish.glow;
    lampHits.value = hits;
    for (let i = 0; i < heads.length; i++) {
      const side = i ? 1 : -1;
      // Adaptive projector follows the steering rack at low speed and
      // straightens as the rear steps out. Damage dims each side independently.
      const bend = T.MathUtils.clamp(c.steer * 1.75 - c.tail * 4, -1.8, 1.8);
      heads[i].target.position.x = side * 1.38 + bend;
      heads[i].intensity = c.dead
        ? 0
        : (210 + Math.max(0, side * bend) * 32) *
          (1 - T.MathUtils.smoothstep(hits[i], 9, 29));
    }
    if (spill)
      spill.intensity = c.dead
        ? 0
        : (c.braking ? 6.8 : 0.41) *
          (1 - 0.4 * (Number(hits[2] > 29) + Number(hits[3] > 29)));
  };
}

export function optics(kit, { box, cyl, add, finish, shell }) {
  const {
    front: [x, y],
    rear: [rx, ry],
  } = builds[kit];
  const ring = (x, y, z, r, col, m = "trim") =>
    add(new T.TorusGeometry(r, 0.009, 6, 24), col, x, y, z, 0, 0, 0, m);
  const projector = (x, y, z, r) => {
    ring(x, y, z, r, 0xb7bfc4);
    ring(x, y, z - 0.004, r * 0.75, 0x343342);
    cyl(0xfff5e8, x, y, z - 0.005, r * 0.41, 0.019, "z", "light");
    for (let j = -2; j <= 2; j++)
      box(
        0x938b71,
        x + j * r * 0.316,
        y,
        z - 0.007,
        0.003,
        r * (1.52 - j * j * 0.15),
        0.004,
      );
  };
  for (const s of [-1, 1]) {
    if (kit === 0)
      for (const k of [0.58, 0.778]) projector(s * k, y, -2.298, 0.082);
    else if (kit === 1) {
      for (const k of [0.746, 0.895]) projector(s * k, y, -2.311, 0.073);
      for (let j = 0; j < 3; j++)
        box(
          0x940307,
          s * rx,
          0.93 + j * 0.124,
          2.341,
          0.126,
          0.032,
          0.01,
          0,
          "light",
        );
    } else if (kit === 2) {
      for (const k of [0.551, 0.851]) {
        const h = 0.727 + 0.088 * (k - 0.551);
        ring(s * k, h, 2.39, 0.064, 0xada29b);
        cyl(0x940307, s * k, h, 2.396, 0.054, 0.012, "z", "light");
        for (let j = 0; j < 9; j++)
          box(0x5e0d12, s * k, h + (j - 4) * 0.012, 2.404, 0.093, 0.003, 0.003);
      }
    } else {
      projector(s * x, y, -2.321, kit === 3 ? 0.086 : 0.129);
      ring(s * rx, ry, 2.295, kit === 6 ? 0.119 : 0.085, 0x857a6d);
      cyl(
        0x940307,
        s * rx,
        ry,
        2.3,
        kit === 6 ? 0.083 : 0.052,
        0.012,
        "z",
        "light",
      );
    }
  }
  const [h, z, w] = [
    [0.95, 2.25, 0.54],
    [1.271, 2.33, 0.56],
    [0.846, 2.369, 0.73],
    [0.596, 2.297, 0.29],
    [0.765, 2.275, 0.28],
    [0.762, 2.265, 0.3],
    [1.16, 2.39, 0.72],
    [0.996, 2.235, 0.48],
  ][kit];
  box(0x241015, 0, h, z, w + 0.025, 0.049, 0.038, 0.012);
  for (let j = -6; j <= 6; j++)
    box(0x940307, (j * w) / 13, h, z + 0.021, w / 15, 0.027, 0.01, 0, "light");
  finish(shell);
}
