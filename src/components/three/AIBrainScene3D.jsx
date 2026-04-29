import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sphere, Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { useTheme } from '../../ThemeContext'

/* ── Neural Node ─────────────────────────── */
function NeuralNode({ position, color = '#10B981', size = 0.06 }) {
  const ref = useRef()
  useFrame((state) => {
    const scale = 1 + Math.sin(state.clock.elapsedTime * 2 + position[0] * 5) * 0.2
    ref.current.scale.setScalar(scale)
  })
  return (
    <Sphere ref={ref} args={[size, 12, 12]} position={position}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.5}
        transparent
        opacity={0.8}
      />
    </Sphere>
  )
}

/* ── Connection Line ─────────────────────── */
function ConnectionLine({ start, end, color = '#10B981' }) {
  const ref = useRef()
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(...start),
      new THREE.Vector3(...end),
    ])
    return geo
  }, [start, end])

  useFrame((state) => {
    ref.current.material.opacity = 0.15 + Math.sin(state.clock.elapsedTime * 3 + start[0] * 10) * 0.1
  })

  return (
    <line ref={ref} geometry={geometry}>
      <lineBasicMaterial color={color} transparent opacity={0.2} />
    </line>
  )
}

/* ── Pulse Ring ───────────────────────────── */
function PulseRing({ position, color = '#10B981' }) {
  const ref = useRef()
  useFrame((state) => {
    const s = 1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.3
    ref.current.scale.setScalar(s)
    ref.current.material.opacity = 0.3 - Math.sin(state.clock.elapsedTime * 1.5) * 0.15
  })
  return (
    <mesh ref={ref} position={position} rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.5, 0.52, 32]} />
      <meshBasicMaterial color={color} transparent opacity={0.2} side={THREE.DoubleSide} />
    </mesh>
  )
}

/* ── Agent Orbit Node (replaces Text labels) ── */
function AgentOrbitNode({ position, color, size = 0.1 }) {
  return (
    <Float speed={2} floatIntensity={0.3}>
      <group position={position}>
        <NeuralNode position={[0, 0, 0]} color={color} size={size} />
        {/* Glow ring around the agent node */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[size + 0.04, size + 0.06, 16]} />
          <meshBasicMaterial color={color} transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </Float>
  )
}

/* ── Main AI Brain Scene ─────────────────── */
function AIBrainContent({ isDark }) {
  const brainRef = useRef()
  useFrame((state) => {
    brainRef.current.rotation.y = state.clock.elapsedTime * 0.15
    brainRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.05
  })

  // Generate nodes on a sphere
  const nodes = useMemo(() => {
    const pts = []
    const count = 40
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count)
      const theta = Math.sqrt(count * Math.PI) * phi
      const r = 0.8 + Math.random() * 0.3
      pts.push([
        r * Math.cos(theta) * Math.sin(phi),
        r * Math.sin(theta) * Math.sin(phi),
        r * Math.cos(phi),
      ])
    }
    return pts
  }, [])

  // Generate connections
  const connections = useMemo(() => {
    const conns = []
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = Math.sqrt(
          (nodes[i][0] - nodes[j][0]) ** 2 +
          (nodes[i][1] - nodes[j][1]) ** 2 +
          (nodes[i][2] - nodes[j][2]) ** 2
        )
        if (dist < 0.7) conns.push([nodes[i], nodes[j]])
      }
    }
    return conns
  }, [nodes])

  // Background particles
  const bgParticles = useMemo(() => {
    const pos = new Float32Array(500 * 3)
    for (let i = 0; i < 500; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 6
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6
    }
    return pos
  }, [])

  const agentNodes = [
    { pos: [0, 1.5, 0], color: '#FBBF24', size: 0.14 },
    { pos: [1.5, 0.5, 0], color: '#10B981', size: 0.1 },
    { pos: [-1.5, 0.5, 0], color: '#34D399', size: 0.1 },
    { pos: [0, 0.5, 1.5], color: '#6EE7B7', size: 0.1 },
    { pos: [1, -0.8, 0.8], color: '#A7F3D0', size: 0.1 },
    { pos: [-1, -0.8, 0.8], color: '#D1FAE5', size: 0.1 },
  ]

  return (
    <>
      <ambientLight intensity={isDark ? 0.8 : 2.0} />
      <pointLight position={[0, 0, 0]} intensity={isDark ? 2.0 : 1.0} color="#10B981" />
      <pointLight position={[3, 3, 3]} intensity={isDark ? 1.0 : 0.5} color="#FBBF24" />
      <pointLight position={[-3, -2, 3]} intensity={isDark ? 0.6 : 0.4} color="#34D399" />
      <directionalLight position={[5, 5, 5]} intensity={isDark ? 0.8 : 2.0} color="#ffffff" />
      <hemisphereLight intensity={isDark ? 0.5 : 1.5} color={isDark ? '#6EE7B7' : '#ffffff'} groundColor={isDark ? '#071410' : '#e0e0e0'} />

      <group ref={brainRef}>
        {/* Core glow */}
        <Sphere args={[0.15, 16, 16]}>
          <meshStandardMaterial color="#FBBF24" emissive="#FBBF24" emissiveIntensity={2} transparent opacity={0.7} />
        </Sphere>

        <PulseRing position={[0, 0, 0]} color="#10B981" />
        <PulseRing position={[0, 0, 0]} color="#34D399" />

        {/* Neural nodes */}
        {nodes.map((pos, i) => (
          <NeuralNode key={i} position={pos} color={i % 3 === 0 ? '#FBBF24' : '#10B981'} />
        ))}

        {/* Connections */}
        {connections.map((conn, i) => (
          <ConnectionLine key={i} start={conn[0]} end={conn[1]} />
        ))}
      </group>

      {/* Agent orbit nodes (no Text — pure geometry) */}
      {agentNodes.map((a, i) => (
        <AgentOrbitNode key={i} position={a.pos} color={a.color} size={a.size} />
      ))}

      {/* Background particles */}
      <Points positions={bgParticles} stride={3}>
        <PointMaterial transparent color="#10B981" size={0.01} sizeAttenuation depthWrite={false} opacity={0.15} />
      </Points>
    </>
  )
}

export default function AIBrainScene3D() {
  const { isDark } = useTheme()
  return (
    <div style={{ width: '100%', height: '100%', minHeight: 500 }}>
      <Canvas
        camera={{ position: [0, 0, 4], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
        dpr={[1, 1.5]}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
        }}
      >
        <AIBrainContent isDark={isDark} />
      </Canvas>
    </div>
  )
}
