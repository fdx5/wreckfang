// Bright gas absorbs and emits along a ray. The light-coloured root and
// soot above the flame share the same rolling density field. All lengths
// in the jet are relative to its height at full pressure.
export const plumeVertex = `
attribute vec4 foot,axis;
attribute float lit;
uniform float now;
varying vec3 offset, nozzle, lift;
varying float age, id, height;
void main(){
  age=now-lit;
  if(age<=0.||age>=1.35){gl_Position=vec4(2.,2.,2.,1.);return;}
  id=axis.w;
  vec3 toward=cameraPosition-foot.xyz;
  vec3 lateral=cross(axis.xyz,toward);
  lateral*=inversesqrt(max(dot(lateral,lateral),.00001));
  float pressure=.91+.073*sin(id*19.+now*8.3)+.047*sin(id*11.+now*17.);
  height=(.34+.66*smoothstep(0.,.22,age))*pressure;
  lift=axis.xyz;
  offset=lift*(position.y*1.27*height-.035)+lateral*position.x*.46;
  nozzle=toward/foot.w;
  gl_Position=projectionMatrix*viewMatrix*vec4(foot.xyz+offset*foot.w,1.);
}`;

export const plumeFragment = `
uniform highp sampler3D curl;
uniform float now;
varying vec3 offset, nozzle, lift;
varying float age,id,height;
float noiseAt(vec3 p){return textureLod(curl,p,0.).r;}
void main(){
  vec3 ray=normalize(offset-nozzle);
  vec3 planar=ray-lift*dot(ray,lift);
  float slope=max(length(planar),.21);
  vec3 oblique=offset-lift*dot(offset,lift);
  float radius=length(oblique);
  if(radius>.41) discard;
  float path=sqrt(max(.00001,.41*.41-radius*radius))/slope;
  float power=smoothstep(0.,.085,age)*(1.-smoothstep(.73,1.35,age));
  float phase=now*.68+id;
  vec3 flow=vec3(id,.34*id,-id*.63)-lift*phase*.27;
  vec3 col=vec3(0.);
  float transmission=1.;
  const int count=12;
  // Fixed slice centres stay coherent as the player drives past.
  for(int i=0;i<count;i++){
    float stepRay=(2.*(float(i)+.5)/float(count)-1.)*path;
    vec3 pos=offset+stepRay*ray;
    float y=dot(pos,lift)/height;
    if(y<0.||y>1.17)continue;
    vec3 across=pos-dot(pos,lift)*lift;
    float spread=.037+.14*y+.07*smoothstep(.56,.93,y);
    vec3 q=flow+.182*across+lift*(.115*y+.12*y*y);
    float swirl=noiseAt(q);
    float ridge=noiseAt(q*2.31+vec3(swirl*.05,-.03*swirl,0.));
    vec3 drift=vec3(swirl-.5,0.,ridge-.5)*(.042+.22*y*y);
    float r=length(across-drift)/spread;
    if(r>1.68)continue;
    float small=noiseAt(q*5.17+vec3(.1*ridge,.061*swirl,-.04*ridge));
    float micro=noiseAt(q*11.19+.061*small);
    float gas=dot(vec4(swirl,ridge,small,micro),vec4(.38,.31,.21,.10));
    float edge=1.-smoothstep(.51,1.13,r-(gas-.5)*1.62);
    float cap=1.-smoothstep(.67,1.06,y+.51*(.5-gas));
    float density=edge*cap*power;
    float heat=clamp(1.15-.59*y-.29*r+1.81*(gas-.5)+.39*(small-.5)-.34*smoothstep(.42,1.18,age),0.,1.);
    float soot=smoothstep(.4,.96,y)*(1.-smoothstep(.09,.42,heat));
    vec3 source=vec3(.085,.051,.033)+vec3(3.63,1.46,.29)*pow(vec3(heat),vec3(1.14,2.38,4.1));
    source=mix(source,vec3(.061,.047,.04)*(.63+gas),soot);
    source+=vec3(4.3,3.46,1.99)*smoothstep(.68,1.,heat)*(1.-y*.75);
    float alpha=1.-exp(-density*path*(1.72+1.5*(1.-y)+4.*exp(-y*12.)));
    col+=transmission*source*alpha;
    transmission*=1.-alpha;
    if(transmission<.022)break;
  }
  gl_FragColor=vec4(col,1.-transmission);
  #include <colorspace_fragment>
}`;

// Unit-sphere intersection in the moving ellipsoid's own coordinates.
// Changing camera angle reveals parallax inside the cloud. Unlike the
// nozzle there may be dozens of overlapping lobes in a single explosion.
export const burstVertex = `
varying vec3 surface,eye,state;
void main() {
  state=instanceColor;
  surface=position;
  mat3 axis=mat3(instanceMatrix);
  vec3 delta=cameraPosition-instanceMatrix[3].xyz;
  eye=vec3(dot(axis[0],delta),dot(axis[1],delta),dot(axis[2],delta))/
    vec3(dot(axis[0],axis[0]),dot(axis[1],axis[1]),dot(axis[2],axis[2]));
  gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
}`;
export const burstFragment = `
uniform highp sampler3D volume;
varying vec3 surface,eye,state;
void main(){
  float t=state.x;
  vec3 ray=normalize(surface-eye);
  vec3 mid=eye-ray*dot(eye,ray);
  float reach=sqrt(max(.0001,1.-dot(mid,mid)));
  vec3 light=vec3(0.);
  float clear=1.;
  // Bound work even when a blast fills the windscreen.
  for(int i=0;i<7;i++){
    vec3 p=mid+ray*reach*((float(i)+.5)*(2./7.)-1.);
    vec3 xyz=p*.093+vec3(state.y,-.195*t,state.y*.25);
    float warp=textureLod(volume,xyz,0.).r;
    float cell=textureLod(volume,xyz*2.11+.084*warp,0.).r;
    float edge=textureLod(volume,xyz*5.21+.095*cell,0.).r;
    float mixGas=.49*warp+.32*cell+.19*edge;
    float r=dot(p,p);
    float rho=(1.-smoothstep(.27,.89,r+1.13*(.5-mixGas)))*(1.-smoothstep(.52,1.,t));
    float heat=clamp(1.29-1.46*t-.34*r-.18*p.y+2.58*(mixGas-.5),0.,1.);
    vec3 smoke=vec3(.041,.033,.029)*(.88+.66*p.y+.49*mixGas);
    vec3 fire=smoke+vec3(4.25,1.41,.27)*pow(vec3(heat),vec3(1.37,2.61,4.8));
    fire+=vec3(2.2,2.1,1.6)*smoothstep(.78,1.,heat);
    vec3 ion=smoke+vec3(2.37,3.78,5.19)*pow(vec3(heat),vec3(3.2,2.,1.17));
    float alpha=1.-exp(-rho*reach*.87);
    light+=clear*mix(fire,ion,state.z)*alpha;
    clear*=1.-alpha;
    if(clear<.035) break;
  }
  gl_FragColor=vec4(light,1.-clear);
  #include <colorspace_fragment>
}`;
