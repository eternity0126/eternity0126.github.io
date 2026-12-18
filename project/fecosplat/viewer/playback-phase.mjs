/** Convert round-trip animation phase to the visible 0..duration progress. */
export function playbackState(phase, cycleDuration) {
  if (!(cycleDuration > 0)) return { time: 0, duration: 0, direction: 1 };
  const duration = cycleDuration / 2;
  const normalized = ((phase % cycleDuration) + cycleDuration) % cycleDuration;
  return normalized < duration
    ? { time: normalized, duration, direction: 1 }
    : { time: cycleDuration - normalized, duration, direction: -1 };
}

export function playbackPhase(time, duration, direction) {
  const value = Math.max(0, Math.min(duration, time));
  return direction < 0 ? 2 * duration - value : value;
}
