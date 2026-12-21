// Both the drive HUD and the physical gantry use elapsed race seconds.
export function startPhase(t) {
  if (t < 0) return t >= -1 ? 3 : t >= -2 ? 2 : t >= -3 ? 1 : 0;
  return t < 2.5 ? 4 : 0;
}

export function timingFace(text, texture, trim) {
  return texture(1536, 192, (c) => {
    c.scale(1.5, 1.5);
    const metal = c.createLinearGradient(0, 0, 0, 128);
    metal.addColorStop(0, "#31373d");
    metal.addColorStop(0.14, "#171b21");
    metal.addColorStop(0.81, "#111619");
    metal.addColorStop(1, "#080c0e");
    c.fillStyle = metal;
    c.fillRect(0, 0, 1024, 128);
    for (const u of [0, 896]) {
      for (let i = 0; i < 5; i++)
        for (let j = 0; j < 5; j++) {
          c.fillStyle = (i + j) % 2 ? "#151c22" : "#e9e7e1";
          c.fillRect(u + 4 + i * 24, 4 + j * 24, 24, 24);
        }
    }
    for (const x of [141, 675]) {
      c.fillStyle = "#070a0c";
      c.fillRect(x, 21, 208, 86);
      c.fillStyle = "#494e51";
      c.fillRect(x, 17, 208, 4);
      c.fillStyle = "#212932";
      c.fillRect(x, 107, 208, 3);
      for (const k of [0, 1, 2]) {
        const x0 = x + 40 + 64 * k;
        const lens = c.createRadialGradient(x0, 54, 0, x0, 64, 30);
        lens.addColorStop(0, "#3a3231");
        lens.addColorStop(0.72, "#18191c");
        lens.addColorStop(0.84, "#0f1215");
        lens.addColorStop(0.91, "#555a5f");
        lens.addColorStop(1, "#101316");
        c.fillStyle = lens;
        c.beginPath();
        c.arc(x0, 64, 30, 0, Math.PI * 2);
        c.fill();
      }
      for (const u of [x + 5, x + 203])
        for (const v of [27, 100]) {
          c.fillStyle = "#a8acad";
          c.fillRect(u - 1, v - 1, 3, 3);
        }
    }
    c.fillStyle = trim;
    for (const x of [361, 657]) c.fillRect(x, 14, 6, 100);
    c.font = "italic 90px Anton,Impact,sans-serif";
    c.textAlign = "center";
    c.fillStyle = "#faf7ee";
    c.fillText(text, 505, 102, 244);
  });
}

export function timingLights(panel) {
  const phase = { value: 0 };
  panel.customProgramCacheKey = () => "timing-lenses";
  panel.onBeforeCompile = (s) => {
    s.uniforms.startPhase = phase;
    s.fragmentShader =
      "uniform float startPhase;\n" +
      s.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
    vec2 board=vMapUv*vec2(1024.,128.);
    float x=board.x-step(512.,board.x)*534.-181.;
    float lamp=clamp(floor(x/64.+.5),0.,2.);
    vec2 local=vec2(x-lamp*64.,board.y-64.);
    float radius=length(local);
    float green=step(3.5,startPhase);
    float on=step(lamp+.5,startPhase);
    vec3 signal=mix(vec3(1.,.018,.003),vec3(.004,1.,.24),green);
    float lens=1.-smoothstep(21.,24.,radius);
    float aa=1.-smoothstep(.76,3.5,length(fwidth(board)));
    vec2 dotUV=fract(board/5.)-.5;
    float led=1.-smoothstep(.22,.41,length(dotUV));
    float pulse=lens*(2.87+aa*(led-.28)*1.96)+.67*exp(-.0021*radius*radius);
    float type=step(369.,board.x)*step(board.x,654.);
    outgoingLight+=on*signal*pulse+type*diffuseColor.rgb*.43;
    #include <opaque_fragment>`,
      );
  };
  return phase;
}
