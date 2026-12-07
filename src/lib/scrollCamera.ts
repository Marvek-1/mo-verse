export interface ScrollCameraState {
  active: boolean;
  progress: number;
  x: number;
  y: number;
  z: number;
  lookX: number;
  lookY: number;
  lookZ: number;
  intensity: number;
}

export const DEFAULT_CAMERA_STATE: ScrollCameraState = {
  active: false,
  progress: 0,
  x: 0,
  y: 0.4,
  z: 22.5,
  lookX: 0,
  lookY: 0,
  lookZ: -2,
  intensity: 1,
};

/**
 * Shared mutable camera state driven by GSAP ScrollTrigger on the landing page
 * and sampled inside PersistentScene3D's animation loop with exponential damping.
 */
export const scrollCameraState: ScrollCameraState = {
  ...DEFAULT_CAMERA_STATE,
};

export function resetScrollCameraState(): void {
  Object.assign(scrollCameraState, DEFAULT_CAMERA_STATE);
}
