import { useEffect, useRef, useState } from 'react'
import {
  blobToDataUrl,
  capturePreviewAsPng,
  getExportFrameStateSnapshot,
  renderFrameAsPng,
} from '../features/export'
import { ThreePreview } from '../features/viewer'
import { useSceneState } from '../store/sceneState'
import { TextOverlay } from './TextOverlay'

export function PreviewArea() {
  const isLoadingModel = useSceneState((state) => state.isLoadingModel)
  const previewRenderError = useSceneState((state) => state.previewRenderError)
  const outputWidth = useSceneState((state) => state.outputWidth)
  const outputHeight = useSceneState((state) => state.outputHeight)
  const setPreviewFrameSize = useSceneState((state) => state.setPreviewFrameSize)
  const viewportRef = useRef<HTMLDivElement | null>(null)
  const frameRef = useRef<HTMLDivElement | null>(null)
  const [frameSize, setFrameSize] = useState({ width: 0, height: 0 })
  const [isComparing, setIsComparing] = useState(false)
  const [compareError, setCompareError] = useState<string | null>(null)
  const [previewCaptureUrl, setPreviewCaptureUrl] = useState<string | null>(null)
  const [exportRenderUrl, setExportRenderUrl] = useState<string | null>(null)
  const isDev = import.meta.env.DEV

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    let resizeRaf = 0
    const updateFrameSize = () => {
      const containerW = viewport.clientWidth
      const containerH = viewport.clientHeight
      if (containerW <= 0 || containerH <= 0) return

      const presetRatio = outputWidth / outputHeight
      const containerRatio = containerW / containerH

      let frameW = containerW
      let frameH = containerH
      if (containerRatio > presetRatio) {
        frameH = containerH
        frameW = containerH * presetRatio
      } else {
        frameW = containerW
        frameH = containerW / presetRatio
      }

      setFrameSize({
        width: Math.max(1, Math.floor(frameW)),
        height: Math.max(1, Math.floor(frameH)),
      })
    }

    const scheduleUpdate = () => {
      if (resizeRaf) {
        window.cancelAnimationFrame(resizeRaf)
      }
      resizeRaf = window.requestAnimationFrame(updateFrameSize)
    }

    scheduleUpdate()
    const resizeObserver = new ResizeObserver(scheduleUpdate)
    resizeObserver.observe(viewport)

    return () => {
      if (resizeRaf) {
        window.cancelAnimationFrame(resizeRaf)
      }
      resizeObserver.disconnect()
    }
  }, [outputHeight, outputWidth])

  useEffect(() => {
    setPreviewFrameSize(frameSize.width, frameSize.height)
  }, [frameSize.height, frameSize.width, setPreviewFrameSize])

  const handleCompare = async () => {
    if (isComparing) return
    setCompareError(null)
    setIsComparing(true)

    try {
      const frameState = getExportFrameStateSnapshot()
      const canvas = frameRef.current?.querySelector('canvas')
      if (!(canvas instanceof HTMLCanvasElement)) {
        throw new Error('Preview canvas is not ready')
      }

      const previewBlob = await capturePreviewAsPng(canvas, frameState)
      const exportBlob = await renderFrameAsPng(frameState)

      setPreviewCaptureUrl(await blobToDataUrl(previewBlob))
      setExportRenderUrl(await blobToDataUrl(exportBlob))
    } catch {
      setCompareError('比較画像の生成に失敗しました。再度お試しください。')
    } finally {
      setIsComparing(false)
    }
  }

  return (
    <section className="flex flex-1 flex-col items-center justify-center bg-[#1a1a1a] p-3 sm:p-6">
      <div
        ref={viewportRef}
        className="relative flex h-[74vh] w-full max-w-[960px] items-center justify-center sm:h-[78vh]"
      >
        {frameSize.width > 0 && frameSize.height > 0 ? (
          <div
            ref={frameRef}
            className="relative overflow-hidden rounded-xl border border-white/10 bg-[#101010]"
            style={{ width: `${frameSize.width}px`, height: `${frameSize.height}px` }}
          >
            <ThreePreview />
            <TextOverlay />
            {previewRenderError ? (
              <div
                className="absolute inset-0 z-30 flex items-center justify-center bg-black/70 px-4 text-center text-sm text-red-300"
                role="alert"
              >
                {previewRenderError}
              </div>
            ) : null}
            {isLoadingModel ? (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/45 text-sm text-zinc-100">
                Loading model...
              </div>
            ) : null}
            <div className="pointer-events-none absolute bottom-3 left-3 z-30 rounded-md bg-black/55 px-2 py-1 text-[11px] tracking-wide text-[#bdbdbd]">
              STL loader: scaffold only
            </div>
          </div>
        ) : null}
      </div>

      {isDev ? (
        <div className="mt-3 w-full max-w-[960px] space-y-2 px-1">
          <button
            type="button"
            onClick={handleCompare}
            disabled={isComparing}
            className="rounded-md border border-white/15 bg-[#131313] px-3 py-2 text-sm text-[#e0e0e0] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isComparing ? '比較画像を生成中...' : 'Preview/Export 比較を生成'}
          </button>
          {compareError ? (
            <p className="text-sm text-red-400">{compareError}</p>
          ) : null}
          {previewCaptureUrl && exportRenderUrl ? (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-wide text-zinc-400">
                  Preview Capture
                </p>
                <img
                  src={previewCaptureUrl}
                  alt="Preview capture"
                  className="w-full rounded-md border border-white/10"
                />
              </div>
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-wide text-zinc-400">
                  Export Render
                </p>
                <img
                  src={exportRenderUrl}
                  alt="Export render"
                  className="w-full rounded-md border border-white/10"
                />
              </div>
            </div>
          ) : null}
          <p className="text-xs text-zinc-500">
            Note: Realtime capture timing and browser color management can still
            produce small visual differences.
          </p>
        </div>
      ) : null}
    </section>
  )
}
