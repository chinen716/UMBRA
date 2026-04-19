import { create } from 'zustand'
import {
  getOutputPresetById,
  type OutputPresetId,
} from '../lib/outputPresets'

interface SceneState {
  uploadedModel: File | null
  rotationSpeed: number
  rotationAxis: 'x' | 'y' | 'z'
  shadingPreset: 'matte' | 'clay' | 'metal'
  backgroundPreset: 'dark' | 'soft' | 'studio'
  overlayText: string
  textFontFamily: string
  textFontSize: number
  textColor: string
  textAlign: 'left' | 'center' | 'right'
  outputPresetId: OutputPresetId
  outputWidth: number
  outputHeight: number
  previewFrameWidth: number
  previewFrameHeight: number
  currentModelQuaternion: { x: number; y: number; z: number; w: number } | null
  isExportingImage: boolean
  isExportingVideo: boolean
  exportError: string | null
  previewRenderError: string | null
  isLoadingModel: boolean
  modelError: string | null
  setUploadedModel: (file: File | null) => void
  setRotationSpeed: (speed: number) => void
  setRotationAxis: (axis: 'x' | 'y' | 'z') => void
  setShadingPreset: (preset: 'matte' | 'clay' | 'metal') => void
  setBackgroundPreset: (preset: 'dark' | 'soft' | 'studio') => void
  setOverlayText: (text: string) => void
  setTextFontFamily: (fontFamily: string) => void
  setTextFontSize: (fontSize: number) => void
  setTextColor: (color: string) => void
  setTextAlign: (align: 'left' | 'center' | 'right') => void
  setOutputPreset: (presetId: OutputPresetId) => void
  setPreviewFrameSize: (width: number, height: number) => void
  setCurrentModelQuaternion: (
    quaternion: { x: number; y: number; z: number; w: number } | null,
  ) => void
  setIsExportingImage: (isExporting: boolean) => void
  setIsExportingVideo: (isExporting: boolean) => void
  setExportError: (message: string | null) => void
  setPreviewRenderError: (message: string | null) => void
  setLoadingModel: (loading: boolean) => void
  setModelError: (message: string | null) => void
}

const defaultOutputPreset = getOutputPresetById('1080x1920')

export const useSceneState = create<SceneState>((set) => ({
  uploadedModel: null,
  rotationSpeed: 0.015,
  rotationAxis: 'y',
  shadingPreset: 'matte',
  backgroundPreset: 'dark',
  overlayText: 'YOUR TITLE\nGOES HERE',
  textFontFamily: 'sans-serif',
  textFontSize: 42,
  textColor: '#ffffff',
  textAlign: 'center',
  outputPresetId: defaultOutputPreset.id,
  outputWidth: defaultOutputPreset.width,
  outputHeight: defaultOutputPreset.height,
  previewFrameWidth: 0,
  previewFrameHeight: 0,
  currentModelQuaternion: null,
  isExportingImage: false,
  isExportingVideo: false,
  exportError: null,
  previewRenderError: null,
  isLoadingModel: false,
  modelError: null,
  setUploadedModel: (file) => set({ uploadedModel: file }),
  setRotationSpeed: (rotationSpeed) => set({ rotationSpeed }),
  setRotationAxis: (rotationAxis) => set({ rotationAxis }),
  setShadingPreset: (shadingPreset) => set({ shadingPreset }),
  setBackgroundPreset: (backgroundPreset) => set({ backgroundPreset }),
  setOverlayText: (overlayText) => set({ overlayText }),
  setTextFontFamily: (textFontFamily) => set({ textFontFamily }),
  setTextFontSize: (textFontSize) => set({ textFontSize }),
  setTextColor: (textColor) => set({ textColor }),
  setTextAlign: (textAlign) => set({ textAlign }),
  setOutputPreset: (outputPresetId) => {
    const preset = getOutputPresetById(outputPresetId)
    set({
      outputPresetId: preset.id,
      outputWidth: preset.width,
      outputHeight: preset.height,
    })
  },
  setPreviewFrameSize: (previewFrameWidth, previewFrameHeight) =>
    set({ previewFrameWidth, previewFrameHeight }),
  setCurrentModelQuaternion: (currentModelQuaternion) =>
    set({ currentModelQuaternion }),
  setIsExportingImage: (isExportingImage) => set({ isExportingImage }),
  setIsExportingVideo: (isExportingVideo) => set({ isExportingVideo }),
  setExportError: (exportError) => set({ exportError }),
  setPreviewRenderError: (previewRenderError) => set({ previewRenderError }),
  setLoadingModel: (isLoadingModel) => set({ isLoadingModel }),
  setModelError: (modelError) => set({ modelError }),
}))
