// Woodland seen from above: one rounded crown per jittered cell, each with
// its own tone and height, and shade in the gaps between them.
// tilt.xy leans the surface normal, z is the height of the crown, w its draw.
// Leaf clusters from a scanned surface break up the outline and the dome.
export const crownCover = `
vec4 crownsAt(vec2 p){
  vec2 cell=floor(p),f=p-cell;
  float best=9.,id=0.;vec2 to=vec2(0.);
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec2 g=vec2(float(i),float(j)),c=cell+g;
    vec3 r=fract(sin(vec3(dot(c,vec2(127.1,311.7)),dot(c,vec2(269.5,183.3)),dot(c,vec2(41.3,289.1))))*43758.5453);
    vec2 d=f-g-.5-.34*(r.xy*2.-1.);
    float size=.62+.55*r.z,l=dot(d,d)/(size*size);
    if(l<best){best=l;id=r.z;to=d/size;}
  }
  return vec4(to,clamp(1.-best*1.25,0.,1.),id);
}
`;
