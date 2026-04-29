import { Suspense, useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Points, PointMaterial, useFBX, useTexture, Center, Bounds } from '@react-three/drei'
import * as THREE from 'three'
import { useTheme } from '../../ThemeContext'

/* ── Farm FBX Model ───────────────────────── */
function FarmModel() {
  const fbx = useFBX('/models/farm_lowpoly.fbx')
  const texture = useTexture('/models/farm_texture.jpg')

  useEffect(() => {
    if (fbx && texture) {
      texture.flipY = false;
      texture.colorSpace = THREE.SRGBColorSpace;

      fbx.traverse((child) => {
        if (child.isMesh) {
          let targetColor = new THREE.Color('#ffffff')
          
          // Try to identify the ground mesh by name
          const nameLower = child.name.toLowerCase()
          const isGroundByName = nameLower.includes('ground') || nameLower.includes('plane') || nameLower.includes('base') || nameLower.includes('terrain')
          
          // Or identify by bounding box (wide and relatively flat)
          let isGroundByShape = false
          if (child.geometry && !isGroundByName) {
            child.geometry.computeBoundingBox()
            const box = child.geometry.boundingBox
            if (box) {
              const size = new THREE.Vector3()
              box.getSize(size)
              if (size.x > 50 && size.z > 50 && size.y < 5) {
                isGroundByShape = true
              }
            }
          }

          if (isGroundByName || isGroundByShape) {
            targetColor = new THREE.Color('#4ade80') // Green tint for the ground
          }

          if (Array.isArray(child.material)) {
            child.material.forEach(mat => {
              mat.map = texture
              mat.color = targetColor
              mat.needsUpdate = true
            })
          } else if (child.material) {
            child.material.map = texture
            child.material.color = targetColor
            child.material.needsUpdate = true
          } else {
            child.material = new THREE.MeshStandardMaterial({
              map: texture,
              color: targetColor,
            })
          }
          child.castShadow = true
          child.receiveShadow = true
        }
      })
    }
  }, [fbx, texture])

  return (
    <Center top position={[0, -0.5, 0]}>
      {/* We apply an initial scale down in case the model is massive, then Center handles the bounding box positioning. */}
      <primitive object={fbx} scale={0.005} />
    </Center>
  )
}

/* ── Data Particles ───────────────────────── */
function DataParticles({ count = 200 }) {
  const points = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 8
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8
    }
    return positions
  }, [count])

  const ref = useRef()
  useFrame((state) => {
    ref.current.rotation.y = state.clock.elapsedTime * 0.02
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.05
  })

  return (
    <Points ref={ref} positions={points} stride={3}>
      <PointMaterial transparent color="#34D399" size={0.02} sizeAttenuation depthWrite={false} opacity={0.4} />
    </Points>
  )
}

/* ── Main Scene ───────────────────────────── */
function FarmSceneContent({ isDark }) {
  return (
    <>
      <ambientLight intensity={isDark ? 1.0 : 2.0} />
      <directionalLight position={[5, 8, 5]} intensity={isDark ? 1.5 : 2.5} color={isDark ? '#FFF8E1' : '#ffffff'} />
      <directionalLight position={[-4, 6, -4]} intensity={isDark ? 0.7 : 1.2} color="#E0F2FE" />
      <pointLight position={[-3, 3, -3]} intensity={isDark ? 1.0 : 0.6} color="#10B981" />
      <pointLight position={[3, 2, 3]} intensity={isDark ? 0.8 : 0.5} color="#34D399" />
      <pointLight position={[0, 4, 0]} intensity={isDark ? 0.5 : 0.8} color="#FBBF24" />
      <hemisphereLight intensity={isDark ? 0.7 : 1.5} color={isDark ? '#A7F3D0' : '#ffffff'} groundColor={isDark ? '#071410' : '#a5d6a7'} />

      <Suspense fallback={null}>
        <Bounds fit clip observe margin={1.2}>
          <FarmModel />
        </Bounds>
      </Suspense>

      <DataParticles count={300} />
    </>
  )
}

export default function FarmScene3D() {
  const { isDark } = useTheme()
  return (
    <div style={{ width: '100%', height: '100%', minHeight: 500 }}>
      <Canvas
        camera={{ position: [6, 8, 6], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
        dpr={[1, 1.5]}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
        }}
      >
        <FarmSceneContent isDark={isDark} />

        <OrbitControls
          makeDefault
          enableZoom={true}
          enablePan={true}
          minDistance={1}
          maxDistance={30}
          autoRotate
          autoRotateSpeed={0.8}
          minPolarAngle={0}
          maxPolarAngle={Math.PI / 2.2}
        />
      </Canvas>
    </div>
  )
}
