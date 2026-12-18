/** OpenGL perspective matrix from normalized OpenCV intrinsics (column major). */
export function calibratedProjection([fx, fy, cx, cy], near, far) {
  if (![fx, fy, cx, cy, near, far].every(Number.isFinite) || fx <= 0 || fy <= 0 || near <= 0 || far <= near) {
    throw new Error('Invalid calibrated camera intrinsics or clipping planes');
  }
  return [
    2*fx, 0, 0, 0,
    0, 2*fy, 0, 0,
    1-2*cx, 2*cy-1, -(far+near)/(far-near), -1,
    0, 0, -2*far*near/(far-near), 0,
  ];
}
