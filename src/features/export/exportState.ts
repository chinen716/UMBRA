import { useSceneState } from '../../store/sceneState'
import type { ExportFrameState } from './renderFrame'

function cloneQuaternion(
  quaternion: ExportFrameState['currentModelQuaternion'],
): ExportFrameState['currentModelQuaternion'] {
  if (!quaternion) {
    return null
  }
  return {
    x: quaternion.x,
    y: quaternion.y,
    z: quaternion.z,
    w: quaternion.w,
  }
}

export function getExportFrameStateSnapshot(): ExportFrameState {
  const state = useSceneState.getState()

  return {
    uploadedModel: state.uploadedModel,
    outputWidth: state.outputWidth,
    outputHeight: state.outputHeight,
    previewFrameWidth: state.previewFrameWidth,
    previewFrameHeight: state.previewFrameHeight,
    currentModelQuaternion: cloneQuaternion(state.currentModelQuaternion),
    rotationSpeed: state.rotationSpeed,
    rotationAxis: state.rotationAxis,
    shadingPreset: state.shadingPreset,
    backgroundPreset: state.backgroundPreset,
    overlayText: state.overlayText,
    textFontFamily: state.textFontFamily,
    textFontSize: state.textFontSize,
    textColor: state.textColor,
    textAlign: state.textAlign,
  }
}
