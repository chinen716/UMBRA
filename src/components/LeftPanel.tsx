import type { ChangeEvent } from 'react'
import {
  getExportFrameStateSnapshot,
  renderFrameAsPng,
  renderVideoAsWebm,
} from '../features/export'
import { OUTPUT_PRESETS, type OutputPresetId } from '../lib/outputPresets'
import { useSceneState } from '../store/sceneState'

export function LeftPanel() {
  const setUploadedModel = useSceneState((state) => state.setUploadedModel)
  const modelError = useSceneState((state) => state.modelError)
  const exportError = useSceneState((state) => state.exportError)
  const isExportingImage = useSceneState((state) => state.isExportingImage)
  const isExportingVideo = useSceneState((state) => state.isExportingVideo)
  const rotationSpeed = useSceneState((state) => state.rotationSpeed)
  const rotationAxis = useSceneState((state) => state.rotationAxis)
  const outputPresetId = useSceneState((state) => state.outputPresetId)
  const shadingPreset = useSceneState((state) => state.shadingPreset)
  const backgroundPreset = useSceneState((state) => state.backgroundPreset)
  const setRotationSpeed = useSceneState((state) => state.setRotationSpeed)
  const setRotationAxis = useSceneState((state) => state.setRotationAxis)
  const setOutputPreset = useSceneState((state) => state.setOutputPreset)
  const setShadingPreset = useSceneState((state) => state.setShadingPreset)
  const setBackgroundPreset = useSceneState((state) => state.setBackgroundPreset)
  const setModelError = useSceneState((state) => state.setModelError)
  const setIsExportingImage = useSceneState((state) => state.setIsExportingImage)
  const setIsExportingVideo = useSceneState((state) => state.setIsExportingVideo)
  const setExportError = useSceneState((state) => state.setExportError)

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0]
    if (!file) return

    console.log('File selected:', file.name)

    if (!file.name.toLowerCase().endsWith('.stl')) {
      setModelError('STLファイル（.stl）のみアップロードできます。')
      setUploadedModel(null)
      return
    }

    setModelError(null)
    setUploadedModel(file)
  }

  const handleSpeedChange = (event: ChangeEvent<HTMLInputElement>) => {
    const uiValue = Number(event.currentTarget.value)
    const mappedSpeed = (uiValue / 100) * 0.05
    setRotationSpeed(mappedSpeed)
  }

  const handleAxisChange = (event: ChangeEvent<HTMLInputElement>) => {
    const axis = event.currentTarget.value as 'x' | 'y' | 'z'
    setRotationAxis(axis)
  }

  const speedSliderValue = Math.round((rotationSpeed / 0.05) * 100)

  const handleExportImage = async () => {
    if (isExportingImage || isExportingVideo) return

    try {
      setIsExportingImage(true)
      setExportError(null)
      const frameState = getExportFrameStateSnapshot()
      const blob = await renderFrameAsPng(frameState)

      const now = new Date()
      const timestamp = `${now.getFullYear()}${`${now.getMonth() + 1}`.padStart(2, '0')}${`${now.getDate()}`.padStart(2, '0')}-${`${now.getHours()}`.padStart(2, '0')}${`${now.getMinutes()}`.padStart(2, '0')}${`${now.getSeconds()}`.padStart(2, '0')}`
      const filename = `umbra-${frameState.outputWidth}x${frameState.outputHeight}-${timestamp}.png`

      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = filename
      anchor.click()
      URL.revokeObjectURL(url)
    } catch {
      setExportError('書き出しに失敗しました。もう一度お試しください。')
    } finally {
      setIsExportingImage(false)
    }
  }

  const handleExportVideo = async () => {
    if (isExportingImage || isExportingVideo) return

    try {
      setIsExportingVideo(true)
      setExportError(null)
      const frameState = getExportFrameStateSnapshot()
      const blob = await renderVideoAsWebm(frameState, {
        durationSeconds: 5,
        fps: 30,
      })

      const now = new Date()
      const timestamp = `${now.getFullYear()}${`${now.getMonth() + 1}`.padStart(2, '0')}${`${now.getDate()}`.padStart(2, '0')}-${`${now.getHours()}`.padStart(2, '0')}${`${now.getMinutes()}`.padStart(2, '0')}`
      const filename = `umbra-${frameState.outputWidth}x${frameState.outputHeight}-${timestamp}.webm`

      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = filename
      anchor.click()
      URL.revokeObjectURL(url)
    } catch {
      setExportError('動画書き出しに失敗しました。もう一度お試しください。')
    } finally {
      setIsExportingVideo(false)
    }
  }

  return (
    <div className="space-y-4 p-4">
      <div className="space-y-1.5">
        <h2 className="text-base font-semibold">3Dモデル</h2>
        <label
          htmlFor="stl-file"
          className="inline-flex min-h-10 cursor-pointer items-center rounded-md border border-white/15 bg-[#131313] px-3 py-2 text-sm text-[#e0e0e0]"
        >
          ファイルを選択
        </label>
        <input
          id="stl-file"
          type="file"
          accept=".stl"
          className="hidden"
          onChange={handleFileChange}
        />
        {modelError ? (
          <p className="text-sm text-red-400" role="alert">
            {modelError}
          </p>
        ) : null}
      </div>

      <h2 className="text-base font-semibold">3D設定</h2>

      <div className="space-y-1.5">
        <label className="text-sm text-[#cfcfcf]" htmlFor="output-preset">
          出力サイズ
        </label>
        <select
          id="output-preset"
          className="min-h-10 w-full rounded-md border border-white/15 bg-[#131313] px-3 py-2 text-sm text-[#e0e0e0]"
          value={outputPresetId}
          onChange={(event) =>
            setOutputPreset(event.currentTarget.value as OutputPresetId)
          }
        >
          {OUTPUT_PRESETS.map((preset) => (
            <option key={preset.id} value={preset.id}>
              {preset.label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label className="text-sm text-[#cfcfcf]" htmlFor="shading">
          シェーディング
        </label>
        <select
          id="shading"
          className="min-h-10 w-full rounded-md border border-white/15 bg-[#131313] px-3 py-2 text-sm text-[#e0e0e0]"
          value={shadingPreset}
          onChange={(event) =>
            setShadingPreset(event.currentTarget.value as 'matte' | 'clay' | 'metal')
          }
        >
          <option value="matte">Matte</option>
          <option value="clay">Clay</option>
          <option value="metal">Metal</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label className="text-sm text-[#cfcfcf]" htmlFor="background">
          背景
        </label>
        <select
          id="background"
          className="min-h-10 w-full rounded-md border border-white/15 bg-[#131313] px-3 py-2 text-sm text-[#e0e0e0]"
          value={backgroundPreset}
          onChange={(event) =>
            setBackgroundPreset(
              event.currentTarget.value as 'dark' | 'soft' | 'studio',
            )
          }
        >
          <option value="dark">Dark</option>
          <option value="soft">Soft Gray</option>
          <option value="studio">Studio</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label className="text-sm text-[#cfcfcf]" htmlFor="rotation-speed">
          回転速度
        </label>
        <input
          id="rotation-speed"
          type="range"
          min={0}
          max={100}
          value={speedSliderValue}
          onChange={handleSpeedChange}
          className="h-10 w-full accent-[#9a9a9a]"
        />
      </div>

      <fieldset className="space-y-1.5">
        <legend className="text-sm text-[#cfcfcf]">回転軸</legend>
        <div className="flex items-center gap-3 text-sm">
          <label className="inline-flex min-h-10 items-center gap-1.5 px-1">
            <input
              type="radio"
              name="axis"
              value="x"
              checked={rotationAxis === 'x'}
              onChange={handleAxisChange}
            />
            X
          </label>
          <label className="inline-flex min-h-10 items-center gap-1.5 px-1">
            <input
              type="radio"
              name="axis"
              value="y"
              checked={rotationAxis === 'y'}
              onChange={handleAxisChange}
            />
            Y
          </label>
          <label className="inline-flex min-h-10 items-center gap-1.5 px-1">
            <input
              type="radio"
              name="axis"
              value="z"
              checked={rotationAxis === 'z'}
              onChange={handleAxisChange}
            />
            Z
          </label>
        </div>
      </fieldset>

      <div className="space-y-1.5">
        <button
          type="button"
          onClick={handleExportImage}
          disabled={isExportingImage || isExportingVideo}
          className="min-h-10 w-full rounded-md border border-white/15 bg-[#131313] px-3 py-2 text-sm text-[#e0e0e0] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isExportingImage ? '書き出し中...' : '静止画を書き出し'}
        </button>
        <button
          type="button"
          onClick={handleExportVideo}
          disabled={isExportingImage || isExportingVideo}
          className="min-h-10 w-full rounded-md border border-white/15 bg-[#131313] px-3 py-2 text-sm text-[#e0e0e0] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isExportingVideo ? '動画書き出し中...' : '動画を書き出し（WebM）'}
        </button>
        {exportError ? (
          <p className="text-sm text-red-400" role="alert">
            {exportError}
          </p>
        ) : null}
      </div>
    </div>
  )
}
