// The ground and sprite renderer share the same pinhole camera in metres.
const vertex = `#version 300 es
void main(){
 vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 gl_Position=vec4(2.*p-1.,0.,1.);
}`;
const fragment = `#version 300 es
precision highp float;
uniform sampler2D asphalt;
uniform vec2 size;
uniform float horizon, focal, cam, curve, dist, sector;
out vec4 color;
void main(){
 vec2 p=vec2(gl_FragCoord.x-size.x*.5,size.y-gl_FragCoord.y)/size.y;
 float z=4.2*focal/max(.0001,p.y-horizon);
 if(z>280.){color=vec4(0.);return;}
 float x=p.x*z/focal+cam-curve*(z-9.)*(z-9.)/(z+40.);
 float s=z+dist;
 float a=abs(x);
 float r=texture(asphalt,vec2(x,s)/9.).r;
 float cloud=texture(asphalt,vec2(x*.023,s*.015)).r;
 float grit=texture(asphalt,vec2(x*.42,s*.03)).r;
 float wear=clamp((r-.16)*6.+(grit-.25)*2.,0.,1.);
 float track=abs(mod(a,3.6)-1.8);
 float grooves=1.-smoothstep(.16,.55,abs(track-.85));
 vec3 c=vec3(.11,.113,.123)+vec3(1.,.94,.9)*((r-.20)*1.2+(grit-.23)*.76+(cloud-.24)*.4);
 c*=1.-grooves*.29;
 float edge=max(.015,fwidth(x)*.6);
 float yellow=1.-smoothstep(.067,.067+edge,abs(a-.14));
 float dash=1.-smoothstep(.085,.085+edge,abs(a-3.6));
 float side=1.-smoothstep(.10,.10+edge,abs(a-7.14));
 float marks=max(side,dash*step(mod(s,11.),4.6));
 c=mix(c,vec3(.98,.63,.16),yellow*wear);
 c=mix(c,vec3(.94,.88,.73),marks*wear);
 c+=vec3(.68,.37,.16)*pow(max(0.,1.-abs(p.x-.64)*.95),4.)*max(.0,.86-p.y)*(grit*4.);
 vec3 sand=vec3(.72,.415,.22)*(r*2.3+grit*1.4+cloud*.6);
 float dirt=smoothstep(7.32,8.4,a+1.55*(r-.28)+.55*(grit-.25));
 c=mix(c,sand,dirt);
 if(a>7.38&&a<7.73)c=mix(c,mix(vec3(.19,.135,.098),vec3(.9,.58,.22),step(1.6,mod(s,3.2))),wear);
 c*=.82+.18*smoothstep(0.,2.,abs(mod(s+x*.42,40.)-13.));
 c+=vec3(.82,.49,.25)*smoothstep(15.,180.,z)*.42;
 c=mix(c,vec3(.91,.62,.38),smoothstep(35.,270.,z)*.83);
 vec3 grade=sector<.5?vec3(1.):sector<1.5?vec3(.95,.73,.56):vec3(.71,.43,.35);
 c*=mix(vec3(1.),grade,mix(.55,1.,dirt));
 float shoulder=smoothstep(7.15,8.8,a);
 c=mix(c,c*vec3(.77,.76,.81),shoulder);
 c+=vec3(.044,.016,.006)*sector*smoothstep(15.,85.,z);
 color=vec4(c,1.-smoothstep(mix(135.,46.,shoulder),mix(279.,142.,shoulder),z));
}`;
export function createRoad(canvas, tar) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: false,
    premultipliedAlpha: false,
    depth: false,
  });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [kind, code] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  gl.useProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tar);
  gl.generateMipmap(gl.TEXTURE_2D);
  const ext = gl.getExtension("EXT_texture_filter_anisotropic");
  if (ext) gl.texParameterf(gl.TEXTURE_2D, ext.TEXTURE_MAX_ANISOTROPY_EXT, 4);
  const names = ["horizon", "focal", "cam", "curve", "dist", "size", "sector"];
  const ids = names.map((k) => gl.getUniformLocation(program, k));
  return (h, f, x, b, d, stage) => {
    const { width, height } = canvas;
    gl.viewport(0, 0, width, height);
    gl.uniform2f(ids[5], width, height);
    [h, f, x, b, d].forEach((v, i) => gl.uniform1f(ids[i], v));
    gl.uniform1f(ids[6], stage);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
