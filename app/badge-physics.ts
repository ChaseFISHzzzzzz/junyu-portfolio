export type BadgeMotion = {
  x: number;
  y: number;
  angle: number;
  vx: number;
  vy: number;
  va: number;
};
export const restingBadge = (): BadgeMotion => ({
  x: 0,
  y: 0,
  angle: 0,
  vx: 0,
  vy: 0,
  va: 0,
});
export const clamp = (value: number, low: number, high: number) =>
  Math.min(high, Math.max(low, value));
export function constrainPull(x: number, y: number) {
  return { x: clamp(x, -90, 90), y: clamp(y, -25, 90) };
}
export function stepBadge(
  m: BadgeMotion,
  seconds: number,
  target: { x: number; y: number; angle: number },
  held = false,
): BadgeMotion {
  const next = { ...m };
  const dt = Math.min(Math.max(seconds, 0), 0.05);
  const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
  const h = dt / steps;
  const stiffness = held ? 440 : 62;
  const damping = held ? 35 : 9;
  for (let i = 0; i < steps; i++) {
    next.vx += ((target.x - next.x) * stiffness - next.vx * damping) * h;
    next.vy += ((target.y - next.y) * stiffness - next.vy * damping) * h;
    next.va +=
      ((target.angle - next.angle) * (held ? 180 : 48) -
        next.va * (held ? 20 : 6)) *
      h;
    next.x = clamp(next.x + next.vx * h, -115, 115);
    next.y = clamp(next.y + next.vy * h, -35, 115);
    next.angle = clamp(next.angle + next.va * h, -20, 20);
  }
  return next;
}
export function badgeAtRest(m: BadgeMotion) {
  return (
    Math.abs(m.x) + Math.abs(m.y) + Math.abs(m.angle) < 0.05 &&
    Math.abs(m.vx) + Math.abs(m.vy) + Math.abs(m.va) < 0.2
  );
}
// Keep the visible holder, rather than its transparent image box, inside the viewport.
export function fitBadge(
  m: BadgeMotion,
  left: number,
  right: number,
): BadgeMotion {
  let angle = m.angle;
  const extent = (a: number) => {
    const theta = ((a - 3) * Math.PI) / 180;
    const points = [-165.76, 165.76].flatMap((x) =>
      [191.856, 655.536].map((y) => x * Math.cos(theta) - y * Math.sin(theta)),
    );
    return { low: Math.min(...points), high: Math.max(...points) };
  };
  let bounds = extent(angle);
  for (let i = 0; bounds.high - bounds.low > right - left && i < 20; i++) {
    angle = 3 + (angle - 3) * 0.75;
    bounds = extent(angle);
  }
  const x = clamp(m.x, left - 200 - bounds.low, right - 200 - bounds.high);
  return {
    ...m,
    x,
    angle,
    vx: x === m.x ? m.vx : 0,
    va: angle === m.angle ? m.va : 0,
  };
}
export function strapPath(m: BadgeMotion) {
  const x = 200 + m.x,
    y = 27.75 + m.y;
  return `M 200 -150 C ${200 + m.x * 0.1} -90 ${x - m.x * 0.22} ${y - 45} ${x} ${y}`;
}
