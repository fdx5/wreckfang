import { tablet } from "./device.js";
import * as T from "three";
import { Reflector } from "three/addons/objects/Reflector.js";
import { texture } from "./car.js";
import { assets } from "./land.js";

// The pit is lit as a cold service bay with warm light spilling through the shutters.
export function pit(scene, sun) {
  const room = new T.Group();
  room.rotation.y = -0.65;
  scene.add(room);
  scene.background = new T.Color(0x080d11);
  scene.fog = new T.FogExp2(0x0c1821, 0.045);
  sun.position.set(4, 9, -5);
  sun.intensity = 1.38;
  sun.color.set(0xd7efff);
  scene.environmentIntensity = 1.07;
  const fixtures = [[], []];
  const strip = (x, y, z, w, h, d, color, lit = false) => {
    const bar = new T.Object3D();
    bar.position.set(x, y, z);
    bar.scale.set(w, h, d);
    const tint = new T.Color(color);
    if (lit && y > 4.3) tint.multiplyScalar(11);
    fixtures[+lit].push([bar, tint]);
    return bar;
  };
  const tyreProfile = [
    [0.285, -0.141],
    [0.425, -0.141],
    [0.466, -0.127],
    [0.481, -0.09],
    ...[-0.065, 0, 0.065].flatMap((y) => [
      [0.482, y - 0.008],
      [0.465, y],
      [0.482, y + 0.008],
    ]),
    [0.48, 0.092],
    [0.462, 0.131],
    [0.411, 0.143],
    [0.285, 0.14],
    [0.285, -0.141],
  ];
  const tyres = new T.InstancedMesh(
    new T.LatheGeometry(
      tyreProfile.map((p) => new T.Vector2(...p)),
      36,
    ),
    new T.MeshStandardMaterial({ color: 0x17181b, roughness: 0.71 }),
    12,
  );
  room.add(tyres);
  for (const j of [-1, 0, 1]) {
    const x = j * 8;
    const door = texture(1024, 640, (c, w, h) => {
      c.fillStyle = "#212932";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#c23a0c";
      c.fillRect(0, 312, w, 164);
      c.fillStyle = "#e15913";
      c.fillRect(0, 292, w, 8);
      c.fillStyle = "#928e7f";
      c.font = "italic 480px Anton";
      c.fillText(27 + j, 142, 501);
      c.fillStyle = "#11181c";
      c.font = 'bold 56px "Barlow Condensed"';
      c.fillText("PIT", 64, 395);
      c.font = "italic 115px Anton";
      c.fillText("»»»", 632, 434);
      for (let y = 0; y < h; y += 16) {
        c.fillStyle = "#0007";
        c.fillRect(0, y, w, 4);
        c.fillStyle = "#fffcdb26";
        c.fillRect(0, y + 4, w, 2);
      }
      for (let i = 0; i < 38000; i++) {
        c.fillStyle = "#060d1280";
        c.fillRect(
          Math.random() * w,
          Math.random() * h,
          Math.random() * 5,
          Math.random() * 2,
        );
      }
    });
    const wall = new T.Mesh(
      new T.PlaneGeometry(8, 5),
      new T.MeshStandardMaterial({
        map: door,
        roughness: 0.58,
        metalness: 0.24,
      }),
    );
    wall.position.set(x, 2.51, 5.8);
    wall.rotation.y = Math.PI;
    room.add(wall);
    strip(x, 5.1, 5.65, 8, 0.65, 0.4, 0x12191e);
    for (const s of [-1, 1]) {
      strip(x + s * 3.83, 2.65, 5.47, 0.38, 5.3, 0.64, 0x161c26);
      strip(x + s * 3.83, 1.03, 5.43, 0.4, 1.93, 0.72, 0xbd330b);
      strip(x + s * 3.83, 3.46, 5.12, 0.09, 2.41, 0.05, 0xff561b, true);
      strip(x + s * 2.52, 2.42, 5.72, 0.038, 4.91, 0.06, 0x16181c);
      for (let y = 0.22; y < 5; y += 0.42) {
        strip(x + s * 2.52, y, 5.672, 0.14, 0.064, 0.058, 0x66686a);
        strip(x + s * 3.82, y, 5.052, 0.136, 0.051, 0.05, 0x26292e);
      }
      for (const dz of [-0.29, 0.29])
        strip(x - 2.8 + s * 0.58, 0.08, 4.6 + dz, 0.113, 0.16, 0.15, 0x0c1014);
      for (let k = 0; k < 3; k++)
        strip(
          x + s * (2.81 + 0.09 * k),
          5.08,
          -1.6,
          0.062,
          0.062,
          14.1,
          k === 0 ? 0xa42c0e : 0x716958,
        );
      strip(x + s * 1.94, 0.012, 0, 0.066, 0.007, 9.25, 0xe17b23);
      for (let i = 0; i < 16; i++)
        strip(
          x + s * 2.32,
          0.014,
          -4 + i * 0.56,
          0.56,
          0.009,
          0.124,
          0xa45a20,
        ).rotation.y = -s * 0.56;
    }
    for (let i = 0; i < 3; i++) {
      strip(x, 4.55, 4.56 - i * 3, 7.4, 0.25, 0.55, 0x151f28);
      for (const z of [-1, 1])
        strip(
          x,
          4.42,
          4.56 - i * 3 + z * 0.19,
          6.9,
          0.08,
          0.084,
          0xd9f6ff,
          true,
        );
    }
    strip(x, 0.09, 5.7, 7.5, 0.17, 0.07, 0xff8f27, true);
    for (const y of [0.123, 0.19])
      strip(x - 2.8, y, 4.6, 1.45, 0.05, 0.76, 0x181b21);
    // Stack of spare rubber and a rolling tool chest.
    for (let i = 0; i < 4; i++) {
      tyres.setMatrixAt(
        4 * (j + 1) + i,
        new T.Matrix4().makeTranslation(x + 3, 0.144 + i * 0.288, 4.31),
      );
      strip(x - 2.8, 0.33 + i * 0.23, 4.6, 1.52, 0.21, 0.81, 0x951d0c);
      strip(x - 2.8, 0.386 + i * 0.23, 4.18, 1.3, 0.018, 0.026, 0x949384);
      strip(x - 3.27, 0.31 + i * 0.23, 4.18, 0.23, 0.046, 0.024, 0xb8b2a5);
    }
    strip(x - 2.8, 1.18, 4.6, 1.62, 0.13, 0.84, 0x181c20);
  }
  // Service wall opposite the shutters. Keep it visible from a full orbit.
  strip(0, 3, -9.3, 24, 6, 0.25, 0x131b24);
  strip(0, 5.8, -1.62, 24, 0.22, 15.5, 0x13181e);
  for (const side of [-1, 1]) {
    strip(side * 12, 3, -1.5, 0.33, 6, 16, 0x171c26);
    for (let i = 0; i < 9; i++) {
      strip(side * 11.77, 3.3, 4.7 - i * 1.52, 0.19, 2.1, 1.22, 0x37414e);
      for (let j = 0; j < 8; j++)
        strip(
          side * 11.657,
          2.41 + j * 0.257,
          4.7 - i * 1.52,
          0.12,
          0.092,
          1.22,
          0x151b22,
        ).rotation.z = side * 0.49;
      if (i % 3 === 1)
        strip(
          side * 11.57,
          3.32,
          4.07 - i * 1.52,
          0.06,
          2.77,
          0.064,
          0xc3e9ff,
          true,
        );
      strip(
        side * 11.65,
        1.81,
        4.7 - i * 1.52,
        0.09,
        0.032,
        1.53,
        0xeda248,
        true,
      );
    }
  }
  for (let i = -3; i <= 3; i++) {
    const x = i * 3.42;
    strip(x, 3.69, -9.1, 3.19, 1.91, 0.13, 0x415263, true);
    strip(x, 3.69, -8.99, 3.22, 0.09, 0.11, 0x13151b);
    strip(x, 3.69, -8.9, 0.061, 1.91, 0.17, 0x13151b);
    strip(x, 5, -8.84, 3.35, 0.61, 0.18, 0x091220);
    strip(x, 2.39, -8.92, 3.31, 0.23, 0.46, 0x1b1d21);
    strip(x, 2.24, -8.73, 3.16, 0.049, 0.09, 0xff8042, true);
    strip(x, 0.57, -8.32, 3.33, 1.18, 1.05, 0x191c23);
    strip(x, 1.19, -8.31, 3.35, 0.11, 1.15, 0x4d555a);
    for (let j = 0; j < 8; j++)
      strip(x, 0.24 + j * 0.12, -7.78, 2.89, 0.03, 0.08, 0x524d4a);
    strip(x, 4.54, -5.21, 3.17, 0.14, 0.35, 0x16191a);
    for (const delta of [-0.1, 0.1])
      strip(x, 4.45, -5.21 + delta, 3, 0.075, 0.08, 0xb6e2ff, true);
  }
  // Two batches for the entire bay, including its reflection and cube capture.
  for (const [lit, bars] of fixtures.entries()) {
    const mat = lit
      ? new T.MeshBasicMaterial()
      : new T.MeshStandardMaterial({ roughness: 0.48, metalness: 0.46 });
    const batch = new T.InstancedMesh(new T.BoxGeometry(), mat, bars.length);
    bars.forEach(([bar, tint], i) => {
      bar.updateMatrix();
      batch.setMatrixAt(i, bar.matrix);
      batch.setColorAt(i, tint);
    });
    room.add(batch);
  }
  const fill = new T.DirectionalLight(0xff5618, 3.95);
  fill.position.set(-5, 1.8, 1);
  scene.add(fill);
  const rim = new T.DirectionalLight(0x83c5ff, 2.6);
  rim.position.set(1, 2, 4);
  scene.add(rim);
  const flare = new T.PointLight(0xff4714, 26, 7);
  flare.position.set(0, 1, 3.7);
  room.add(flare);
  return reflectiveFloor(scene, 0);
}

