/** A camera-mode interruption stops playback even if the engine leaves its flag running. */
export function bindCameraInterruption(viewer, report, shouldSync = () => true) {
  const onModeChanged = mode => {
    if (mode === 'anim' || !viewer.state.loaded || !shouldSync()) return;
    viewer.state.animationPaused = true;
    report();
  };
  viewer.events.on('cameraMode:changed', onModeChanged);
  return () => viewer.events.off('cameraMode:changed', onModeChanged);
}
