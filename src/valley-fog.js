export function valleyFog(s, position = "place") {
  // The valley fills with haze first. Avoid flattening high sunlit
  // ridges into a single fog colour against a darker cloud deck.
  s.fragmentShader = s.fragmentShader.replace(
    "#include <fog_fragment>",
    `
    #ifdef USE_FOG
      float altitude=smoothstep(7.,83.,${position}.y-cameraPosition.y);
      float opticalDepth=vFogDepth*fogDensity*(.82-.38*altitude);
      float hazeAmount=(1.-exp(-opticalDepth*opticalDepth))*(.86-.38*altitude);
      vec3 mistTint=fogColor*mix(vec3(.91,.94,.98),vec3(.37,.45,.53),altitude);
      gl_FragColor.rgb=mix(gl_FragColor.rgb,mistTint,hazeAmount);
    #endif
    `,
  );
}
