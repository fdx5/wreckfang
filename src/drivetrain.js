// Redline road speed in each gear, relative to the chassis' nominal top
// speed. Hold downshifts below the matching upshift point to avoid hunting.
const ratios = [0.214, 0.348, 0.487, 0.643, 0.812, 1.08];
export function gearbox(car, dt) {
  const ratio = car.v / car.top;
  let gear = car.gear;
  if (!car.shift) {
    while (gear < 6 && ratio >= ratios[gear - 1]) gear++;
    while (gear > 1 && ratio < ratios[gear - 2] * 0.88) gear--;
  }
  const direction = Math.sign(gear - car.gear);
  if (direction) {
    car.gear = gear;
    car.shift = 0.19;
    car.upswing = direction > 0;
  }
  const idle = 0.115;
  const target = Math.min(
    1,
    Math.max(idle + 0.14 * car.throttle, ratio / ratios[gear - 1]) +
      0.035 * car.scrub,
  );
  car.rev += (target - car.rev) * -Math.expm1(-dt * (car.shift ? 19 : 28));
  return direction;
}

// A short torque handoff followed by clutch take-up. The two lobes balance
// over a completed shift, preserving the original full throttle pace.
export function traction(car) {
  const progress = 1 - car.shift / 0.19;
  const transfer =
    car.shift && car.upswing ? 1 - 0.22 * Math.sin(progress * Math.PI * 2) : 1;
  return (0.84 + 0.16 * car.throttle) * transfer;
}
