import { tablet } from "./device.js";
import * as T from "three";
import { equipmentMirror, fittingsGLSL } from "./equipment-mirror.js";

// The workshop has a stationary capture. Sample its sharp highlights on
// the original clear coat and laminate without rendering another camera.
// The tail lamps spill red light on the bodywork from one point behind the
// car. Keep its diffuse wash but not the mirror image of a bare bulb.
export function softSpill(shader) {
  const chunk = T.ShaderChunk.lights_fragment_begin;
  const at = chunk.indexOf("getPointLightInfo(");
  const call = chunk.indexOf("RE_Direct(", at),
    end = chunk.indexOf(";", call) + 1;
  if (at < 0 || call < 0) return;
  shader.fragmentShader = shader.fragmentShader.replace(
    "#include <lights_fragment_begin>",
    chunk.slice(0, call) +
      `{
        vec3 bulb=reflectedLight.directSpecular;
        #ifdef USE_CLEARCOAT
        vec3 bulbCoat=clearcoatSpecularDirect;
        #endif
        ${chunk.slice(call, end)}
        if(pointLight.color.r>20.*pointLight.color.g){
          reflectedLight.directSpecular=bulb;
          #ifdef USE_CLEARCOAT
          clearcoatSpecularDirect=bulbCoat;
          #endif
        }
      }` +
      chunk.slice(end),
  );
}

export function showroomReflections({ paint, glass }, texture) {
  for (const material of [paint, glass]) {
    const enamel = material === paint;
    const before = material.onBeforeCompile;
    const key = material.customProgramCacheKey();
    material.customProgramCacheKey = () => key + "-workshop";
    material.onBeforeCompile = (s, gl) => {
      before(s, gl);
      s.uniforms.workshopLight = { value: texture };
      s.fragmentShader =
        "uniform samplerCube workshopLight;\n" +
        s.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
        {
          vec3 n=${enamel ? "clearcoatNormal" : "normal"};
          vec3 eye=normalize(vViewPosition);
          vec3 dir=inverseTransformDirection(reflect(-eye,n),viewMatrix);
          float edge=pow(1.-clamp(dot(eye,n),0.,1.),5.);
          float pixel=.5*float(textureSize(workshopLight,0).x)*max(length(dFdx(dir)),length(dFdy(dir)));
          float spread=max(1.05,log2(max(1.,pixel))+.45);
          vec3 mirror=min(textureLod(workshopLight,dir,spread).rgb,vec3(18.));
          ${
            enamel
              ? `
          // Retain bright narrow luminaires above the coloured base.
          vec3 accent=max(mirror-textureLod(workshopLight,dir,spread+2.).rgb,vec3(0.));
          // Resolve bright light strips without whitening the entire body.
          float grazing=1.-clamp(dot(eye,n),0.,1.);
          vec3 detailSpec=(mirror*(.045+.8*edge)+accent*(.05+.12*grazing))*material.clearcoat;
          outgoingLight+=detailSpec*mix(.18,1.,polishBand)*(1.-mud);
          // Pale paint under the diffusers rolls off like exposed film.
          float peak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
          float excess=max(0.,peak-.62);
          outgoingLight*=min(1.,(.62+excess/(1.+1.15*excess))/max(peak,.001));
          `
              : `
          // Laminated glass transmits the cabin at face-on angles and
          // reflects more of the surroundings at grazing incidence.
          float fresnelGlass=(.084+.58*edge)*(1.-seal)*(1.-splinters);
          outgoingLight=mix(outgoingLight,mirror*vec3(.84,.94,1.),fresnelGlass);
          `
          }
        }
        #include <opaque_fragment>`,
        );
    };
  }
}

// Convolve the actual race sky once, including a tinted lower hemisphere.
// The dome, solar axis and textures belong to the circuit and remain shared.
export function bakeCourseLight(gl, sky, id, size = 256) {
  if (!gl.extensions.has("EXT_color_buffer_float")) return null;
  const source = sky.material;
  const mat = new T.ShaderMaterial({
    defines: { COURSE_LIGHT: 1 },
    side: T.BackSide,
    depthWrite: false,
    vertexShader: source.vertexShader,
    fragmentShader: source.fragmentShader,
    uniforms: {
      ...source.uniforms,
      earthTint: {
        value: new T.Color(
          [0xb06742, 0x955031, 0x435256, 0xb1d1ed, 0x466039, 0xc7a877][id],
        ),
      },
      skyGain: {
        value: source.uniforms.sky.value.userData.hdr
          ? 1
          : [1.76, 1.95, 1.92, 1.47, 1.72, 1.62][id],
      },
    },
  });
  const scene = new T.Scene();
  scene.add(new T.Mesh(sky.geometry, mat));
  const filter = new T.PMREMGenerator(gl);
  try {
    return filter.fromScene(scene, 0, 0.1, 900, { size });
  } finally {
    filter.dispose();
    mat.dispose();
  }
}

