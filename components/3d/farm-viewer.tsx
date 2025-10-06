"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"
import type { SurfaceCalculation } from "@/lib/types"

interface FarmViewerProps {
  surface: SurfaceCalculation
}

export function FarmViewer({ surface }: FarmViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const controlsRef = useRef<OrbitControls | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    console.log("[v0] Initializing 3D scene")

    // Scene setup
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x87ceeb) // Sky blue
    sceneRef.current = scene

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      60,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      2000,
    )
    camera.position.set(50, 40, 50)
    camera.lookAt(0, 0, 0)
    cameraRef.current = camera

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.05
    controls.maxPolarAngle = Math.PI / 2 - 0.1
    controlsRef.current = controls

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight.position.set(50, 100, 50)
    directionalLight.castShadow = true
    directionalLight.shadow.camera.left = -100
    directionalLight.shadow.camera.right = 100
    directionalLight.shadow.camera.top = 100
    directionalLight.shadow.camera.bottom = -100
    directionalLight.shadow.mapSize.width = 2048
    directionalLight.shadow.mapSize.height = 2048
    scene.add(directionalLight)

    // Ground
    const groundSize = Math.max(Math.sqrt(surface.totalArea) * 1.5, 100)
    const groundGeometry = new THREE.PlaneGeometry(groundSize, groundSize)
    const groundMaterial = new THREE.MeshStandardMaterial({ color: 0x3a7d44, roughness: 0.8 })
    const ground = new THREE.Mesh(groundGeometry, groundMaterial)
    ground.rotation.x = -Math.PI / 2
    ground.receiveShadow = true
    scene.add(ground)

    // Calculate building dimensions
    const buildingWidth = Math.sqrt(surface.buildingArea * 0.6)
    const buildingDepth = surface.buildingArea / buildingWidth
    const buildingHeight = 4

    // Main building
    const buildingGeometry = new THREE.BoxGeometry(buildingWidth, buildingHeight, buildingDepth)
    const buildingMaterial = new THREE.MeshStandardMaterial({ color: 0x8b4513, roughness: 0.7 })
    const building = new THREE.Mesh(buildingGeometry, buildingMaterial)
    building.position.set(0, buildingHeight / 2, 0)
    building.castShadow = true
    building.receiveShadow = true
    scene.add(building)

    // Roof
    const roofGeometry = new THREE.ConeGeometry(buildingWidth * 0.8, 3, 4)
    const roofMaterial = new THREE.MeshStandardMaterial({ color: 0x8b0000, roughness: 0.6 })
    const roof = new THREE.Mesh(roofGeometry, roofMaterial)
    roof.position.set(0, buildingHeight + 1.5, 0)
    roof.rotation.y = Math.PI / 4
    roof.castShadow = true
    scene.add(roof)

    // Storage building
    const storageWidth = Math.sqrt(surface.storageArea * 0.8)
    const storageDepth = surface.storageArea / storageWidth
    const storageHeight = 3

    const storageGeometry = new THREE.BoxGeometry(storageWidth, storageHeight, storageDepth)
    const storageMaterial = new THREE.MeshStandardMaterial({ color: 0xa0522d, roughness: 0.7 })
    const storage = new THREE.Mesh(storageGeometry, storageMaterial)
    storage.position.set(buildingWidth / 2 + storageWidth / 2 + 2, storageHeight / 2, 0)
    storage.castShadow = true
    storage.receiveShadow = true
    scene.add(storage)

    // Outdoor enclosures
    const enclosureSize = Math.sqrt(surface.outdoorArea)
    const fenceHeight = 2
    const fenceMaterial = new THREE.MeshStandardMaterial({ color: 0x654321, roughness: 0.8 })

    // Create fence posts
    const postGeometry = new THREE.BoxGeometry(0.2, fenceHeight, 0.2)
    const numPosts = 20
    const perimeter = enclosureSize * 4
    const postSpacing = perimeter / numPosts

    for (let i = 0; i < numPosts; i++) {
      const post = new THREE.Mesh(postGeometry, fenceMaterial)
      const angle = (i / numPosts) * Math.PI * 2
      const radius = enclosureSize / 2
      post.position.set(
        Math.cos(angle) * radius - buildingWidth / 2,
        fenceHeight / 2,
        Math.sin(angle) * radius + buildingDepth / 2,
      )
      post.castShadow = true
      scene.add(post)
    }

    // Fence lines
    const fenceLineGeometry = new THREE.BoxGeometry(0.05, 0.1, enclosureSize * 1.5)
    for (let i = 0; i < 3; i++) {
      const fenceLine = new THREE.Mesh(fenceLineGeometry, fenceMaterial)
      fenceLine.position.set(-buildingWidth / 2 - enclosureSize / 2, 0.5 + i * 0.6, buildingDepth / 2)
      scene.add(fenceLine)
    }

    // Add trees for decoration
    const treePositions = [
      [-groundSize / 3, 0, -groundSize / 3],
      [groundSize / 3, 0, -groundSize / 3],
      [-groundSize / 3, 0, groundSize / 3],
      [groundSize / 3, 0, groundSize / 3],
    ]

    treePositions.forEach(([x, y, z]) => {
      // Tree trunk
      const trunkGeometry = new THREE.CylinderGeometry(0.5, 0.7, 4, 8)
      const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x4a3728 })
      const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial)
      trunk.position.set(x, 2, z)
      trunk.castShadow = true
      scene.add(trunk)

      // Tree foliage
      const foliageGeometry = new THREE.SphereGeometry(3, 8, 8)
      const foliageMaterial = new THREE.MeshStandardMaterial({ color: 0x2d5016 })
      const foliage = new THREE.Mesh(foliageGeometry, foliageMaterial)
      foliage.position.set(x, 6, z)
      foliage.castShadow = true
      scene.add(foliage)
    })

    // Add labels
    const createLabel = (text: string, position: THREE.Vector3) => {
      const canvas = document.createElement("canvas")
      const context = canvas.getContext("2d")!
      canvas.width = 256
      canvas.height = 64
      context.fillStyle = "rgba(255, 255, 255, 0.9)"
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = "black"
      context.font = "bold 20px Arial"
      context.textAlign = "center"
      context.fillText(text, 128, 40)

      const texture = new THREE.CanvasTexture(canvas)
      const spriteMaterial = new THREE.SpriteMaterial({ map: texture })
      const sprite = new THREE.Sprite(spriteMaterial)
      sprite.position.copy(position)
      sprite.scale.set(8, 2, 1)
      scene.add(sprite)
    }

    createLabel("Bâtiment principal", new THREE.Vector3(0, buildingHeight + 4, 0))
    createLabel("Stockage", new THREE.Vector3(buildingWidth / 2 + storageWidth / 2 + 2, storageHeight + 2, 0))
    createLabel("Enclos extérieur", new THREE.Vector3(-buildingWidth / 2 - enclosureSize / 3, 3, buildingDepth / 2))

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)
      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current) return
      const width = containerRef.current.clientWidth
      const height = containerRef.current.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    window.addEventListener("resize", handleResize)

    console.log("[v0] 3D scene initialized successfully")

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize)
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement)
      }
      renderer.dispose()
      controls.dispose()
    }
  }, [surface])

  return <div ref={containerRef} className="h-full w-full" />
}
