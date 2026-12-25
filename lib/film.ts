/**
 * The hero film, described in source frames (30fps, 680 frames).
 * `focal` is the horizontal centre of the action in the 1920px frame and drives cropping on narrow screens.
 * `cropX` is the left edge of the 810px wide native crop used for the portrait frame set.
 * `skip` leaves out source frames at the head of a shot: the film has a pure white frame at 90 and at 300,
 * which reads as a flash in playback but as a blank screen when scrolling stops on it.
 * `weight` is how much scroll distance a shot receives.
 */
type Shot = { start: number; skip?: number; focal: number; cropX: number; weight: number };
export const shots: Shot[] = [
  { start: 0, focal: 1090, cropX: 685, weight: 1.3 },
  { start: 90, skip: 1, focal: 700, cropX: 355, weight: 1.1 },
  { start: 211, focal: 1080, cropX: 675, weight: 0.9 },
  { start: 300, skip: 1, focal: 1060, cropX: 655, weight: 1.15 },
  { start: 421, focal: 1020, cropX: 615, weight: 0.9 },
  { start: 481, focal: 800, cropX: 395, weight: 0.85 },
  { start: 525, focal: 1000, cropX: 515, weight: 1 },
  { start: 615, focal: 1120, cropX: 715, weight: 1 },
];

export const TOTAL = 680;
export const SRC_W = 1920;
export const SRC_H = 1080;
export const CROP_W = 810;
/** First and last usable source frame of a shot. */
export const shotStart = (k: number) => shots[k].start + (shots[k].skip ?? 0);
export const shotEnd = (k: number) => (shots[k + 1]?.start ?? TOTAL) - 1;

const totalWeight = shots.reduce((s, x) => s + x.weight, 0);
/** Film progress (0 to 1) at which each shot begins, plus a final 1. */
export const marks: number[] = shots.reduce<number[]>((acc, s) => [...acc, acc[acc.length - 1] + s.weight / totalWeight], [0]);
marks[marks.length - 1] = 1;

/** Maps film progress to a shot and source frame. */
export function locate(p: number) {
  let k = 0;
  while (k < shots.length - 1 && p >= marks[k + 1]) k++;
  const t = Math.min(1, Math.max(0, (p - marks[k]) / (marks[k + 1] - marks[k])));
  const from = shotStart(k);
  return { shot: k, frame: from + (shotEnd(k) - from) * t };
}

/** Cover-fit that keeps the shot's focal point in view. Returns the visible source rectangle. */
export function coverRect(w: number, h: number, shot: number, portrait: boolean) {
  const srcW = portrait ? CROP_W : SRC_W;
  const off = portrait ? shots[shot].cropX : 0;
  const scale = Math.max(w / srcW, h / SRC_H);
  const vw = w / scale;
  const vh = h / scale;
  const x = Math.min(Math.max(shots[shot].focal - vw / 2, off), off + srcW - vw) - off;
  return { x, y: (SRC_H - vh) * 0.42, vw, vh };
}
