import { Mesh } from 'three'

export interface ModelQuaternion {
  x: number
  y: number
  z: number
  w: number
}

export function getMeshQuaternion(mesh: Mesh): ModelQuaternion {
  return {
    x: mesh.quaternion.x,
    y: mesh.quaternion.y,
    z: mesh.quaternion.z,
    w: mesh.quaternion.w,
  }
}

export function applyMeshQuaternion(
  mesh: Mesh,
  quaternion: ModelQuaternion | null,
): void {
  if (!quaternion) return
  mesh.quaternion.set(quaternion.x, quaternion.y, quaternion.z, quaternion.w)
}
