import * as T from "three";
import { textures } from "./scenery.js";

const rectangle = [
  [-1, -1],
  [1, -1],
  [1, 1],
  [-1, 1],
];
const column = [
  [-0.88, -1],
  [0.88, -1],
  [1, -0.88],
  [1, 0.88],
  [0.88, 1],
  [-0.88, 1],
  [-1, 0.88],
  [-1, -0.88],
];
const girder = [
  [-1, -1],
  [1, -1],
  [1, -0.78],
  [0.13, -0.78],
  [0.13, 0.78],
  [1, 0.78],
  [1, 1],
  [-1, 1],
  [-1, 0.78],
  [-0.13, 0.78],
  [-0.13, -0.78],
  [-1, -0.78],
];
const up = new T.Vector3(0, 1, 0);
const right = new T.Vector3(1, 0, 0);

// A fixed span is one indexed mesh. UVs follow the steel in metres, including
// bends in the cable and the narrow returns inside each girder flange.
export function steelwork() {
  const pos = [],
    normals = [],
    uv = [],
    color = [],
    profile = [],
    indices = [];
  const tint = new T.Color();
  function vertex(p, normal, u, v, edge, shade = 1) {
    pos.push(p.x, p.y, p.z);
    normals.push(normal.x, normal.y, normal.z);
    uv.push(u / 3.4, v / 3.4);
    color.push(tint.r * shade, tint.g * shade, tint.b * shade);
    profile.push(edge);
  }
  function bar(
    a,
    b,
    width,
    height,
    paint,
    kind = "bar",
    reference = up,
    centre,
  ) {
    tint.set(paint);
    const z = b.clone().sub(a),
      length = z.length();
    if (length < 0.001) return;
    z.normalize();
    const x = new T.Vector3()
      .crossVectors(Math.abs(z.dot(reference)) > 0.998 ? right : reference, z)
      .normalize();
    const y = new T.Vector3().crossVectors(z, x);
    const shape =
      kind === "girder" ? girder : kind === "column" ? column : rectangle;
    const ring = shape.map(([u, v]) =>
      x
        .clone()
        .multiplyScalar(u * width * 0.5)
        .addScaledVector(y, v * height * 0.5),
    );
    const offset = a.y * 0.18 + a.x * 0.076 + a.z * 0.094;
    for (let j = 0; j < ring.length; j++) {
      const l = ring[j],
        r = ring[(j + 1) % ring.length];
      const edge = r.clone().sub(l),
        span = edge.length();
      const n = edge.cross(z).normalize();
      let shade = shape === girder && (j === 3 || j === 9) ? 0.64 : 1;
      // The sides facing into the tower lose skylight to the opposite
      // legs and cross braces. Bake it into the existing vertex colour.
      if (centre) {
        const inside = centre
          .clone()
          .sub(a)
          .addScaledVector(z, -length * 0.5);
        inside.y = 0;
        shade *= 0.84 - 0.32 * n.dot(inside.normalize());
      }
      const k = pos.length / 3;
      for (const [origin, v] of [
        [a, offset],
        [b, offset + length],
      ]) {
        const light = centre
          ? shade *
            (0.52 + 0.48 * T.MathUtils.smoothstep(centre.y - origin.y, 0, 12))
          : shade;
        vertex(l.clone().add(origin), n, -span * 0.5, v, span * 0.5, light);
        vertex(r.clone().add(origin), n, span * 0.5, v, span * 0.5, light);
      }
      indices.push(k, k + 1, k + 2, k + 2, k + 1, k + 3);
    }
    // Web ends terminate inside the gussets. Cap exposed posts and plates.
    if (shape === girder) return;
    for (const sign of [-1, 1]) {
      const k = pos.length / 3,
        n = z.clone().multiplyScalar(sign);
      ring.forEach((r, i) =>
        vertex(
          r.clone().add(sign < 0 ? a : b),
          n,
          shape[i][0] * width * 0.5,
          shape[i][1] * height * 0.5,
          0,
        ),
      );
      for (let j = 1; j < ring.length - 1; j++) {
        if (sign < 0) indices.push(k, k + j + 1, k + j);
        else indices.push(k, k + j, k + j + 1);
      }
    }
  }
  // Transport one radial axis along the centreline. Adjacent segments
  // share rings, so joints stay closed when the cable changes direction.
  function tube(path, radius, paint, sides = 8) {
    tint.set(paint);
    let radial,
      distance = 0;
    for (let j = 0; j < path.length; j++) {
      const p = path[j],
        last = path[Math.max(0, j - 1)];
      const dir = path[Math.min(j + 1, path.length - 1)]
        .clone()
        .sub(last)
        .normalize();
      if (!radial) radial = (Math.abs(dir.y) > 0.95 ? right : up).clone();
      radial.addScaledVector(dir, -radial.dot(dir)).normalize();
      const across = new T.Vector3().crossVectors(dir, radial);
      distance += p.distanceTo(last);
      for (let h = 0; h <= sides; h++) {
        const angle = (2 * Math.PI * h) / sides;
        const n = radial
          .clone()
          .multiplyScalar(Math.cos(angle))
          .addScaledVector(across, Math.sin(angle));
        const k = pos.length / 3,
          prev = k - sides - 1;
        vertex(
          p.clone().addScaledVector(n, radius),
          n,
          radius * angle,
          distance,
          -1,
        );
        if (j && h) indices.push(prev - 1, prev, k - 1, k - 1, prev, k);
      }
    }
  }
  function finish() {
    const geometry = new T.BufferGeometry();
    for (const [name, values, size] of [
      ["position", pos, 3],
      ["normal", normals, 3],
      ["color", color, 3],
      ["uv", uv, 2],
      ["flangeWidth", profile, 1],
    ])
      geometry.setAttribute(name, new T.Float32BufferAttribute(values, size));
    geometry.setIndex(indices);
    const sheet =
      textures.bridgeSteel ||
      textures.steel ||
      textures.concrete ||
      textures.rocks_ground_05;
    const material = new T.MeshStandardMaterial({
      map: sheet.map,
      normalMap: sheet.normalMap,
      normalScale: new T.Vector2(1.15, 1.15),
      vertexColors: true,
      roughness: 0.46,
      metalness: 0.48,
    });
    const splice = textures.splice?.map;
    if (splice) material.defines = { ...material.defines, STEEL_SPLICE: 1 };
    material.onBeforeCompile = (s) => {
      if (splice) s.uniforms.spliceMap = { value: splice };
      s.vertexShader =
        "attribute float flangeWidth; varying float plateWidth;\n" +
        s.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\nplateWidth=flangeWidth;",
        );
      s.fragmentShader =
        "varying float plateWidth;\n" +
        (splice ? "uniform sampler2D spliceMap;\n" : "") +
        s.fragmentShader
          .replace("#include <map_fragment>", "")
          .replace(
            "#include <color_fragment>",
            `
          #include <color_fragment>
          vec3 steel=texture2D(map,vMapUv).rgb;
          vec2 metres=vMapUv*3.4;
          float edge=plateWidth-abs(metres.x);
          float pixel=max(fwidth(metres.y),.001);
          float shoulder=step(0.,edge)*(1.-smoothstep(.004,.022+pixel,edge));
          float seam=abs(mod(metres.y+1.5,3.)-1.5);
          float joint=(1.-smoothstep(.005,.012+pixel,seam))*step(.1,plateWidth);
          vec2 bolt=vec2(edge-.056,mod(metres.y+.13,.26)-.13);
          float rivet=(1.-smoothstep(.011,.022+pixel*.36,length(bolt)))*(1.-smoothstep(.012,.047,pixel))*step(.09,plateWidth);
          float wear=smoothstep(.03,.18,steel.r-steel.b+.04*joint);
          diffuseColor.rgb*=clamp(.62+1.72*steel.g,.56,1.3);
          diffuseColor.rgb=mix(diffuseColor.rgb,steel*vec3(.72,.48,.29),wear*.69);
          diffuseColor.rgb*=1.-.57*joint*(1.-smoothstep(.025,.12,pixel));
          diffuseColor.rgb+=shoulder*.068*(1.-smoothstep(.023,.099,pixel));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.071+.21*smoothstep(-.02,.02,bolt.y)),rivet);
          #ifdef STEEL_SPLICE
          // Centre the cover on the existing three metre seams. Only
          // broad flat webs take a plate. Cables and cut ends retain the
          // original paint, without wrapping bolts around their edges.
          float width=max(.29,2.*plateWidth);
          vec2 jointUV=vec2(metres.x/width,metres.y/3.)+.5;
          vec2 footprint=fwidth(metres);
          float fitted=smoothstep(.14,.285,plateWidth)*(1.-smoothstep(.065,.31,max(footprint.x,footprint.y)));
          vec3 fitting=texture2D(spliceMap,jointUV).rgb;
          float stud=fitted*smoothstep(.619,.77,fitting.b);
          float occluded=fitted*(1.-smoothstep(.18,.535,fitting.b));
          float flange=smoothstep(.36,.44,abs(jointUV.x-.5))*step(.14,plateWidth);
          float drip=texture2D(map,metres*vec2(1.31,.049)).r;
          float stain=smoothstep(.04,.24,drip)*(.38+.39*flange+.23*wear);
          float runoff=exp(-2.75*mod(-metres.y-.22,3.))*stain*step(.14,plateWidth);
          float patina=clamp(.16*stain+.57*runoff+.19*occluded,0.,1.);
          diffuseColor.rgb*=1.-.79*occluded;
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.285,.268,.241),stud*.87);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.119,.045,.016),patina*(1.-stud));
          // The socket between a rolled edge and its face loses ambient
          // light. Fade at distance before the returns are sub-pixel.
          diffuseColor.rgb*=1.-.19*fitted*flange;
          #endif
        `,
          )
          .replace(
            "#include <roughnessmap_fragment>",
            `float roughnessFactor=.39+.44*wear-.11*shoulder;
             #ifdef STEEL_SPLICE
             roughnessFactor=clamp(roughnessFactor+.12+.33*patina-.23*stud,.24,.93);
             #endif`,
          )
          .replace(
            "#include <metalnessmap_fragment>",
            `float metalnessFactor=.51+.18*shoulder-.42*wear;
             #ifdef STEEL_SPLICE
             metalnessFactor=clamp(metalnessFactor-.38*patina+.35*stud,.07,.91);
             #endif`,
          )
          .replace(
            "#include <normal_fragment_maps>",
            `
            #include <normal_fragment_maps>
            #ifdef STEEL_SPLICE
            vec2 slope=(fitting.rg*2.-1.)*fitted;
            slope.x*=clamp(1./width,.52,1.46);
            normal=normalize(normal+tbn[0]*slope.x+tbn[1]*slope.y);
            #endif`,
          )
          .replace(
            "#include <lights_fragment_end>",
            `
            #include <lights_fragment_end>
            #ifdef STEEL_SPLICE
            // Downward returns on box legs see the road, not the sky.
            float facingUp=dot(normal,viewMatrix[1].xyz);
            float shade=smoothstep(-.75,.72,facingUp);
            reflectedLight.indirectDiffuse*=mix(vec3(.43,.39,.34),vec3(.98,1.,1.05),shade);
            reflectedLight.indirectSpecular*=mix(.27,.86,shade)*(1.-.47*occluded);
            #endif`,
          );
    };
    const mesh = new T.Mesh(geometry, material);
    mesh.castShadow = mesh.receiveShadow = true;
    return mesh;
  }
  return { bar, tube, finish, count: () => indices.length };
}
