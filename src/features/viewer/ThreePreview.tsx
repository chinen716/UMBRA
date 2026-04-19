import { useEffect, useRef } from 'react'
import {
  AmbientLight,
  BoxGeometry,
  Color,
  DirectionalLight,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from 'three'
import { STLLoader } from 'three-stdlib'

export function ThreePreview() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const loaderRef = useRef<STLLoader | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const scene = new Scene()
    scene.background = new Color('#101010')

    const camera = new PerspectiveCamera(45, 1, 0.1, 100)
    camera.position.set(0, 0.6, 2.6)

    const renderer = new WebGLRenderer({ antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    const ambientLight = new AmbientLight('#ffffff', 0.5)
    const keyLight = new DirectionalLight('#ffffff', 1.1)
    keyLight.position.set(2, 2, 3)
    scene.add(ambientLight, keyLight)

    const geometry = new BoxGeometry(1, 1, 1)
    const material = new MeshStandardMaterial({
      color: '#d4d4d8',
      roughness: 0.45,
      metalness: 0.15,
    })
    const mesh = new Mesh(geometry, material)
    scene.add(mesh)

    // STL loading will be wired in a future task.
    loaderRef.current = new STLLoader()

    const resize = () => {
      const width = container.clientWidth
      const height = container.clientHeight
      renderer.setSize(width, height)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }

    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)

    let animationId = 0
    const tick = () => {
      mesh.rotation.y += 0.008
      mesh.rotation.x += 0.003
      renderer.render(scene, camera)
      animationId = window.requestAnimationFrame(tick)
    }
    tick()

    return () => {
      window.cancelAnimationFrame(animationId)
      resizeObserver.disconnect()
      container.removeChild(renderer.domElement)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      loaderRef.current = null
    }
  }, [])

  return <div ref={containerRef} className="h-full w-full" />
}
