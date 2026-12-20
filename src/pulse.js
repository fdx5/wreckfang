// Single-cycle sweeps are integrated in seconds, including at 44.1 kHz.
// Render once on audio unlock; the game only starts cached buffer sources.
export function pulseBuffers(context) {
  const { sin, exp, tanh, PI } = Math;
  const tau = PI * 2;
  let seed = 0x5184;
  function render(duration, voice) {
    const rate = context.sampleRate;
    const buffer = context.createBuffer(1, Math.round(rate * duration), rate);
    const out = buffer.getChannelData(0);
    let low = 0,
      mid = 0;
    const a = 1 - exp((-tau * 410) / rate),
      b = 1 - exp((-tau * 3100) / rate);
    for (let i = 0; i < out.length; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const noise = seed / 2147483648 - 1;
      low += (noise - low) * a;
      mid += (noise - mid) * b;
      const t = i / rate;
      out[i] =
        0.91 *
        tanh(voice(t, low, mid - low, noise - mid)) *
        (1 - exp(-t * 2600)) *
        Math.min(1, (out.length - 1 - i) / 96);
    }
    return buffer;
  }
  const sweep = (t, base, fall, k) =>
    tau * (base * t + (fall * (1 - exp(-k * t))) / k);
  const pulseLaunch = render(0.31, (t, low, mid, high) => {
    // Pitched pressure wave with harmonics that survive small speakers.
    const phase = sweep(t, 73, 233, 68);
    const kick =
      (1.36 * sin(phase) +
        0.54 * sin(phase * 2.01) +
        0.34 * sin(phase * 3.013)) *
      exp(-t * 21);
    const arc = sweep(t, 302, 1770, 39);
    const coil =
      sin(arc + 1.31 * sin(arc * 0.49) * exp(-t * 22)) + 0.44 * sin(arc * 1.51);
    const snap = (high * 0.92 + mid * 1.42) * exp(-t * 147);
    return (
      kick +
      coil * 0.68 * exp(-t * 31) +
      snap +
      (low * 3.8 + mid * 0.74) * exp(-t * 19)
    );
  });
  const pulseTail = render(0.54, (t, low, mid) => {
    const p = sweep(t, 53, 68, 26);
    const ring = sin(p) + 0.38 * sin(2.02 * p) + 0.23 * sin(3.06 * p);
    return (
      (1 - exp(-t * 89)) *
      ((ring + low * 1.83) * exp(-t * 9) + mid * 0.57 * exp(-t * 15))
    );
  });
  const pulseImpact = render(0.26, (t, low, mid, high) => {
    const p = sweep(t, 123, 328, 69);
    const hit = 1.26 * sin(p) + 0.59 * sin(p * 2.04) + 1.38 * mid;
    const crack =
      sin(tau * 1743 * t + 0.8 * high) + 0.7 * sin(tau * 2749 * t) + high;
    return (hit + low * 2.7) * exp(-t * 24) + crack * 0.61 * exp(-t * 67);
  });
  // Rail discharge. The pressure front falls into a chest-level thump.
  // Saturated overtones carry its weight on speakers with little sub-bass.
  const railLaunch = render(0.82, (t, low, mid, high) => {
    const body = sweep(t, 54, 182, 53);
    const piston =
      sin(body) + 0.59 * sin(body * 2.008) + 0.38 * sin(body * 3.03);
    const snap =
      (1.84 * mid + 0.53 * high + 1.16 * sin(sweep(t, 351, 1950, 158))) *
      exp(-t * 103);
    const returnTime = Math.max(0, t - 0.042);
    const recoil =
      (1 - exp(-returnTime * 290)) *
      exp(-returnTime * 34) *
      (sin(sweep(returnTime, 143, 338, 75)) + 1.49 * mid);
    return (
      snap +
      piston * 1.45 * exp(-t * 12) +
      0.81 * recoil +
      (low * 5.8 + mid * 1.13) * exp(-t * 12.8) +
      low * 1.74 * exp(-t * 5.4)
    );
  });
  const railEcho = render(1.24, (t, low, mid) => {
    const surge = (1 - exp(-t * 57)) * exp(-t * 4.7);
    const boom = sin(sweep(t, 41, 49, 13)) + 0.41 * sin(tau * 91 * t);
    return (
      surge * (0.72 * boom + 4.9 * low + mid * 0.63) * (1 + 0.21 * sin(t * 49))
    );
  });
  const railImpact = render(0.43, (t, low, mid, high) => {
    const dent = sweep(t, 86, 402, 67);
    const shear =
      sin(tau * 417 * t + 0.68 * mid) + 0.49 * sin(tau * 751 * t) + 0.32 * high;
    return (
      (1.42 * sin(dent) + 4.65 * low + 1.82 * mid) * exp(-t * 17) +
      shear * 0.86 * exp(-t * 31)
    );
  });
  return {
    pulseLaunch,
    pulseTail,
    pulseImpact,
    railLaunch,
    railEcho,
    railImpact,
  };
}