// Local specular reflection, separate from the prefiltered HDR light used for
// diffuse illumination. Only track geometry is in layer 2. Nearby player
// equipment is sampled separately, without feedback into the probe.
export function trackProbe(gl, scene, land, models, high = false) {
  const target = new T.WebGLCubeRenderTarget(tablet ? 128 : high ? 512 : 256, {
    type: gl.extensions.has("EXT_color_buffer_float")
      ? T.HalfFloatType
      : T.UnsignedByteType,
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
  });
  // Preserve depth from the existing six captures. No additional
  // geometry pass, and no depth allocation on the compact path.
  if (!tablet) target.depthTexture = new T.CubeDepthTexture(target.width);
  const probe = new T.CubeCamera(0.28, 125, target);
  probe.layers.set(2);
  probe.coordinateSystem = T.WebGLCoordinateSystem;
  probe.updateCoordinateSystem();
  const simplified = [];
  for (const object of [land.sky, ...land.chunks.map((c) => c.group)])
    object.traverse((o) => {
      if (o.userData.skipProbe) return;
      o.layers.enable(2);
      if (o.userData.lod) simplified.push(o);
    });
  scene.traverse((o) => {
    if (o.isLight) o.layers.enable(2);
    if (o.userData.mirrorBands) simplified.push(o);
  });
  // A face can be several metres behind the car at race speed.
  // Retain its actual capture position for parallax through the windscreen
  // and over the body, while keeping the distant sky at infinity.
  const origin = new T.Vector3();
  const faces = Array.from({ length: 6 }, () => new T.Vector3());
  const weight = { value: 0 };
  const equipment =
    high && !tablet && models[0]?.userData.guns
      ? equipmentMirror(models[0])
      : null;
  for (const model of models) {
    const mirror = model === models[0] && equipment;
    const { paint, glass } = model.userData.mats;
    for (const material of [paint, glass]) {
      // Modelled bodies sample the cube in their own lacquer.
      if (material.userData.motor) continue;
      const original = material.onBeforeCompile,
        key = material.customProgramCacheKey();
      material.customProgramCacheKey = () =>
        key +
        (high ? "-fine" : "") +
        (mirror ? "-equipment" : "") +
        (material === glass ? "-glass" : "-body") +
        "-local";
      material.onBeforeCompile = (shader, renderer) => {
        original(shader, renderer);
        shader.uniforms.localMap = { value: target.texture };
        if (mirror) Object.assign(shader.uniforms, mirror.uniforms);
        if (!tablet)
          shader.uniforms.wfProbeDepth = { value: target.depthTexture };
        shader.uniforms.localMix = weight;
        shader.uniforms.localOrigin = { value: origin };
        shader.uniforms.faceOrigins = { value: faces };
        shader.fragmentShader =
          (mirror ? fittingsGLSL : "") +
          (tablet ? "" : "uniform highp samplerCube wfProbeDepth;\n") +
          "uniform samplerCube localMap;uniform float localMix;uniform vec3 localOrigin; uniform vec3 faceOrigins[6];\n" +
          shader.fragmentShader.replace(
            "#include <opaque_fragment>",
            `
         if(localMix>0.){
         vec3 coatN=normal;
         #ifdef USE_CLEARCOAT
            coatN=clearcoatNormal;
         #endif
         vec3 eyeVector=normalize(vViewPosition);
         vec3 screenRay=reflect(-eyeVector,coatN);
         vec3 directionWorld=inverseTransformDirection(screenRay,viewMatrix);
         // Project the shell onto a finite roadside enclosure. Nearby posts
         // move across the glass with the viewer. Sky rays stay at infinity.
         vec3 relative=cameraPosition-localOrigin-transpose(mat3(viewMatrix))*vViewPosition;
         float dist2=dot(relative,relative);
         float nearCar=1.-smoothstep(10.,96.,dist2);
         float horizonWeight=1.-smoothstep(.12,.79,directionWorld.y);
         float radius=mix(38.,13.,horizonWeight);
         float along=dot(relative,directionWorld);
         float reach=sqrt(max(.01,radius*radius-dist2+along*along))-along;
         vec3 enclosure=relative+max(reach,.01)*directionWorld;
         vec3 axis=abs(enclosure);
         float dominant=max(axis.x,max(axis.y,axis.z));
         vec3 weights=smoothstep(vec3(.74*dominant),vec3(dominant+.0001),axis);
         weights/=max(.0001,weights.x+weights.y+weights.z);
         vec3 stamp=weights.x*(enclosure.x>0.?faceOrigins[0]:faceOrigins[1])
                   +weights.y*(enclosure.y>0.?faceOrigins[2]:faceOrigins[3])
                   +weights.z*(enclosure.z>0.?faceOrigins[4]:faceOrigins[5]);
         vec3 lag=localOrigin-stamp;
         float slip=dot(lag,lag);
         vec3 corrected=normalize(enclosure+lag*inversesqrt(1.+.056*slip));
         ${
           tablet
             ? `directionWorld=normalize(mix(directionWorld,corrected,nearCar*horizonWeight));`
             : `
         // Perspective depth is measured along the cube face axis. Turn
         // it into a radial distance before projecting the specular ray.
         if(nearCar>.001){
           vec3 origin=relative+lag;
           vec3 ray=corrected;
           float trust=1.;
           for(int k=0;k<2;k++){
             float depth=textureLod(wfProbeDepth,ray,0.).r;
             float viewDepth=35./(125.-124.72*depth);
             vec3 axisSize=abs(ray);
             float hit=viewDepth/max(axisSize.x,max(axisSize.y,axisSize.z));
             float travel=dot(ray*hit-origin,directionWorld);
             trust=min(trust,smoothstep(.1,1.6,travel)*(1.-smoothstep(74.,120.,viewDepth)));
             vec3 nextRay=normalize(origin+directionWorld*max(.05,travel));
             trust*=smoothstep(.63,.94,dot(nextRay,ray));
             ray=nextRay;
           }
           float confidence=trust*(1.-smoothstep(12.,144.,slip));
           // A missed depth intersection at a post edge should return to
           // the local enclosure, not jump to the infinitely distant sky.
           vec3 fallback=mix(directionWorld,corrected,.76*horizonWeight);
           directionWorld=normalize(mix(directionWorld,mix(fallback,ray,confidence),nearCar));
         }`
         }
         float fr=pow(1.-clamp(dot(coatN,eyeVector),0.,1.),5.);
         // Filter the cubemap footprint on curved panels and narrow trim.
         float freshness=1.-.62*horizonWeight*smoothstep(12.,176.,slip);
         float blend=localMix*freshness*(.66+.34*nearCar)*(1.-.9*max(scorch,max(rupture,splinters)));
         float level=${material === glass ? ".07+1.7*wearGlass" : ".16+2.1*damage+1.6*mud"};
${
  high
    ? `         // Curved highlights often cover several texels along one axis,
         // but only a fraction of a texel across the panel crease.
         vec3 du=dFdx(directionWorld),dv=dFdy(directionWorld);
         float pixels=.5*float(textureSize(localMap,0).x);
         float major=max(length(du),length(dv))*pixels;
         float minor=length(cross(du,dv))*pixels*pixels/max(.001,major);
         float floorLod=level+1.08*(1.-nearCar);
         vec3 probeColor;
         if(nearCar>.8 && major>1.7*max(exp2(floorLod),minor)){
           vec3 wide=dot(du,du)>dot(dv,dv)?du:dv;
           float lod=max(floorLod,log2(max(major*.48,minor)));
           probeColor=.5*(textureLod(localMap,directionWorld-wide*.26,lod).rgb
                          +textureLod(localMap,directionWorld+wide*.26,lod).rgb);
         }else probeColor=textureLod(localMap,directionWorld,max(floorLod,log2(max(1.,major)))).rgb;`
    : `vec3 spread=max(abs(dFdx(directionWorld)),abs(dFdy(directionWorld)));
float footprint=max(max(spread.x,spread.y),spread.z)*float(textureSize(localMap,0).x)*.5;
         vec3 probeColor=textureLod(localMap,directionWorld,max(level+1.08*(1.-nearCar),log2(max(footprint,1.)))).rgb;`
}
         // Preserve a neutral specular highlight while retaining reflected
         // colour in the shadows. A hard per-channel clamp turns sunlit
         // rock and cloud edges into identical white bands.
         float probePeak=max(probeColor.r,max(probeColor.g,probeColor.b));
         float knee=max(0.,probePeak-1.32);
         probeColor*=min(1.,(1.32+2.68*knee/(2.68+knee))/max(probePeak,.001));
         ${
           mirror
             ? `
         vec4 nearHit=wfMirror(relative+localOrigin,inverseTransformDirection(screenRay,viewMatrix),level);
         // A dark underside screens the bright sky even over metallic paint.
         vec3 bounce=textureLod(localMap,vec3(.01,-1.,.01),4.).rgb;
         vec3 fittingLight=nearHit.rgb*(.18+.74*bounce)+.09*bounce;
         probeColor=mix(probeColor,fittingLight,nearHit.a);`
             : ""
         }
         ${
           material === glass
             ? `float clarity=(1.-.32*band)*(1.-.65*splinters)*(1.-.92*seal);
                // Soft film tint deepens toward the roof seal.
                vec3 film=mix(vec3(.72,.88,.97),vec3(.41,.61,.74),smoothstep(.69,.98,height));
                // The outer surface reflects daylight before it reaches
                // the tinted interlayer. Keep grazing reflections neutral.
                film=mix(film,vec3(.97,.985,1.),.19+.81*fresnel);
                float reflectance=.096+.6*fresnel+.30*fr;
                // A steep pane shows more cabin than sky. The bright
                // reflection attenuates the transmitted view underneath.
                vec3 laminate=outgoingLight*(.72-.5*reflectance)+probeColor*film*reflectance*clarity;
                outgoingLight=mix(outgoingLight,laminate,blend);
                diffuseColor.a=mix(diffuseColor.a,1.,blend*clarity*fresnel);`
             : high
               ? `// The sky convolution is still used for illumination. Substitute the
                // local reflection once, at distinct clear and pigmented widths.
                float intact=clamp((1.-damage*.78)*(1.-.96*mud)*(1.-rupture),0.,1.);
                float varnish=material.clearcoat*intact;
                vec3 varnishF=Fcc*varnish;
                vec3 transmittance=vec3(1.)-varnishF;
                // The pigment cannot resolve finer detail than the
                // projected pixel footprint, even at a sharp crease.
                float footprint=max(major*.48,minor);
                float underLod=clamp(log2(max(footprint,pixels*max(.005,roughnessFactor*roughnessFactor)*1.18)),.6,5.9);
                // The metallic base sees the unbroken painted panel under
                // the water. Only the lacquer sees the raised bead normal.
                vec3 substrate=inverseTransformDirection(reflect(-eyeVector,normal),viewMatrix);
                vec3 baseRay=mix(directionWorld,substrate,rain*.93);
                vec3 wideReflection=textureLod(localMap,baseRay,underLod).rgb;
                ${mirror ? "wideReflection=mix(wideReflection,fittingLight,nearHit.a*.69);" : ""}
                vec3 pigmentF=mix(vec3(.04),diffuseColor.rgb,metalnessFactor);
                vec3 baseF=mix(pigmentF,vec3(1.),fr*.84);
                // Compensate for the compressed highlight range in the captured
                // sky and keep the edge reflection neutral over dark paint.
                float brightSky=smoothstep(.55,1.7,max(probeColor.r,probeColor.g));
                // Mid-grey sky must not veil the pigment; clouds, sun and the
                // horizon stay as crisp shapes on top of it.
                float coatReturn=mix(.72+.38*fr,1.47+.24*polishBand,brightSky);
                vec3 localCoat=probeColor*varnishF*coatReturn;
                // Recover contrast on BOTH sides of the reflected skyline.
                // The narrow lobe sees a dark rail against the bright sky
                // even when the metallic base integrates them together.
                vec3 contour=probeColor-wideReflection;
                float edgeDetail=(.18+.17*fr+.1*rain)*polishBand*varnish;
                localCoat=max(vec3(0.),localCoat+contour*edgeDetail);
                float roadSide=1.-smoothstep(-.18,.14,directionWorld.y);
                vec3 baseReturn=wideReflection*(.45+.18*polishBand);
                baseReturn*=1.-.24*roadSide;
                vec3 localBase=baseReturn*baseF*transmittance*transmittance;
                vec3 oldSky=clearcoatSpecularIndirect*varnish+reflectedLight.indirectSpecular*transmittance;
                float strength=blend*intact*(.54+.45*nearCar);
                outgoingLight=max(vec3(0.),outgoingLight-strength*min(outgoingLight*.72,oldSky*.92));
                // Strong edge reflections screen the pigment rather than
                // adding a second complete layer of illumination on top.
                outgoingLight*=1.-strength*varnish*(.095+.34*fr);
                outgoingLight+=strength*(localCoat+localBase);`
               : `// Replace the broad sky reflection by local radiance, leaving
                // the direct sun and light from the pigmented base intact.
                float clear=(.066+fr*.934+.038*rain)*(1.-damage*.78)*(1.-.91*mud);
                float lightBreak=smoothstep(.22,1.12,max(probeColor.r,probeColor.g));
                vec3 reflected=probeColor*(.82+.91*lightBreak);
                vec3 pigment=mix(vec3(1.),sqrt(max(vec3(0.),diffuseColor.rgb)),metalnessFactor);
                vec3 specular=reflected*(clear+pigment*.124*polishBand);
                vec3 shelter=min(outgoingLight,reflectedLight.indirectSpecular*.64);
                float incidence=1.-clamp(dot(coatN,eyeVector),0.,1.);
                float coat=polishBand*(1.-mud)*(1.-damage);
                float gloss=coat*(.053+.22*incidence*incidence);
                outgoingLight+=blend*(specular+gloss*(reflected-outgoingLight)-shelter);`
         }
         }
         #include <opaque_fragment>
       `,
          );
      };
    }
  }
  const initial = [0, 1, 2, 3, 4, 5],
    moving = [0, 4, 1, 5, 2, 0, 4, 1, 5, 3];
  let frame = 0;
  const last = new T.Vector3();
  const restore = [];
  let captureCredit = 0;
  function capture(pos, frequency, dt = 1 / 60, mainCamera, busy = false) {
    origin.copy(pos);
    equipment?.update();
    if (!frequency) {
      weight.value = 0;
      frame = 0;
      captureCredit = 0;
      return;
    }
    // Cap reflection work independently of refresh rate. Always populate
    // the first two complete probes immediately, including on a static grid.
    if (frame >= 12) {
      // Accumulate fractions of a face so a rate change cannot queue a
      // burst. Never attempt to catch up on frames missed during a stall.
      // Skip optional work on a late frame without erasing the last
      // complete image. Never queue missed faces for the next frame.
      if (busy) return;
      captureCredit += Math.min(1, dt * frequency);
      if (captureCredit < 1 - 1e-5) return;
      captureCredit = Math.max(0, captureCredit - 1);
    }
    // Refresh slowly at a standstill. Keep moving foliage and clouds in the glass.
    if (frame >= 12 && pos.distanceToSquared(last) < 0.0016 && ++idle % 5 !== 0)
      return;
    last.copy(pos);
    probe.position.copy(pos);
    probe.updateMatrixWorld(true);
    // At speed, spend four out of five captures on the horizon. The roof
    // and ground still refresh once per ten faces. Keep startup complete.
    const cycle = high && frame >= 12 ? moving : initial;
    const step = (frame < 12 ? frame : frame - 12) % cycle.length;
    const side = cycle[step];
    const view = probe.children[side];
    const restoreRanges = mainCamera
      ? land.cull(mainCamera, gl.shadowMap.enabled, view)
      : undefined;
    const update = gl.shadowMap.autoUpdate;
    gl.shadowMap.autoUpdate = false;
    try {
      for (const mesh of simplified) {
        if (
          !mesh.parent.visible ||
          !mesh.visible ||
          mesh.geometry === mesh.userData.lod.far
        )
          continue;
        restore.push([mesh, mesh.geometry]);
        mesh.geometry = mesh.userData.lod.far;
      }
      // One face per frame. Refresh the mip chain after each sweep.
      target.texture.mipmapsAutoUpdate =
        cycle === moving ? step % 5 === 4 : step === 5;
      gl.setRenderTarget(target, side);
      gl.render(scene, view);
      frame++;
      faces[side].copy(pos);
      weight.value = Math.min(1, Math.max(0, frame - 5) * 0.17);
    } finally {
      restoreRanges?.();
      for (const [mesh, geometry] of restore) mesh.geometry = geometry;
      restore.length = 0;
      gl.setRenderTarget(null);
      gl.shadowMap.autoUpdate = update;
    }
    return true;
  }
  let idle = 0;
  return {
    capture,
    texture: target.texture,
    weight,
    dispose: () => {
      equipment?.dispose();
      target.dispose();
    },
  };
}
