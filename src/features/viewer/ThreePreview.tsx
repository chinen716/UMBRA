import { useEffect, useRef } from 'react'
import {
  AmbientLight,
  BufferGeometry,
  DirectionalLight,
  Mesh,
  type MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three'
import { STLLoader } from 'three-stdlib'
import { getMeshQuaternion } from '../../lib/modelTransform'
import { parseSTL } from '../../lib/stlParser'
import {
  applyBackgroundPreset,
  createShadingMaterial,
} from '../../lib/viewerPresets'
import { useSceneState } from '../../store/sceneState'

export function ThreePreview() {
  const uploadedModel = useSceneState((state) => state.uploadedModel)
  const rotationSpeed = useSceneState((state) => state.rotationSpeed)
  const rotationAxis = useSceneState((state) => state.rotationAxis)
  const shadingPreset = useSceneState((state) => state.shadingPreset)
  const backgroundPreset = useSceneState((state) => state.backgroundPreset)
  const setLoadingModel = useSceneState((state) => state.setLoadingModel)
  const setModelError = useSceneState((state) => state.setModelError)
  const setCurrentModelQuaternion = useSceneState(
    (state) => state.setCurrentModelQuaternion,
  )
  const setPreviewRenderError = useSceneState((state) => state.setPreviewRenderError)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const sceneRef = useRef<Scene | null>(null)
  const activeMeshRef = useRef<Mesh<BufferGeometry, MeshStandardMaterial> | null>(
    null,
  )
  const ambientLightRef = useRef<AmbientLight | null>(null)
  const keyLightRef = useRef<DirectionalLight | null>(null)
  const rimLightRef = useRef<DirectionalLight | null>(null)
  const loaderRef = useRef<STLLoader | null>(null)
  const rotationSpeedRef = useRef(rotationSpeed)
  const rotationAxisRef = useRef(rotationAxis)
  const shadingPresetRef = useRef(shadingPreset)
  const backgroundPresetRef = useRef(backgroundPreset)
  const canRenderRef = useRef(false)

  useEffect(() => {
    rotationSpeedRef.current = rotationSpeed
    rotationAxisRef.current = rotationAxis
  }, [rotationAxis, rotationSpeed])

  useEffect(() => {
    shadingPresetRef.current = shadingPreset
  }, [shadingPreset])

  useEffect(() => {
    backgroundPresetRef.current = backgroundPreset
  }, [backgroundPreset])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const scene = new Scene()
    sceneRef.current = scene

    const camera = new PerspectiveCamera(45, 1, 0.1, 100)
    camera.position.set(0, 0.6, 2.6)

    let renderer: WebGLRenderer
    try {
      renderer = new WebGLRenderer({ antialias: true })
      setPreviewRenderError(null)
    } catch {
      setPreviewRenderError('WebGLの初期化に失敗しました。ブラウザ設定をご確認ください。')
      return
    }
    const handleContextLost = (event: Event) => {
      event.preventDefault()
      canRenderRef.current = false
      setPreviewRenderError(
        'WebGL context was lost. Please reload the page and try again.',
      )
    }

    const handleContextRestored = () => {
      setPreviewRenderError(null)
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.position = 'relative'
    renderer.domElement.style.zIndex = '0'
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost)
    renderer.domElement.addEventListener(
      'webglcontextrestored',
      handleContextRestored,
    )
    container.appendChild(renderer.domElement)

    const ambientLight = new AmbientLight('#ffffff', 0.5)
    const keyLight = new DirectionalLight('#ffffff', 1.1)
    keyLight.position.set(2, 2, 3)
    const rimLight = new DirectionalLight('#ffffff', 0.25)
    rimLight.position.set(-1.5, 1.2, 1.8)
    scene.add(ambientLight, keyLight, rimLight)
    ambientLightRef.current = ambientLight
    keyLightRef.current = keyLight
    rimLightRef.current = rimLight
    applyBackgroundPreset(
      backgroundPresetRef.current,
      scene,
      ambientLight,
      keyLight,
      rimLight,
    )

    loaderRef.current = new STLLoader()

    const resize = () => {
      const width = Math.floor(container.clientWidth)
      const height = Math.floor(container.clientHeight)
      if (width <= 0 || height <= 0) {
        canRenderRef.current = false
        return
      }
      canRenderRef.current = true
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.render(scene, camera)
    }

    let resizeRaf = 0
    const scheduleResize = () => {
      if (resizeRaf) {
        window.cancelAnimationFrame(resizeRaf)
      }
      resizeRaf = window.requestAnimationFrame(resize)
    }

    scheduleResize()
    const resizeObserver = new ResizeObserver(scheduleResize)
    resizeObserver.observe(container)

    let animationId = 0
    const tick = () => {
      const activeMesh = activeMeshRef.current
      const speed = rotationSpeedRef.current
      const axis = rotationAxisRef.current
      if (activeMesh && speed > 0) {
        if (axis === 'x') {
          activeMesh.rotation.x += speed
        } else if (axis === 'y') {
          activeMesh.rotation.y += speed
        } else {
          activeMesh.rotation.z += speed
        }
        setCurrentModelQuaternion(getMeshQuaternion(activeMesh))
      } else if (activeMesh) {
        setCurrentModelQuaternion(getMeshQuaternion(activeMesh))
      }
      if (canRenderRef.current) {
        renderer.render(scene, camera)
      }
      animationId = window.requestAnimationFrame(tick)
    }
    tick()

    return () => {
      window.cancelAnimationFrame(animationId)
      if (resizeRaf) {
        window.cancelAnimationFrame(resizeRaf)
      }
      resizeObserver.disconnect()
      const activeMesh = activeMeshRef.current
      if (activeMesh) {
        scene.remove(activeMesh)
        activeMesh.geometry.dispose()
        activeMesh.material.dispose()
        activeMeshRef.current = null
      }
      setCurrentModelQuaternion(null)
      renderer.domElement.removeEventListener(
        'webglcontextlost',
        handleContextLost,
      )
      renderer.domElement.removeEventListener(
        'webglcontextrestored',
        handleContextRestored,
      )
      container.removeChild(renderer.domElement)
      renderer.dispose()
      loaderRef.current = null
      sceneRef.current = null
      ambientLightRef.current = null
      keyLightRef.current = null
      rimLightRef.current = null
    }
  }, [setCurrentModelQuaternion, setPreviewRenderError])

  useEffect(() => {
    if (!uploadedModel) {
      setLoadingModel(false)
      return
    }
    const scene = sceneRef.current
    if (!scene) return

    setLoadingModel(true)
    setModelError(null)

    const reader = new FileReader()
    reader.onerror = () => {
      setLoadingModel(false)
      setModelError(
        'モデルの読み込みに失敗しました。別のSTLファイルをお試しください。',
      )
    }
    reader.onload = (event) => {
      const result = event.target?.result
      try {
        if (!(result instanceof ArrayBuffer)) {
          throw new Error('Invalid file result')
        }

        let geometry: BufferGeometry
        try {
          geometry = parseSTL(result)
        } catch {
          const loader = loaderRef.current
          if (!loader) {
            throw new Error('STL loader not ready')
          }
          geometry = loader.parse(result)
          geometry.computeBoundingBox()
          geometry.center()
        }

        const material = createShadingMaterial(shadingPresetRef.current)
        const mesh = new Mesh(geometry, material)

        if (geometry.boundingBox) {
          const size = new Vector3()
          geometry.boundingBox.getSize(size)
          const maxDim = Math.max(size.x, size.y, size.z)
          if (maxDim > 0) {
            const scale = 5 / maxDim
            mesh.scale.multiplyScalar(scale)
          }
        }

        const previousMesh = activeMeshRef.current
        if (previousMesh) {
          scene.remove(previousMesh)
          previousMesh.geometry.dispose()
          previousMesh.material.dispose()
        }

        activeMeshRef.current = mesh
        scene.add(mesh)
        setCurrentModelQuaternion(getMeshQuaternion(mesh))
        setLoadingModel(false)
      } catch {
        setLoadingModel(false)
        setModelError(
          'モデルの読み込みに失敗しました。別のSTLファイルをお試しください。',
        )
      }
    }

    reader.readAsArrayBuffer(uploadedModel)
  }, [setCurrentModelQuaternion, setLoadingModel, setModelError, uploadedModel])

  useEffect(() => {
    const activeMesh = activeMeshRef.current
    if (!activeMesh) return

    const nextMaterial = createShadingMaterial(shadingPreset)
    const previousMaterial = activeMesh.material
    activeMesh.material = nextMaterial
    previousMaterial.dispose()
  }, [shadingPreset])

  useEffect(() => {
    const scene = sceneRef.current
    const ambientLight = ambientLightRef.current
    const keyLight = keyLightRef.current
    const rimLight = rimLightRef.current
    if (!scene || !ambientLight || !keyLight || !rimLight) return

    applyBackgroundPreset(
      backgroundPreset,
      scene,
      ambientLight,
      keyLight,
      rimLight,
    )
  }, [backgroundPreset])

  return <div ref={containerRef} className="relative z-0 h-full w-full" />
}
