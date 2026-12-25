type Options = {
  base: string;
  count: number;
  /** Frames that must stay decoded: the first frame of each shot. */
  anchors: number[];
  /** False for frames that belong to no shot and are not shipped. */
  has: (i: number) => boolean;
  /** Spacing of the first loading pass, which makes the whole film scrubbable quickly. */
  coarse: number;
  /** Decoded frames held either side of the playhead. */
  keep: number;
  /** Frames fetched ahead of the playhead. */
  ahead: number;
  parallel: number;
  onReady: () => void;
};

/**
 * Streams a numbered image sequence. Compressed files are cached, but only a small
 * window around the playhead is held decoded, so memory stays flat on phones.
 */
export class FrameSequence {
  private blobs = new Map<number, Blob>();
  private bitmaps = new Map<number, ImageBitmap>();
  private loading = new Set<number>();
  private decoding = new Set<number>();
  private failures = new Map<number, number>();
  private first: number[];
  private anchorSet: Set<number>;
  private abort = new AbortController();
  private head = 0;
  private dir = 1;
  private running = false;

  constructor(private o: Options) {
    this.anchorSet = new Set(o.anchors);
    const coarse: number[] = [];
    for (let i = 0; i < o.count; i += o.coarse) coarse.push(i);
    this.first = [...new Set([...o.anchors, ...coarse])];
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.pump();
  }

  destroy() {
    this.running = false;
    this.abort.abort();
    this.bitmaps.forEach((b) => b.close());
    this.bitmaps.clear();
    this.blobs.clear();
  }

  seek(frame: number) {
    const next = Math.round(frame);
    if (next === this.head) return;
    this.dir = next > this.head ? 1 : -1;
    this.head = next;
    this.pump();
    this.decode();
  }

  get(i: number) {
    return this.bitmaps.get(i);
  }

  /** Closest decoded frame inside one shot, so a gap never flashes a different scene. */
  nearest(i: number, lo: number, hi: number) {
    for (let d = 0; d <= hi - lo; d++) {
      const a = i - d >= lo ? this.bitmaps.get(i - d) : undefined;
      if (a) return a;
      const b = i + d <= hi ? this.bitmaps.get(i + d) : undefined;
      if (b) return b;
    }
    return undefined;
  }

  private wanted(i: number) {
    return i >= 0 && i < this.o.count && this.o.has(i) && !this.blobs.has(i) && !this.loading.has(i) && (this.failures.get(i) ?? 0) < 3;
  }

  private next() {
    for (let d = 0; d <= 6; d++) if (this.wanted(this.head + d * this.dir)) return this.head + d * this.dir;
    for (const i of this.first) if (this.wanted(i)) return i;
    for (let d = 0; d <= this.o.ahead; d++) {
      if (this.wanted(this.head + d * this.dir)) return this.head + d * this.dir;
      if (d < this.o.ahead / 2 && this.wanted(this.head - d * this.dir)) return this.head - d * this.dir;
    }
    return null;
  }

  private pump() {
    if (!this.running) return;
    while (this.loading.size < this.o.parallel) {
      const i = this.next();
      if (i === null) return;
      this.loading.add(i);
      fetch(`${this.o.base}/${String(i).padStart(3, "0")}.webp`, { signal: this.abort.signal, priority: "low" } as RequestInit)
        .then((r) => {
          if (!r.ok) throw new Error(String(r.status));
          return r.blob();
        })
        .then((b) => {
          this.blobs.set(i, b);
          this.decode();
        })
        .catch(() => this.failures.set(i, (this.failures.get(i) ?? 0) + 1))
        .finally(() => {
          this.loading.delete(i);
          this.pump();
        });
    }
  }

  private inWindow(i: number) {
    return Math.abs(i - this.head) <= this.o.keep || this.anchorSet.has(i);
  }

  private decode() {
    if (!this.running) return;
    this.bitmaps.forEach((b, i) => {
      if (!this.inWindow(i)) {
        b.close();
        this.bitmaps.delete(i);
      }
    });
    const order: number[] = [];
    for (let d = 0; d <= this.o.keep; d++) order.push(this.head + d * this.dir, this.head - d * this.dir);
    order.push(...this.o.anchors);
    for (const i of order) {
      if (this.decoding.size >= 4) return;
      const blob = this.blobs.get(i);
      if (!blob || this.bitmaps.has(i) || this.decoding.has(i)) continue;
      this.decoding.add(i);
      createImageBitmap(blob)
        .then((bmp) => {
          if (this.running && this.inWindow(i)) {
            this.bitmaps.set(i, bmp);
            this.o.onReady();
          } else bmp.close();
        })
        .catch(() => {
          this.blobs.delete(i);
          this.failures.set(i, (this.failures.get(i) ?? 0) + 1);
        })
        .finally(() => {
          this.decoding.delete(i);
          this.decode();
        });
    }
  }
}
