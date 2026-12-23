// Wave numbers in rad/m. Use the deep water dispersion relationship
// so a short crest travels more slowly than the main swell.
const swell = `
void waveTrain(vec2 p,vec2 k,float speed,float height,float time,inout vec3 delta,inout vec2 slope){
 float phi=dot(k,p)-time*speed;
 float crest=height*sin(phi);
 float flank=height*cos(phi);
 delta.y+=crest;
 delta.xz-=normalize(k)*flank*.63;
 slope+=flank*k;
}
void waves(vec2 p,float time,out vec3 delta,out vec2 slope){
 delta=vec3(0.);
 slope=vec2(0.);
 waveTrain(p,vec2(.126,.087),1.225,.271,time,delta,slope);
 waveTrain(p,vec2(.071,-.236),1.555,.182,time,delta,slope);
 waveTrain(p,vec2(.323,.114),1.834,.114,time,delta,slope);
 waveTrain(p,vec2(-.137,.446),2.139,.073,time,delta,slope);
}`;
export const oceanVertex = `
varying vec3 pos;
varying vec2 surfaceSlope;
varying float waveTop;
uniform float t;
${swell}
void main(){
 // Concentrate a fixed budget of vertices near the car. The grid moves
 // with the camera, but every phase stays fixed to its world origin.
 vec2 u=position.xy/1100.;
 vec2 u2=u*u;
 vec2 q=cameraPosition.xz+u*(104.+996.*u2*u2)*vec2(1.,-1.);
 vec3 shift;
 waves(q,t,shift,surfaceSlope);
 float fade=1.-smoothstep(84.,240.,length(q-cameraPosition.xz));
 shift*=fade;
 surfaceSlope*=fade;
 waveTop=shift.y;
 pos=vec3(q.x,modelMatrix[3].y,q.y)+shift;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`;
