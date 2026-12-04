/** The visible glass in the existing 1536 × 1024 illustration. */
export const SCREEN = { left: 0.374, top: 0.108, width: 0.2, height: 0.245 };
export const INTRO = {
  boot: 3600,
  reveal: 1200,
  hold: 1300,
  travel: 4800,
  landing: 600,
};
export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
export function smoothstep(start: number, end: number, value: number) {
  const t = clamp01((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}
export function cameraFrame(
  viewWidth: number,
  viewHeight: number,
  progress: number,
) {
  const vw = Math.max(1, viewWidth),
    vh = Math.max(1, viewHeight);
  const mobile = vw <= 760;
  const width = Math.min(
    vw * (mobile ? 1.2 : 0.8),
    vh * (mobile ? 0.88 : 1.02),
    940,
  );
  const height = (width * 2) / 3;
  const glassWidth = width * SCREEN.width,
    glassHeight = height * SCREEN.height;
  const fit = Math.min(glassWidth / vw, glassHeight / vh);
  const endScale = 1.18 / fit;
  const eased = smoothstep(0, 1, progress);
  // Exponential magnification produces a dolly instead of a linear CSS zoom.
  const scale = Math.exp(Math.log(endScale) * eased);
  const cx = vw * 0.5;
  const cy =
    vh * ((mobile ? 0.6 : 0.575) + (0.5 - (mobile ? 0.6 : 0.575)) * eased);
  const pivotX = width * (SCREEN.left + SCREEN.width / 2);
  const pivotY = height * (SCREEN.top + SCREEN.height / 2);
  return {
    width,
    height,
    scale,
    x: cx - pivotX * scale,
    y: cy - pivotY * scale,
    glassWidth,
    glassHeight,
    cx,
    cy,
    // The page reaches its real size before the bezel exits. It doesn't jump
    // in size when we hand over to the identical, live About section.
    pageScale: Math.min(fit, 1 / scale),
    pageOpacity: smoothstep(0.65, 0.83, progress),
    lightOpacity:
      smoothstep(0.03, 0.46, progress) * (1 - smoothstep(0.67, 0.84, progress)),
    helloOpacity: 1 - smoothstep(0.02, 0.28, progress),
  };
}
