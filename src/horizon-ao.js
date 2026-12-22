// Evaluate the missing part of a cosine-weighted hemisphere in two
// orthogonal slices. TAA rotates both planes across successive frames.
// Everything is in metres in camera space, including the falloff radius.
export const horizonAO = `
  uniform vec2 sliceAxis;
  vec3 depthVector(vec2 pixels,vec3 p){
    vec2 offset=pixels*texel;
    float d=textureLod(depthMap,v+offset,0.).r;
    float z=1./(invProjection[2].w*(2.*d-1.)+invProjection[3].w);
    vec2 xy=(p.xy/(-p.z)+2.*offset*vec2(invProjection[0].x,invProjection[1].y))*z;
    return vec3(xy,-z)-p;
  }
  // Use the more continuous side of a depth edge for the receiver plane.
  vec3 surfaceAxis(vec2 dir,vec3 p){
    vec3 a=depthVector(dir,p),b=-depthVector(-dir,p);
    return abs(a.z)<abs(b.z)?a:b;
  }
  float horizon(vec3 p,vec3 eye,vec2 axis,float ground,float limit,float px){
    float h=ground;
    for(int i=0;i<3;i++){
      float f=float(i)*.38+.16;
      vec3 d=depthVector(round(axis*(1.26+px*f*f)),p);
      float d2=max(.0000001,dot(d,d));
      float along=dot(d,eye);
      float front=max(0.,along);
      float attenuation=1.-smoothstep(.09,1.,(d2+.73*front*front)*limit);
      float angle=along*inversesqrt(d2);
      h=max(h,mix(ground,angle,attenuation));
    }
    return clamp(h,-1.,1.);
  }
  // Integral of sin(theta)*cos(theta-normalAngle) from the visible
  // horizon up to the receiver plane. s and c describe the projected normal.
  // acos(-s)-acos(h) = asin(s)+asin(h). Opposing horizons share
  // the receiver's tilt with opposite signs.
  float blockedArc(float h,float s,float c,float tilt){
    float arc=tilt+asin(h);
    return max(0.,.5*(c*h*h+s*(arc+h*sqrt(max(0.,1.-h*h)))));
  }
  vec3 occlusion(vec3 p,vec3 color){
    float z=-p.z;
    float emission=max(color.r,max(color.g,color.b));
    if(z>=155.||emission>=1.75)return vec3(1.);
    vec3 eye=normalize(-p);
    vec3 n=cross(surfaceAxis(vec2(1.,0.),p),surfaceAxis(vec2(0.,1.),p));
    n*=inversesqrt(max(1e-20,dot(n,n)));
    float radius=min(4.8,.53+z*.054);
    float px=clamp(radius/(2.*z*invProjection[1].y*texel.y),4.,58.);
    vec2 axis=sliceAxis;
    float limit=1./(radius*radius);
    float blocked=0.;
    for(int i=0;i<2;i++){
      vec3 line=vec3(axis,0.);
      vec3 tangent=normalize(line-eye*dot(eye,line));
      vec2 projected=vec2(dot(n,tangent),max(.001,dot(n,eye)));
      float weight=length(projected);
      float s=clamp(projected.x/weight,-1.,1.);
      float c=projected.y/weight;
      float tilt=asin(s);
      float a=horizon(p,eye,axis,-s,limit,px);
      float b=horizon(p,eye,-axis,s,limit,px);
      blocked+=weight*(blockedArc(a,s,c,tilt)+blockedArc(b,-s,c,-tilt));
      axis=vec2(-axis.y,axis.x);
    }
    float obscured=clamp((blocked-.038)*.44,0.,.66)*(1.-smoothstep(91.,155.,z));
    // Bright sources are self-lit. Preserve some colour bounce on saturated trim.
    obscured*=1.-smoothstep(.52,1.75,emission);
    return vec3(1.)-obscured*(vec3(1.,.97,.91)-.34*min(color,vec3(.85)));
  }
`;
