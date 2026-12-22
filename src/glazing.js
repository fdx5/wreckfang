import * as T from "three";

// Radial and concentric cracks around an impact, in pane coordinates.
export const fracturePattern = `
 float shardHash(float x){return fract(sin(x*32.271)*1334.17);}
 float fracture(vec2 p){
 float r=length(p);
 float theta=atan(p.y,p.x+.000001)*1.90986;
 float ray=floor(theta+.5);
 float jitter=shardHash(ray);
 float kink=.082*sin(r*92.+jitter*6.)+.045*sin(r*231.+ray);
 float radial=abs(theta-ray+(jitter-.5)*.63+kink)*r;
 float ring=(r+.018*sin(theta*3.14)+.004*sin(17.*theta))*28.;
 float web=abs(fract(ring)-.5);
 float wire=1.-smoothstep(.00042,.0027,radial);
 float arc=(1.-smoothstep(.007,.067,web))*step(.38,shardHash(floor(ring)+ray));
 return max(wire,arc*.67)*(1.-smoothstep(.037,.105+.124*jitter,r));
 }
`;

// Each cockpit has its own belt, roof, seat position and instrument panel.
const cabins = [
  [1, 1.4, 0.82, 0.35, -0.73],
  [1.31, 1.97, 0.91, 0.16, -0.779],
  [0.83, 1.34, 0.665, 0.253, -0.742],
  null,
  null,
  [0.99, 1.537, 0.645, 0.657, -0.089],
  [1.614, 2.514, 0.955, -0.911, -1.94],
  [1.02, 1.56, 0.81, 0.498, -0.884],
];
export function cockpit(kit, { box, beam, add, finish, shell }) {
  if (!cabins[kit]) return;
  const [base, roof, half, seat, dash] = cabins[kit],
    h = roof - base;
  const trim = 0x090c11;
  box(
    trim,
    0,
    base + 0.014,
    (seat + dash) * 0.5,
    half * 1.87,
    0.072,
    seat - dash + 0.46,
    0.035,
  );
  box(0x16191c, 0, base + 0.048, dash, half * 1.84, 0.11, 0.279, 0.035);
  for (const s of [-1, 1]) {
    const x = s * half * 0.475;
    box(
      0x191e25,
      x,
      base + h * 0.146,
      seat,
      half * 0.609,
      h * 0.867,
      0.149,
      0.061,
      "trim",
      -0.112,
    );
    box(
      0x262831,
      x,
      base + h * 0.663,
      seat + 0.037,
      half * 0.396,
      h * 0.318,
      0.139,
      0.051,
    );
    for (const k of [-1, 1])
      beam(
        [x + k * 0.105, base, seat - 0.104],
        [x + k * 0.056, base + h * 0.534, seat - 0.056],
        0.013,
        0xad4a16,
      );
    if (kit !== 2)
      beam(
        [s * half * 0.914, base, seat + 0.237],
        [s * half * 0.889, roof - 0.04, seat + 0.237],
        0.031,
        trim,
      );
  }
  if (kit === 0 || kit === 7)
    for (const side of [-1, 1]) {
      beam(
        [side * 0.64, base + 0.015, seat + 0.48],
        [-side * 0.57, roof - 0.071, seat + 0.256],
        0.024,
        0x8c6547,
      );
    }
  add(
    new T.TorusGeometry(0.142, 0.019, 7, 24),
    trim,
    -half * 0.47,
    base + 0.06,
    dash + 0.21,
    -0.393,
  );
  box(0x161a1e, 0, roof - 0.127, dash + 0.37, 0.248, 0.067, 0.046, 0.012);
  finish(shell);
}

