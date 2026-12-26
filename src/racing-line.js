import { MathUtils, Vector2, Vector3 } from "three";

// One active bend, in ground-track coordinates. The racing line is part
// of the road surface so the depth, banking, rain and cavities all agree.
export function racingLine(material) {
  const apex = new Vector2();
  const approach = new Vector3();
  material.userData.showLine = (turn, speed, bypass) => {
    if (
      !turn ||
      turn.distance >= 139 ||
      turn.distance <= -18 ||
      (bypass && turn.s >= bypass[0] - 20 && turn.s <= bypass[1])
    ) {
      apex.y = 0;
      return;
    }
    apex.set(turn.s, turn.dir);
    approach.set(
      turn.distance,
      turn.brakeDist,
      MathUtils.smoothstep(speed - turn.speed, 2, 5),
    );
  };
  return (shader) => {
    shader.uniforms.guideApex = { value: apex };
    shader.uniforms.approach = { value: approach };
    shader.fragmentShader = guide + shader.fragmentShader;
  };
}

const guide = `
 uniform vec2 guideApex;
 uniform vec3 approach;
 void paintGuide(inout vec3 light, vec2 roadPos, float lap, float grains, float worn, float water) {
   // Take the footprint before branching. Derivatives across wrapped
   // five-metre cells would otherwise smear one side of every arrow.
   vec2 pixel=fwidth(roadPos);
   if(guideApex.y==0. || abs(roadPos.x)>5.)return;
   float along=roadPos.y-guideApex.x;
   along-=round(along/lap)*lap;
   if(along < -92. || along > 27.)return;
   float anchor=5.*round(along*.2);
   float ahead=approach.x+anchor;
   float opacity=smoothstep(-2.,6.,ahead)*(1.-smoothstep(78.,132.,ahead));
   if(opacity<=.001)return;
   float centre=guideApex.y*(5.85*exp(-anchor*anchor/729.)-2.45);
   float x=abs(roadPos.x-centre);
   float edge=along-anchor+x/.92-.72;
   float aa=clamp(.52*(pixel.y+pixel.x/.92),.008,1.4);
   float ax=clamp(.54*pixel.x,.006,.21);
   float lateral=1.-smoothstep(.92-ax,.92+ax,x);
   float cover=lateral*clamp((min(.28,edge+aa)-max(-.28,edge-aa))/(2.*aa),0.,1.);
   float markGlow=(1.-smoothstep(.18,.81,abs(edge)))*(1.-smoothstep(.84,1.22,x));
   float ripple=abs(edge+.28+clamp((grains-.12)*1.1,-.12,.13));
   float wet=(1.-smoothstep(.12,1.22,ripple))*(1.-smoothstep(.55,1.23,x))*water;
   if(cover+markGlow+wet<.001)return;
   float warning=smoothstep(approach.y+14.,approach.y+23.,-anchor);
   float brake=1.-smoothstep(approach.y-3.,approach.y+3.,-anchor);
   float zone=smoothstep(-5.,1.,-anchor)*approach.z;
   vec3 heat=mix(vec3(1.,.47,.024),vec3(1.,.042,.008),brake);
   vec3 ink=mix(vec3(.063,.89,.61),heat,zone*(1.-warning));
   float grain=clamp(.78+grains*1.8,.67,1.29);
   float response=mix(grain,1.,smoothstep(.07,.42,aa))*(1.-.19*clamp(worn,0.,1.));
   // Preserve the colour code under a bright sky or a headlight.
   float sky=smoothstep(.16,.78,dot(light,vec3(.21,.72,.07)));
   light*=1.-opacity*cover*(.44+.44*sky);
   light+=ink*opacity*response*(cover*(.95+.21*sky)+.043*markGlow+.096*wet*grain);
 }
`;
