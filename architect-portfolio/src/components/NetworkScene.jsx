import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function NetworkScene() {
  const host = useRef(null)

  useEffect(() => {
    const container = host.current
    if (!container) return
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    camera.position.set(0, 0, 9)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7))
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const root = new THREE.Group()
    scene.add(root)
    const count = 82
    const points = []
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count)
      const theta = Math.sqrt(count * Math.PI) * phi
      const p = new THREE.Vector3(
        2.55 * Math.cos(theta) * Math.sin(phi),
        2.55 * Math.sin(theta) * Math.sin(phi),
        2.55 * Math.cos(phi),
      )
      points.push(p)
      positions.set([p.x, p.y, p.z], i * 3)
    }
    const nodeGeo = new THREE.BufferGeometry()
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const nodeMat = new THREE.PointsMaterial({ color: 0x83f3d0, size: 0.055, transparent: true, opacity: 0.95, sizeAttenuation: true })
    root.add(new THREE.Points(nodeGeo, nodeMat))

    const linePositions = []
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        if (points[i].distanceTo(points[j]) < 0.92) {
          linePositions.push(...points[i].toArray(), ...points[j].toArray())
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3))
    root.add(new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: 0x5b8caa, transparent: true, opacity: 0.22 })))

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.13, 2),
      new THREE.MeshBasicMaterial({ color: 0x142a37, wireframe: true, transparent: true, opacity: 0.48 }),
    )
    root.add(core)

    const ringMaterial = new THREE.MeshBasicMaterial({ color: 0x8d79ff, transparent: true, opacity: 0.42, side: THREE.DoubleSide })
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.008, 8, 180), ringMaterial)
    ring1.rotation.x = 1.05
    ring1.rotation.y = 0.35
    root.add(ring1)
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.28, 0.006, 8, 180), new THREE.MeshBasicMaterial({ color: 0x79e7d0, transparent: true, opacity: 0.28 }))
    ring2.rotation.x = 0.35
    ring2.rotation.y = 1.1
    root.add(ring2)

    const resize = () => {
      const w = Math.max(container.clientWidth, 1)
      const h = Math.max(container.clientHeight, 1)
      camera.aspect = w / h
      camera.position.z = w < 600 ? 10.6 : 9
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(container)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    const animate = () => {
      frame = requestAnimationFrame(animate)
      if (!reduceMotion) {
        root.rotation.y += 0.0017
        root.rotation.x = Math.sin(performance.now() * 0.00022) * 0.08
        ring1.rotation.z += 0.0008
        ring2.rotation.z -= 0.00055
        core.rotation.x += 0.0012
        core.rotation.y += 0.0016
      }
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      scene.traverse((obj) => {
        obj.geometry?.dispose()
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
        else obj.material?.dispose()
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div className="network-scene" ref={host} aria-label="Animated 3D network of connected systems" role="img" />
}
