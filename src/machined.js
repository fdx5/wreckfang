// The metal reads the same local capture as the paint. The receiver,
// rotary cluster and roof rack each have their own stable local frame.
export function machined(material, probe, heat = null) {
  const compile = material.onBeforeCompile,
    key = material.customProgramCacheKey();
  material.customProgramCacheKey = () =>
    key + "-machine" + (heat ? "-hot" : "");
  material.onBeforeCompile = (s, renderer) => {
    compile(s, renderer);
    s.uniforms.shopMirror = { value: probe.texture };
    s.uniforms.shopMix = probe.weight;
    if (heat) s.uniforms.barrelHeat = heat;
    s.vertexShader =
      "varying vec3 toolPoint;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\ntoolPoint=position;",
      );
    s.fragmentShader =
      `
      varying vec3 toolPoint;
      uniform samplerCube shopMirror;
      uniform float shopMix;
      ${heat ? "uniform float barrelHeat;" : ""}
    ` +
      s.fragmentShader
        .replace(
          "#include <normal_fragment_begin>",
          `
      #include <normal_fragment_begin>
      // Circumferential brushing on the barrel, longitudinal grain on flats.
      vec3 pTool=toolPoint;
      vec2 lathe=vec2(pTool.z*236.,(pTool.y+.42*pTool.x)*314.);
      vec2 footprintTool=fwidth(lathe);
      vec2 fadeTool=1.-smoothstep(vec2(.14),vec2(.68),footprintTool);
      vec2 grainTool=sin(6.283185*lathe+sin(lathe.yx*.07))*fadeTool;
      float baseTool=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));
      float rawTool=smoothstep(.04,.39,baseTool);
      float cutTool=grainTool.x*.61+grainTool.y*.39;
      float temper=smoothstep(.84,.995,-pTool.z);
      ${
        heat
          ? `
      metalnessFactor=.43+.48*rawTool;
      roughnessFactor=.382-.194*rawTool;
      float blueing=smoothstep(.67,.85,-pTool.z)*(1.-smoothstep(.975,1.007,-pTool.z));
      diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.53,.66,1.12),vec3(1.18,.77,.49),.5+.5*sin(pTool.z*47.)),blueing*.67);
      `
          : ""
      }
      roughnessFactor=clamp(roughnessFactor+cutTool*.092,.135,.61);
      diffuseColor.rgb*=1.+cutTool*.12;
      vec3 tangentTool=cross(normal,mat3(viewMatrix)*vec3(.24,.4,.88));
      normal=normalize(normal+tangentTool*(.024*cutTool));
    `,
        )
        .replace(
          "#include <opaque_fragment>",
          `
      {
        vec3 viewTool=normalize(vViewPosition);
        float edgeTool=pow(1.-abs(dot(viewTool,normal)),4.);
        vec3 dirTool=inverseTransformDirection(reflect(-viewTool,normal),viewMatrix);
        float mipTool=clamp(.4+roughnessFactor*5.,1.,3.8);
        vec3 envTool=min(textureLod(shopMirror,dirTool,mipTool).rgb,vec3(5.));
        vec3 sheenTool=mix(vec3(.075),sqrt(max(diffuseColor.rgb,vec3(.003))),metalnessFactor);
        outgoingLight+=envTool*(.24*sheenTool+.15*edgeTool)*shopMix;
        ${
          heat
            ? `
        float hotTool=smoothstep(.46,1.,barrelHeat);
        outgoingLight+=vec3(1.,.113,.009)*hotTool*temper*(.076+.74*(1.-rawTool));
        `
            : ""
        }
      }
      #include <opaque_fragment>
    `,
        );
  };
  return material;
}
