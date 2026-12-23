import * as T from "three";

// A 1024 m square in plan, 32 horizontal slices spaced four metres apart.
// Tile the slices so we can integrate them with a single WebGL2 draw.
const side = 256,
  columns = 8,
  rows = 4;
const grid = `
 const float side = ${side}.;
 const vec2 tiles = vec2(${columns}.,${rows}.);
 const vec2 originXZ = vec2(298.,-123.);
 vec2 planUV(vec3 p){return (p.xz-originXZ)*vec2(1.,-1.)/1024.+.5;}
`;

// A height-field approximation of the incident diffuse hemisphere. Gather
// only the part of each successively distant surface above the horizon
// already covered by nearer surfaces. Store daylight separately from
// bounced colour so moving cars can shade both lobes independently.
export function bakeIrradiance(gl, atlas, sun, course) {
  const target = new T.WebGLRenderTarget(side * columns, side * rows, {
    depthBuffer: false,
    generateMipmaps: false,
    minFilter: T.LinearFilter,
    magFilter: T.LinearFilter,
  });
  const scene = new T.Scene();
  const plane = new T.PlaneGeometry(2, 2);
  const material = new T.ShaderMaterial({
    uniforms: {
      relief: { value: atlas.height },
      sunDepth: { value: atlas.shadow },
      toLight: { value: atlas.matrix },
      sun: { value: sun },
      key: {
        value: new T.Color(
          [0xffc893, 0xffb36b, 0xdce8ff, 0xd3eaff, 0xffdfa1, 0xfff4da][course],
        ),
      },
    },
    vertexShader: `void main(){gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `
      uniform sampler2D relief;
      uniform highp sampler2DShadow sunDepth;
      uniform mat4 toLight;
      uniform vec3 sun,key;
      ${grid}
      void main(){
        vec2 cell=floor(gl_FragCoord.xy/side);
        vec2 uv=fract(gl_FragCoord.xy/side);
        float h=(cell.x+tiles.x*cell.y)*4.-16.;
        vec2 xz=originXZ+vec2(1.,-1.)*(uv-.5)*1024.;
        float blocked=0.;
        vec3 indirect=vec3(0.);
        vec2 dir=vec2(.965926,.258819);
        for(int i=0;i<12;i++){
          float horizon=0.;
          float radius=3.;
          for(int j=0;j<4;j++){
            vec2 offset=dir*radius;
            vec2 q=uv+offset*vec2(1.,-1.)/1024.;
            vec4 field=textureLod(relief,q,float(j)+.35);
            float top=191.25*field.r-48.;
            float rise=top-h-.57;
            float elev=max(rise,0.)*inversesqrt(rise*rise+radius*radius);
            float visible=max(0.,elev*elev-horizon);
            if(visible>.003){
              vec3 p=vec3(xz.x+offset.x,top,xz.y+offset.y);
              vec3 coord=(toLight*vec4(p,1.)).xyz*.5+.5;
              coord.z-=.00087;
              float lit=textureLod(sunDepth,coord,0.);
              float facing=max(0.,-dot(sun.xz,dir));
              vec3 pigment=field.gba*field.gba;
              indirect+=visible*pigment*(.13+key*lit*(.23+.94*facing));
            }
            horizon=max(horizon,elev*elev);
            radius*=2.57;
          }
          blocked+=horizon;
          dir=mat2(.8660254,.5,-.5,.8660254)*dir;
        }
        float sky=1.-blocked/12.;
        gl_FragColor=vec4(sqrt(clamp(indirect/12.,0.,1.)),sky);
      }`,
  });
  const old = gl.getRenderTarget();
  try {
    scene.add(new T.Mesh(plane, material));
    gl.setRenderTarget(target);
    gl.render(scene, new T.OrthographicCamera(-1, 1, 1, -1, 0, 1));
    return target;
  } catch (error) {
    target.dispose();
    throw error;
  } finally {
    gl.setRenderTarget(old);
    plane.dispose();
    material.dispose();
  }
}

const volumeVertex = `
  uniform sampler2D wfVolume;
  varying vec4 wfIncident;
  ${grid}
  vec2 tileUV(vec2 xy,float layer){
    return (vec2(mod(layer,tiles.x),floor(layer/tiles.x))+xy)/tiles;
  }
  vec4 lookupSky(vec3 p){
    vec2 uv=planUV(p);
    float boundary=max(abs(uv.x-.5),abs(uv.y-.5));
    float fade=1.-smoothstep(.447,.494,boundary);
    fade*=1.-smoothstep(96.,108.,p.y);
    if(fade<=0.)return vec4(0.,0.,0.,1.);
    float slice=clamp((p.y+16.)*.25,0.,31.);
    float a=floor(slice);
    vec4 lo=textureLod(wfVolume,tileUV(uv,a),0.);
    vec4 hi=textureLod(wfVolume,tileUV(uv,min(a+1.,31.)),0.);
    vec4 data=mix(lo,hi,fract(slice));
    data.rgb*=data.rgb;
    return mix(vec4(0.,0.,0.,1.),data,fade);
  }
`;

// Install after the vehicle's local reflection and surface shaders. All
// cameras, including cube faces, now see the same diffuse lighting. No
// irradiance is applied to emissive lamps, decals or the sky.
// A camera meters for the scene, so open shade records only part of the sky's
// blue. Gains per course, applied to the ambient terms and not to the sun.
const shadeBalance = [
  [1.26, 1, 0.7],
  [1.12, 1, 0.88],
  [1.06, 1, 0.92],
  // Snow in the shade stays blue. Correcting it further turns drifts to sand.
  [1.1, 1, 0.91],
  [1.08, 1, 0.9],
  [1.12, 1, 0.84],
];
export function lightCircuit(scene, volume, atlas, course) {
  const balance = {
    value: new T.Vector3(...(shadeBalance[course] ?? [1, 1, 1])),
  };
  const seen = new Map();
  const field = { value: volume.texture };
  const shadow = { value: atlas.shadow },
    matrix = { value: atlas.matrix };
  scene.traverse((o) => {
    const m = o.material;
    if (
      !m ||
      seen.has(m) ||
      !(
        m.isMeshStandardMaterial ||
        m.isMeshLambertMaterial ||
        m.isMeshPhongMaterial
      )
    )
      return;
    seen.set(m, [m.onBeforeCompile, m.customProgramCacheKey]);
    const before = m.onBeforeCompile,
      key = m.customProgramCacheKey();
    const road = !!m.userData.lightRoad;
    const leaf = !!m.userData.leaf;
    m.customProgramCacheKey = () =>
      key + "-valleyLight" + (road ? "-pavement" : "") + (leaf ? "-leaf" : "");
    m.onBeforeCompile = function (s, renderer) {
      before.call(this, s, renderer);
      s.uniforms.wfVolume = field;
      s.uniforms.wfLight = matrix;
      s.uniforms.wfStatic = shadow;
      s.uniforms.wfBalance = balance;
      s.vertexShader =
        volumeVertex +
        s.vertexShader.replace(
          "#include <project_vertex>",
          `
        #include <project_vertex>
        wfIncident=lookupSky(cameraPosition+transpose(mat3(viewMatrix))*mvPosition.xyz);
      `,
        );
      s.fragmentShader =
        `
       ${road ? "#define WF_ROAD" : ""}
       varying vec4 wfIncident;
       uniform mat4 wfLight;
       uniform vec3 wfBalance;
       uniform highp sampler2DShadow wfStatic;
       ` +
        (leaf
          ? s.fragmentShader.replace(
              "#include <normal_fragment_begin>",
              `
       // Living leaves reflect more red and blue than drawn ones.
       float wfLeaf=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
       diffuseColor.rgb=.86*mix(vec3(wfLeaf)*vec3(1.,1.,.72),diffuseColor.rgb,.46);
       #include <normal_fragment_begin>`,
            )
          : s.fragmentShader
        ).replace(
          "#include <lights_fragment_end>",
          `
       #include <lights_fragment_end>
       vec3 wfN=transpose(mat3(viewMatrix))*normal;
       // Asphalt already uses its own sun mask in road coordinates.
       #ifndef WF_ROAD
       vec3 wfP=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;
       float wfD=length(vViewPosition);
       // Local PCF supplies the tyres and fine silhouettes. Beyond its
       // frustum the static sun capture replaces the direct term only.
       float wfBlend=smoothstep(19.,41.,wfD)*(1.-smoothstep(260.,465.,wfD));
       vec3 wfUV=(wfLight*vec4(wfP+wfN*.24,1.)).xyz*.5+.5;
       if(wfBlend>0. && max(abs(wfUV.x-.5),abs(wfUV.y-.5))<.498){
         wfUV.z-=.00032;
         vec2 wfTap=vec2(.000179,.00035);
         float wfSun=.5*(texture(wfStatic,wfUV+vec3(wfTap,0.))+texture(wfStatic,wfUV-vec3(wfTap,0.)));
         float wfDirect=1.-wfBlend*(1.-wfSun)*.95;
         reflectedLight.directDiffuse*=wfDirect;
         reflectedLight.directSpecular*=wfDirect;
       }
       #endif
       float wfShelter=1.-wfIncident.a;
       reflectedLight.indirectDiffuse*=vec3(1.07,1.088,1.12)-wfShelter*vec3(.91,.92,.89);
       reflectedLight.indirectSpecular*=1.-.72*wfShelter;
       reflectedLight.indirectDiffuse*=wfBalance;
       reflectedLight.indirectSpecular*=mix(vec3(1.),wfBalance,.8);
       vec3 wfBounce=wfIncident.rgb*diffuseColor.rgb*(1.17-.48*wfN.y);
       #ifdef STANDARD
         wfBounce*=1.-metalnessFactor;
       #endif
       reflectedLight.indirectDiffuse+=wfBounce;
       `,
        );
    };
  });
  return () => {
    for (const [m, [compile, cacheKey]] of seen) {
      m.onBeforeCompile = compile;
      m.customProgramCacheKey = cacheKey;
    }
    seen.clear();
  };
}
