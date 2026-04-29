/**
 * Lightweight ring buffer for streamed numeric samples (`push`, `snapshot`).
 * Typical use: append live metrics then feed `snapshot()` into memoized scales.
 */

export class RingFloatBuffer {
  readonly capacity: number;
  private readonly buf: Float64Array;
  private head = 0;
  size = 0;

  constructor(capacity: number) {
    this.capacity = Math.max(16, capacity);
    this.buf = new Float64Array(this.capacity);
  }

  push(v: number): void {
    this.buf[this.head] = v;
    this.head = (this.head + 1) % this.capacity;
    this.size = Math.min(this.capacity, this.size + 1);
  }

  snapshot(): Float64Array {
    const len = this.size;
    const out = new Float64Array(len);
    let start = (this.head - len + this.capacity) % this.capacity;
    for (let i = 0; i < len; i++) {
      out[i] = this.buf[start]!;
      start = (start + 1) % this.capacity;
    }
    return out;
  }

  reset(): void {
    this.head = 0;
    this.size = 0;
  }
}