// Tint, edge reflection, laminated glass damage, and rear demister lines are
// evaluated in model space, so they stay attached to moving / deformed glass.
export function coatGlass(material, kit, wear) {
  const [belt, top] = cabins[kit] || [0.71, 1.47];
  material.transparent = true;
  material.forceSinglePass = true;
  material.depthWrite = false;
  material.metalness = 0.32;
  material.roughness = 0.091;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.wearGlass = wear;
    shader.uniforms.glassLimits = {
      value: material.userData.paneLimits ?? new T.Vector2(belt, top),
    };
    shader.vertexShader =
      "varying vec3 pane,glassCurve;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\npane=skin;glassCurve=mat3(modelMatrix)*vec3(.21*pane.x,.13*(pane.y-1.),0.);",
      );
    shader.fragmentShader =
      `varying vec3 pane,glassCurve;
 uniform vec2 glassLimits;
 uniform float wearGlass;
${fracturePattern} ` +
      shader.fragmentShader
        .replace(
          "#include <normal_fragment_maps>",
          `
 #include <normal_fragment_maps>
 // Gentle cylindrical curvature across the rear laminate. Keep it attached
 // to the vehicle even while the chase camera swings around a bend.
 // Use the factory chart across the door pivots as well as the rear
 // screen. Dents must not shift a heater wire or move the ceramic edge.
 float aft=smoothstep(.36,.91,abs(pane.z))*(1.-smoothstep(.59,.96,abs(pane.x)));
 normal=normalize(normal+mat3(viewMatrix)*glassCurve*aft);
 #ifdef MOVING_DROPS
 float filmLight=0.;
 #endif
 // Rivulets bend reflections through the glass. The local chart moves with
 // the cabin and the longer axis of the droplets follows airflow at speed.
 if(rain>.01){
   vec2 uvRain=vec2(pane.x+pane.z*.67,pane.y-.36*pane.z);
   vec2 beads=uvRain*vec2(41.,29.);
   vec2 cell=floor(beads);
   vec3 key=fract(vec3(cell.xyx)*vec3(.1031,.103,.0973));
   key+=dot(key,key.yzx+33.33);
   vec3 hash=fract((key.xxy+key.yzz)*key.zyx);
   vec2 offset=fract(beads)-.25-.5*hash.xy;
   offset.y*=1.-.49*airflow;
   float size=.083+.19*hash.z;
   float detail=1.-smoothstep(.26,.99,length(fwidth(beads)));
   float bead=(1.-smoothstep(size*.71,size,length(offset)))*detail;
   normal=normalize(normal+vec3(offset*bead*2.41,0.));
   #ifdef MOVING_DROPS
    vec3 run=rivulet(pane);
    normal=normalize(normal+vec3(run.xy*.75,0.));
    filmLight=run.z;
   #endif
 }`,
        )
        .replace(
          "#include <opaque_fragment>",
          `
 float height=clamp((pane.y-glassLimits.x)/(glassLimits.y-glassLimits.x),0.,1.);
 float side=smoothstep(.555,.786,abs(pane.x));
 float rear=smoothstep(.46,.95,pane.z);
 float edge=1.-smoothstep(.013,.063,min(height,1.-height));
 float band=smoothstep(.792,.892,height);
 float fresnel=pow(1.-clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.),3.);
 vec3 tint=mix(vec3(.009,.016,.024),vec3(.047,.092,.126),height);
 // Laminated edges have a denser ceramic border and a stippled transition.
 vec2 dots=vec2(pane.x*96.+pane.z*51.,pane.y*107.);
 float frit=(1.-smoothstep(.21,.38,length(fract(dots)-.5)))*(1.-smoothstep(.3,.95,length(fwidth(dots))));
 float seal=clamp(edge+frit*(1.-smoothstep(.035,.118,min(height,1.-height))),0.,1.);
 outgoingLight=outgoingLight*.46+tint*(.27+.41*side);
 outgoingLight=mix(outgoingLight,vec3(.008,.011,.016),seal*.83);
 outgoingLight*=1.-.51*band-.18*edge;
 float wire=pane.y*19.+.34*pane.x*pane.x;
 float thread=abs(fract(wire)-.5);
 float filterWidth=max(.01,fwidth(wire)*.5);
 float lines=(1.-smoothstep(.0,.035+filterWidth,thread))*rear*(1.-side)*(.038/(.038+filterWidth));
 #ifdef MOVING_DROPS
 outgoingLight+=vec3(.51,.66,.77)*filmLight*(1.-seal);
 #endif
 outgoingLight+=vec3(.148,.081,.032)*lines;
 diffuseColor.a*=clamp(.62+.13*side+.155*rear+.33*band+.39*seal+.65*fresnel,.62,1.);
 #include <opaque_fragment>
 `,
        );
  };
}

// Sixteen curved strips give a windscreen a continuous moving highlight.
export function glazingPatch(pts) {
  const [a, b, c, d] = pts.map((p) => new T.Vector3(...p));
  const lateral = Math.abs(a.x + b.x + c.x + d.x) > 1.6;
  const across = lateral ? Math.sign(a.x) : 0,
    fore = lateral ? 0 : Math.sign(a.z);
  const pos = [],
    ids = [];
  for (let j = 0; j <= 6; j++)
    for (let i = 0; i <= 16; i++) {
      const u = i / 16,
        v = j / 6;
      const p = a.clone().lerp(b, u).lerp(d.clone().lerp(c, u), v);
      const bulge =
        Math.sin(u * Math.PI) *
        Math.sin(v * Math.PI) *
        (lateral ? 0.029 : 0.064);
      p.x += across * bulge;
      p.z += fore * bulge;
      pos.push(...p.toArray());
      const k = j * 17 + i;
      if (i && j) ids.push(k - 18, k - 17, k, k - 18, k, k - 1);
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setIndex(ids);
  g.computeVertexNormals();
  return g;
}
