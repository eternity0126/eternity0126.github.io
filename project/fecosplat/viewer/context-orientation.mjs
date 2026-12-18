/** Match the generated track's zero-tangent Hermite timing at context keys. */
export function contextRotationSample(time, keyTimes) {
  if (keyTimes.length < 2) return { from: 0, to: 0, alpha: 0 };
  if (time <= keyTimes[0]) return { from: 0, to: 0, alpha: 0 };
  const last = keyTimes.length - 1;
  if (time >= keyTimes[last]) return { from: last, to: last, alpha: 0 };
  let from = 0;
  while (from + 1 < last && time >= keyTimes[from + 1]) from++;
  const fraction = (time - keyTimes[from]) / (keyTimes[from + 1] - keyTimes[from]);
  return { from, to: from + 1, alpha: fraction * fraction * (3 - 2 * fraction) };
}
