// Evaluate the missing part of a cosine-weighted hemisphere in two
// orthogonal slices. TAA rotates both planes across successive frames.
// Everything is in metres in camera space, including the falloff radius.
export const horizonAO = `
  uniform vec2 sliceAxis;
  uniform vec4 sunView;
  vec3 deltaAt(vec2 pixels,vec3 p,float d){
    vec2 offset=pixels*texel;
    float z=1./(invProjection[2].w*(2.*d-1.)+invProjection[3].w);
    vec2 xy=(p.xy/(-p.z)+2.*offset*vec2(invProjection[0].x,invProjection[1].y))*z;
    return vec3(xy,-z)-p;
  }
  // Use the more continuous side of a depth edge for the receiver plane.
  vec3 surfaceAxis(vec2 dir,vec3 p,vec2 depths){
    vec3 a=deltaAt(dir,p,depths.x),b=-deltaAt(-dir,p,depths.y);
    return abs(a.z)<abs(b.z)?a:b;
  }
  // Contact shadows resolve gaps below the cascaded light's texel scale.
  // Compare the front surface to the ray in metres. The normal-plane test
  // rejects self-shadowing on slopes, and thickness limits foreground halos.
  float contactShade(vec3 p,vec3 n){
    float incidence=dot(n,sunView.xyz);
    if(incidence<.035 || p.z< -32. || sunView.w<=0.)return 0.;
    vec2 scale=.5/vec2(invProjection[0].x,invProjection[1].y);
    vec2 axis=scale*(sunView.xy+sunView.z*p.xy/(-p.z));
    float footprint=max(.0001,length(axis/texel));
    float pixel=-p.z/footprint;
    float shadow=0.;
    float seed=fract(dot(v/texel,vec2(.75487766,.5698403))+sliceAxis.y);
    for(int i=0;i<6;i++){
      float u=(float(i)+.4+seed*.74)/6.;
      float r=1.4*pixel+.51*u*u;
      vec2 offset=round((axis/(max(.01,-p.z-r*sunView.z)*texel))*r);
      vec2 at=v+offset*texel;
      if(any(greaterThan(abs(at-.5),vec2(.499))))break;
      vec3 delta=deltaAt(offset,p,textureLod(depthMap,at,0.).r);
      float front=delta.z-r*sunView.z;
      float bias=max(.004,.51*pixel);
      float valid=smoothstep(bias,bias*2.4,front)
                 *(1.-smoothstep(.076+.18*r,.14+.32*r,front));
      valid*=smoothstep(.003,.021,dot(n,delta));
      shadow=max(shadow,valid*(1.-.76*u*u));
    }
    return shadow*sunView.w*smoothstep(.035,.46,incidence)*
           (1.-smoothstep(17.,32.,-p.z))*(1.-smoothstep(.03,.065,pixel));
  }
  float horizon(vec3 p,vec3 eye,vec2 axis,float ground,float limit,float px){
    float h=ground;
    for(int i=0;i<3;i++){
      float f=float(i)*.38+.16;
      vec2 offset=round(axis*(1.26+px*f*f));
      vec3 d=deltaAt(offset,p,textureLod(depthMap,v+offset*texel,0.).r);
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
  vec3 occlusion(vec3 p,vec3 color,vec4 depths){
    float z=-p.z;
    float emission=max(color.r,max(color.g,color.b));
    if(z>=155.||emission>=1.75)return vec3(1.);
    vec3 eye=normalize(-p);
    vec3 n=cross(surfaceAxis(vec2(1.,0.),p,depths.xy),surfaceAxis(vec2(0.,1.),p,depths.zw));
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
    obscured+=contactShade(p,n)*(.37-.27*obscured);
    obscured*=1.-smoothstep(.52,1.75,emission);
    return vec3(1.)-obscured*(vec3(1.,.97,.91)-.34*min(color,vec3(.85)));
  }
`;
