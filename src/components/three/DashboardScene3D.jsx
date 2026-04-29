import { useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { RoundedBox, useTexture, Box } from '@react-three/drei'
import * as THREE from 'three'
import { useTheme } from '../../ThemeContext'

function LaptopMockup({ isDark }) {
  const groupRef = useRef()
  const texture = useTexture('/ppt_images/image22.png')

  useFrame((state) => {
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.05 - 0.1
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Screen */}
      <group position={[0, 0.8, -0.05]} rotation={[0.15, 0, 0]}>
        <RoundedBox args={[2.6, 1.7, 0.05]} radius={0.04}>
          <meshStandardMaterial color={isDark ? '#111827' : '#e5e7eb'} metalness={0.8} roughness={0.2} />
        </RoundedBox>
        {/* Real UI Screenshot */}
        <mesh position={[0, 0, 0.03]}>
          <planeGeometry args={[2.48, 1.55]} />
          <meshStandardMaterial map={texture} emissiveMap={texture} emissiveIntensity={0.6} color="#ffffff" roughness={0.4} />
        </mesh>
        {/* Camera dot */}
        <mesh position={[0, 0.78, 0.03]}>
          <circleGeometry args={[0.02, 16]} />
          <meshStandardMaterial color="#374151" />
        </mesh>
      </group>

      {/* Base/Keyboard */}
      <group position={[0, -0.05, 0.4]}>
        {/* Main laptop base */}
        <RoundedBox args={[2.8, 0.08, 1.8]} radius={0.04}>
          <meshStandardMaterial color={isDark ? '#374151' : '#d1d5db'} metalness={0.7} roughness={0.3} />
        </RoundedBox>

        {/* Trackpad indentation */}
        <RoundedBox args={[0.9, 0.01, 0.55]} radius={0.02} position={[0, 0.041, 0.45]}>
          <meshStandardMaterial color={isDark ? '#2d3748' : '#c3c8cf'} metalness={0.6} roughness={0.5} />
        </RoundedBox>
        
        {/* Keyboard well (recessed area) */}
        <RoundedBox args={[2.4, 0.01, 0.8]} radius={0.02} position={[0, 0.041, -0.3]}>
          <meshStandardMaterial color={isDark ? '#1f2937' : '#9ca3af'} metalness={0.5} roughness={0.7} />
        </RoundedBox>

        {/* Keys */}
        <group position={[0, 0.046, -0.3]}>
          {/* Spacebar */}
          <Box args={[0.8, 0.005, 0.12]} position={[0, 0, 0.28]}>
            <meshStandardMaterial color={isDark ? '#111827' : '#f3f4f6'} metalness={0.4} roughness={0.8} />
          </Box>
          {/* Bottom row left keys */}
          <Box args={[0.65, 0.005, 0.12]} position={[-0.78, 0, 0.28]}>
            <meshStandardMaterial color={isDark ? '#111827' : '#f3f4f6'} metalness={0.4} roughness={0.8} />
          </Box>
          {/* Bottom row right keys */}
          <Box args={[0.65, 0.005, 0.12]} position={[0.78, 0, 0.28]}>
            <meshStandardMaterial color={isDark ? '#111827' : '#f3f4f6'} metalness={0.4} roughness={0.8} />
          </Box>
          
          {/* Middle rows (simulated as solid blocks with grid lines via gaps) */}
          {[-0.12, 0.02, 0.16].map((z, i) => (
            <Box key={`row-${i}`} args={[2.2, 0.005, 0.12]} position={[0, 0, z]}>
              <meshStandardMaterial color={isDark ? '#111827' : '#f3f4f6'} metalness={0.4} roughness={0.8} />
            </Box>
          ))}

          {/* Top function row (smaller keys) */}
          <Box args={[2.2, 0.005, 0.08]} position={[0, 0, -0.3]}>
            <meshStandardMaterial color={isDark ? '#111827' : '#f3f4f6'} metalness={0.4} roughness={0.8} />
          </Box>
        </group>
      </group>

      {/* Hinge */}
      <RoundedBox args={[2.6, 0.06, 0.06]} radius={0.02} position={[0, 0, -0.05]}>
        <meshStandardMaterial color="#374151" metalness={0.7} roughness={0.3} />
      </RoundedBox>
    </group>
  )
}

export default function DashboardScene3D() {
  const { isDark } = useTheme()
  return (
    <div style={{ width: '100%', height: '100%', minHeight: 450 }}>
      <Canvas
        camera={{ position: [0, 1.5, 3.5], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
        dpr={[1, 1.5]}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
        }}
      >
        <ambientLight intensity={isDark ? 1.0 : 2.5} />
        <directionalLight position={[5, 5, 5]} intensity={isDark ? 1.5 : 3.0} color="#ffffff" />
        <directionalLight position={[-4, 3, -3]} intensity={isDark ? 0.6 : 1.2} color="#E0F2FE" />
        <pointLight position={[-3, 2, 3]} intensity={isDark ? 1.0 : 0.4} color="#10B981" />
        <pointLight position={[3, 2, -2]} intensity={isDark ? 0.5 : 0.3} color="#FBBF24" />
        <hemisphereLight intensity={isDark ? 0.5 : 1.8} color={isDark ? '#A7F3D0' : '#ffffff'} groundColor={isDark ? '#071410' : '#e0e0e0'} />
        <Suspense fallback={null}>
          <LaptopMockup isDark={isDark} />
        </Suspense>
      </Canvas>
    </div>
  )
}
