/** The supplied Aethera loop fades over the first and last half-second. */
export function videoOpacity(currentTime: number, duration: number): number {
  if (!Number.isFinite(currentTime) || !Number.isFinite(duration) || duration <= 0) {
    return 0;
  }

  return Math.max(0, Math.min(currentTime / 0.5, (duration - currentTime) / 0.5, 1));
}
