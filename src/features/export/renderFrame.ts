import {
  AmbientLight,
  DirectionalLight,
  Mesh,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three'
import { STLLoader } from 'three-stdlib'
import { applyMeshQuaternion, type ModelQuaternion } from '../../lib/modelTransform'
import { parseSTL } from '../../lib/stlParser'
import {
  applyBackgroundPreset,
  createShadingMaterial,
  type BackgroundPreset,
  type ShadingPreset,
} from '../../lib/viewerPresets'

export interface ExportFrameState {
  uploadedModel: File | null
  outputWidth: number
  outputHeight: number
  previewFrameWidth: number
  previewFrameHeight: number
  currentModelQuaternion: ModelQuaternion | null
  rotationSpeed: number
  rotationAxis: 'x' | 'y' | 'z'
  shadingPreset: ShadingPreset
  backgroundPreset: BackgroundPreset
  overlayText: string
  textFontFamily: string
  textFontSize: number
  textColor: string
  textAlign: 'left' | 'center' | 'right'
}

export interface ExportVideoOptions {
  durationSeconds?: number
  fps?: number
  mimeType?: string
}

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Failed to create PNG blob'))
        return
      }
      resolve(blob)
    }, 'image/png')
  })
}

function wrapLines(
  context: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const lines: string[] = []
  for (const rawLine of text.split('\n')) {
    if (!rawLine.trim()) {
      lines.push('')
      continue
    }

    const words = rawLine.split(' ')
    let line = words.shift() ?? ''
    for (const word of words) {
      const candidate = `${line} ${word}`
      if (context.measureText(candidate).width <= maxWidth) {
        line = candidate
      } else {
        lines.push(line)
        line = word
      }
    }
    lines.push(line)
  }

  return lines
}

function drawOverlayText(
  context: CanvasRenderingContext2D,
  state: ExportFrameState,
  width: number,
  height: number,
) {
  const text = state.overlayText.trim()
  if (!text) return

  const previewHeight = state.previewFrameHeight > 0 ? state.previewFrameHeight : 0
  const exportScale = previewHeight > 0 ? height / previewHeight : 1
  const effectiveFontSize = Math.max(10, Math.round(state.textFontSize * exportScale))
  const padding = Math.max(16, Math.round(Math.min(width, height) * 0.04))
  const maxTextWidth = Math.floor(width * 0.88)

  context.save()
  context.fillStyle = state.textColor
  context.textBaseline = 'top'
  context.shadowColor = 'rgba(0,0,0,0.65)'
  context.shadowBlur = 8
  context.font = `${effectiveFontSize}px ${state.textFontFamily}`

  if (state.textAlign === 'left') {
    context.textAlign = 'left'
  } else if (state.textAlign === 'right') {
    context.textAlign = 'right'
  } else {
    context.textAlign = 'center'
  }

  const x =
    state.textAlign === 'left'
      ? padding
      : state.textAlign === 'right'
        ? width - padding
        : width / 2

  const wrappedLines = wrapLines(context, state.overlayText, maxTextWidth)
  const lineHeight = Math.round(effectiveFontSize * 1.15)
  let y = padding
  for (const line of wrappedLines) {
    context.fillText(line, x, y)
    y += lineHeight
    if (y > height - padding) break
  }
  context.restore()
}

function drawCompositeFrame(
  sourceCanvas: HTMLCanvasElement,
  state: ExportFrameState,
): HTMLCanvasElement {
  const width = Math.max(1, Math.floor(state.outputWidth))
  const height = Math.max(1, Math.floor(state.outputHeight))
  const compositeCanvas = document.createElement('canvas')
  compositeCanvas.width = width
  compositeCanvas.height = height
  const context = compositeCanvas.getContext('2d')
  if (!context) {
    throw new Error('Could not initialize 2D canvas context')
  }

  context.drawImage(sourceCanvas, 0, 0, width, height)
  drawOverlayText(context, state, width, height)
  return compositeCanvas
}

export async function renderFrameAsPng(state: ExportFrameState): Promise<Blob> {
  const width = Math.max(1, Math.floor(state.outputWidth))
  const height = Math.max(1, Math.floor(state.outputHeight))

  const scene = new Scene()
  const camera = new PerspectiveCamera(45, width / height, 0.1, 100)
  camera.position.set(0, 0.6, 2.6)

  const ambientLight = new AmbientLight('#ffffff', 0.5)
  const keyLight = new DirectionalLight('#ffffff', 1.1)
  keyLight.position.set(2, 2, 3)
  const rimLight = new DirectionalLight('#ffffff', 0.25)
  rimLight.position.set(-1.5, 1.2, 1.8)
  scene.add(ambientLight, keyLight, rimLight)
  applyBackgroundPreset(
    state.backgroundPreset,
    scene,
    ambientLight,
    keyLight,
    rimLight,
  )

  let mesh: Mesh | null = null
  if (state.uploadedModel) {
    const arrayBuffer = await state.uploadedModel.arrayBuffer()
    let geometry
    try {
      geometry = parseSTL(arrayBuffer)
    } catch {
      const loader = new STLLoader()
      geometry = loader.parse(arrayBuffer)
      geometry.computeBoundingBox()
      geometry.center()
    }

    const material = createShadingMaterial(state.shadingPreset)
    mesh = new Mesh(geometry, material)

    if (geometry.boundingBox) {
      const size = new Vector3()
      geometry.boundingBox.getSize(size)
      const maxDim = Math.max(size.x, size.y, size.z)
      if (maxDim > 0) {
        const scale = 5 / maxDim
        mesh.scale.multiplyScalar(scale)
      }
    }
    applyMeshQuaternion(mesh, state.currentModelQuaternion)
    scene.add(mesh)
  }

  const renderer = new WebGLRenderer({
    antialias: true,
    preserveDrawingBuffer: true,
  })
  renderer.setPixelRatio(1)
  renderer.setSize(width, height, false)
  renderer.render(scene, camera)

  const compositeCanvas = drawCompositeFrame(renderer.domElement, state)
  const blob = await canvasToBlob(compositeCanvas)

  if (mesh) {
    mesh.geometry.dispose()
    if (Array.isArray(mesh.material)) {
      mesh.material.forEach((material) => material.dispose())
    } else {
      mesh.material.dispose()
    }
  }
  renderer.dispose()
  return blob
}

