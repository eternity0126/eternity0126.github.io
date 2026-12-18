// Generated context tracks use zero-tangent cubic interpolation (smoothness 0).
export function sampleTrajectory(track, seconds) {
  if (track.smoothness !== 0) throw new Error('Unsupported context track interpolation');
  const { times, values } = track.keyframes;
  const frame = Math.max(times[0], Math.min(times.at(-1), seconds * track.frameRate));
  let index = 0;
  while (index < times.length - 2 && frame > times[index + 1]) index++;
  const t = (frame - times[index]) / (times[index + 1] - times[index]);
  const alpha = t * t * (3 - 2 * t);
  const interpolate = (array, width) => Array.from({ length: width }, (_, axis) => {
    const from = array[index * width + axis];
    return from + (array[(index + 1) * width + axis] - from) * alpha;
  });
  return { position: interpolate(values.position, 3), fov: interpolate(values.fov, 1)[0] };
}
