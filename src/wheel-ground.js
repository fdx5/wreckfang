import * as T from "three";

const tyre = new T.Vector3(),
  chassisUp = new T.Vector3();
// Height of the road under one wheel, in the frame of the chassis.
export function wheelGround(track, obj, frame, pose, wheel) {
  tyre.set(wheel.x, 0, wheel.z).applyQuaternion(obj.quaternion);
  chassisUp.set(0, 1, 0).applyQuaternion(obj.quaternion);
  const contact = track.point(
    pose.s + tyre.dot(frame.f),
    pose.x + tyre.dot(frame.r),
  );
  return Math.max(
    -0.3,
    Math.min(0.3, contact.sub(obj.position).dot(chassisUp)),
  );
}
