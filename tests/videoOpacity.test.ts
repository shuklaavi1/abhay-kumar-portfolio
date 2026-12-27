import { describe, expect, it } from 'vitest';
import { videoOpacity } from '../src/lib/videoOpacity';

describe('Aethera video opacity', () => {
  it.each([
    [0, 10, 0],
    [0.125, 10, 0.25],
    [0.25, 10, 0.5],
    [0.5, 10, 1],
    [5, 10, 1],
    [9.5, 10, 1],
    [9.75, 10, 0.5],
    [9.875, 10, 0.25],
    [10, 10, 0],
    [11, 10, 0],
    [-1, 10, 0],
  ])('time %s / duration %s gives opacity %s', (time, duration, expected) => {
    expect(videoOpacity(time, duration)).toBeCloseTo(expected);
  });

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
    'keeps invalid duration %s invisible', (duration) => {
      expect(videoOpacity(0.25, duration)).toBe(0);
    },
  );

  it.each([Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
    'keeps invalid current time %s invisible', (time) => {
      expect(videoOpacity(time, 10)).toBe(0);
    },
  );

  it('uses the minimum of both fades when a clip is shorter than one second', () => {
    expect(videoOpacity(0.1, 0.4)).toBeCloseTo(0.2);
    expect(videoOpacity(0.2, 0.4)).toBeCloseTo(0.4);
    expect(videoOpacity(0.3, 0.4)).toBeCloseTo(0.2);
  });

  it('stays finite and clamped throughout repeated cycles', () => {
    for (let cycle = 0; cycle < 5; cycle += 1) {
      for (let time = -0.1; time <= 3.1; time += 0.01) {
        const opacity = videoOpacity(time, 3);
        expect(Number.isFinite(opacity)).toBe(true);
        expect(opacity).toBeGreaterThanOrEqual(0);
        expect(opacity).toBeLessThanOrEqual(1);
      }
    }
  });
});
