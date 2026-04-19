import {
  AmbientLight,
  Color,
  DirectionalLight,
  MeshStandardMaterial,
  Scene,
} from 'three'

export type ShadingPreset = 'matte' | 'clay' | 'metal'
export type BackgroundPreset = 'dark' | 'soft' | 'studio'

export function createShadingMaterial(preset: ShadingPreset): MeshStandardMaterial {
  if (preset === 'clay') {
    return new MeshStandardMaterial({
      color: '#d8c2a8',
      roughness: 0.92,
      metalness: 0.02,
    })
  }

  if (preset === 'metal') {
    return new MeshStandardMaterial({
      color: '#c6ccd3',
      roughness: 0.2,
      metalness: 0.9,
    })
  }

  return new MeshStandardMaterial({
    color: '#d4d4d8',
    roughness: 0.82,
    metalness: 0.08,
  })
}

export function applyBackgroundPreset(
  preset: BackgroundPreset,
  scene: Scene,
  ambientLight: AmbientLight,
  keyLight: DirectionalLight,
  rimLight: DirectionalLight,
) {
  if (preset === 'soft') {
    scene.background = new Color('#2a2a2a')
    ambientLight.intensity = 0.75
    keyLight.intensity = 0.85
    rimLight.intensity = 0.35
    rimLight.position.set(-2, 1.5, 2)
    return
  }

  if (preset === 'studio') {
    scene.background = new Color('#3b3d40')
    ambientLight.intensity = 0.45
    keyLight.intensity = 1.4
    rimLight.intensity = 0.8
    rimLight.position.set(-3, 2.4, 2.5)
    return
  }

  scene.background = new Color('#101010')
  ambientLight.intensity = 0.5
  keyLight.intensity = 1.1
  rimLight.intensity = 0.25
  rimLight.position.set(-1.5, 1.2, 1.8)
}