export async function capturePreviewAsPng(
  previewCanvas: HTMLCanvasElement,
  state: ExportFrameState,
): Promise<Blob> {
  const compositeCanvas = drawCompositeFrame(previewCanvas, state)
  return canvasToBlob(compositeCanvas)
}

export async function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Failed to read blob as data URL'))
    reader.onload = () => resolve(String(reader.result))
    reader.readAsDataURL(blob)
  })
}

function getVideoMimeType(preferred: string): string {
  if (MediaRecorder.isTypeSupported(preferred)) return preferred
  const fallbacks = ['video/webm;codecs=vp8', 'video/webm']
  for (const type of fallbacks) {
    if (MediaRecorder.isTypeSupported(type)) return type
  }
  return preferred
}

export async function renderVideoAsWebm(
  state: ExportFrameState,
  options: ExportVideoOptions = {},
): Promise<Blob> {
  const width = Math.max(1, Math.floor(state.outputWidth))
  const height = Math.max(1, Math.floor(state.outputHeight))
  const durationSeconds = options.durationSeconds ?? 5
  const fps = options.fps ?? 30
  const mimeType = getVideoMimeType(options.mimeType ?? 'video/webm;codecs=vp9')

  const scene = new Scene()
  const camera = new PerspectiveCamera(45, width / height, 0.1, 100)
  camera.position.set(0, 0.6, 2.6)

  const ambientLight = new AmbientLight('#ffffff', 0.5)
  const keyLight = new DirectionalLight('#ffffff', 1.1)
  keyLight.position.set(2, 2, 3)
  const rimLight = new DirectionalLight('#ffffff', 0.25)
  rimLight.position.set(-1.5, 1.2, 1.8)
  scene.add(ambientLight, keyLight, rimLight)
  applyBackgroundPreset(
    state.backgroundPreset,
    scene,
    ambientLight,
    keyLight,
    rimLight,
  )

  let mesh: Mesh | null = null
  if (state.uploadedModel) {
    const arrayBuffer = await state.uploadedModel.arrayBuffer()
    let geometry
    try {
      geometry = parseSTL(arrayBuffer)
    } catch {
      const loader = new STLLoader()
      geometry = loader.parse(arrayBuffer)
      geometry.computeBoundingBox()
      geometry.center()
    }

    const material = createShadingMaterial(state.shadingPreset)
    mesh = new Mesh(geometry, material)
    if (geometry.boundingBox) {
      const size = new Vector3()
      geometry.boundingBox.getSize(size)
      const maxDim = Math.max(size.x, size.y, size.z)
      if (maxDim > 0) {
        const scale = 5 / maxDim
        mesh.scale.multiplyScalar(scale)
      }
    }
    applyMeshQuaternion(mesh, state.currentModelQuaternion)
    scene.add(mesh)
  }

  const renderer = new WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })
  renderer.setPixelRatio(1)
  renderer.setSize(width, height, false)

  const compositeCanvas = document.createElement('canvas')
  compositeCanvas.width = width
  compositeCanvas.height = height
  const context = compositeCanvas.getContext('2d')
  if (!context) {
    renderer.dispose()
    throw new Error('Could not initialize 2D canvas context')
  }

  const stream = compositeCanvas.captureStream(fps)
  const recorder = new MediaRecorder(stream, { mimeType })
  const chunks: BlobPart[] = []
  recorder.ondataavailable = (event) => {
    if (event.data.size > 0) chunks.push(event.data)
  }

  const stopPromise = new Promise<void>((resolve, reject) => {
    recorder.onerror = () => reject(new Error('Video recording failed'))
    recorder.onstop = () => resolve()
  })

  recorder.start()
  const totalFrames = Math.max(1, Math.floor(durationSeconds * fps))
  const frameDurationMs = 1000 / fps
  const speed = state.rotationSpeed

  for (let i = 0; i < totalFrames; i += 1) {
    if (mesh && speed > 0) {
      if (state.rotationAxis === 'x') {
        mesh.rotation.x += speed
      } else if (state.rotationAxis === 'y') {
        mesh.rotation.y += speed
      } else {
        mesh.rotation.z += speed
      }
    }

    renderer.render(scene, camera)
    context.clearRect(0, 0, width, height)
    context.drawImage(renderer.domElement, 0, 0, width, height)
    drawOverlayText(context, state, width, height)
    await new Promise((resolve) => window.setTimeout(resolve, frameDurationMs))
  }

  recorder.stop()
  await stopPromise

  if (mesh) {
    mesh.geometry.dispose()
    if (Array.isArray(mesh.material)) {
      mesh.material.forEach((material) => material.dispose())
    } else {
      mesh.material.dispose()
    }
  }
  renderer.dispose()

  if (chunks.length === 0) {
    throw new Error('No video data was recorded')
  }
  return new Blob(chunks, { type: mimeType })
}