export function reflectiveFloor(scene, bay) {
  const shader = Reflector.ReflectorShader;
  const floor = new Reflector(new T.PlaneGeometry(60, 60), {
    textureWidth: tablet ? 320 : 640,
    textureHeight: tablet ? 192 : 384,
    multisample: 0,
    shader: {
      ...shader,
      uniforms: {
        ...shader.uniforms,
        tar: { value: null },
        bay: { value: bay },
      },
      vertexShader:
        "varying vec2 floorUV;\n" +
        shader.vertexShader.replace(
          "vUv =",
          "floorUV = position.xy*.145;vUv =",
        ),
      fragmentShader: `varying vec2 floorUV;
 uniform sampler2D tar;
 uniform float bay;
 uniform sampler2D tDiffuse;
 varying vec4 vUv;
 void main(){
 float grit=texture2D(tar,floorUV).r;
 vec2 p=vUv.xy/vUv.w+vec2(grit*.012,grit*.08);
 vec3 gloss=texture2D(tDiffuse,p).rgb*.5;
 for(int i=1;i<5;i++){
 vec2 d=vec2(.0004,.003)*float(i);
 gloss+=(texture2D(tDiffuse,p+d).rgb+texture2D(tDiffuse,p-d).rgb)*.0625;
 }
 gl_FragColor=vec4(gloss*clamp(.09+grit*.9,.09,.36)+grit*vec3(.25,.31,.4),1.);
 if (bay > .5) {
   float wet=smoothstep(.06,.36,texture2D(tar,floorUV*.36).r);
   vec3 asphalt=vec3(.36,.239,.185);
   vec2 q=vUv.xy/vUv.w+vec2(grit-.16)*vec2(.017,.085);
   vec3 shine=mix(gloss,texture2D(tDiffuse,q).rgb,.32);
   if(bay>1.5){
     // The binder darkens where water fills recesses between the stones.
     float chips=texture2D(tar,floorUV.yx*3.1).r;
     float film=smoothstep(.04,.63,wet+.21-.94*grit-.42*chips);
     float grazing=1.-smoothstep(2.,10.,vUv.w);
     float glint=smoothstep(.28,.61,chips)*smoothstep(.17,.4,grit);
     asphalt=vec3(.104,.132,.165)*(.025+.74*grit+.62*chips)*(1.-.61*film);
     gl_FragColor.rgb=asphalt+shine*(.14+.42*film+.39*glint)*(1.-.51*grazing);
   }else gl_FragColor.rgb=asphalt*(grit+.07)+shine*.19*(.47+wet);
 }
 #include <colorspace_fragment>
 }`,
    },
  });
  floor.material.uniforms.tar.value = assets.tar;
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);
  return floor;
}
