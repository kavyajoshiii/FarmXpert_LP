import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Box, Cylinder, Sphere, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { useTheme } from '../../ThemeContext'

/* ── Connected Sensor Node Assembly ──────── */
function SensorNodeAssembly() {
  const groupRef = useRef()

  // Gentle idle float
  useFrame((state) => {
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.05
  })

  return (
    <group ref={groupRef}>
      {/* ═══════════════════════════════════════
          BASE PLATFORM — mounting board
         ═══════════════════════════════════════ */}
      <RoundedBox args={[2.4, 0.08, 1.6]} radius={0.04} position={[0, 0, 0]}>
        <meshStandardMaterial color="#1a2332" metalness={0.6} roughness={0.3} />
      </RoundedBox>
      {/* Platform edge accent */}
      <RoundedBox args={[2.44, 0.04, 1.64]} radius={0.04} position={[0, -0.04, 0]}>
        <meshStandardMaterial color="#0f1a24" metalness={0.5} roughness={0.4} />
      </RoundedBox>
      {/* Mounting feet */}
      {[[-1.05, -0.1, -0.65], [1.05, -0.1, -0.65], [-1.05, -0.1, 0.65], [1.05, -0.1, 0.65]].map((pos, i) => (
        <Cylinder key={`foot-${i}`} args={[0.06, 0.08, 0.08, 8]} position={pos}>
          <meshStandardMaterial color="#374151" metalness={0.7} roughness={0.3} />
        </Cylinder>
      ))}

      {/* ═══════════════════════════════════════
          ESP32 — Central MCU (center of board)
         ═══════════════════════════════════════ */}
      <group position={[0, 0.1, 0]}>
        <RoundedBox args={[0.7, 0.06, 0.45]} radius={0.02}>
          <meshStandardMaterial color="#1a1a2e" metalness={0.7} roughness={0.3} />
        </RoundedBox>
        {/* Main chip */}
        <Box args={[0.18, 0.03, 0.18]} position={[0.05, 0.045, 0]}>
          <meshStandardMaterial color="#2d2d3d" metalness={0.9} roughness={0.15} />
        </Box>
        {/* Secondary chip */}
        <Box args={[0.1, 0.02, 0.08]} position={[-0.18, 0.04, 0.1]}>
          <meshStandardMaterial color="#333" metalness={0.8} roughness={0.2} />
        </Box>
        {/* USB-C port */}
        <Box args={[0.1, 0.04, 0.06]} position={[-0.32, 0.03, 0]}>
          <meshStandardMaterial color="#888" metalness={0.95} roughness={0.05} />
        </Box>
        {/* Status LED — pulsing green */}
        <Sphere args={[0.018, 8, 8]} position={[0.25, 0.05, 0.15]}>
          <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={3} />
        </Sphere>
        {/* Power LED — amber */}
        <Sphere args={[0.015, 8, 8]} position={[0.25, 0.05, -0.12]}>
          <meshStandardMaterial color="#FBBF24" emissive="#FBBF24" emissiveIntensity={2} />
        </Sphere>
        {/* Pin headers — left side */}
        {Array.from({ length: 10 }).map((_, i) => (
          <Cylinder key={`pin-l-${i}`} args={[0.006, 0.006, 0.06, 4]} position={[-0.3 + i * 0.06, -0.05, 0.2]}>
            <meshStandardMaterial color="#C0A050" metalness={0.95} roughness={0.05} />
          </Cylinder>
        ))}
        {/* Pin headers — right side */}
        {Array.from({ length: 10 }).map((_, i) => (
          <Cylinder key={`pin-r-${i}`} args={[0.006, 0.006, 0.06, 4]} position={[-0.3 + i * 0.06, -0.05, -0.2]}>
            <meshStandardMaterial color="#C0A050" metalness={0.95} roughness={0.05} />
          </Cylinder>
        ))}
      </group>

      {/* ═══════════════════════════════════════
          WIRES — connecting ESP32 to components
         ═══════════════════════════════════════ */}
      {/* Wire to Soil Sensor (left) */}
      <WireConnection from={[-0.35, 0.08, 0]} to={[-0.95, 0.08, 0]} color="#10B981" />
      {/* Wire to LoRa (right) */}
      <WireConnection from={[0.35, 0.08, 0]} to={[0.85, 0.08, -0.1]} color="#6EE7B7" />
      {/* Wire to DHT22 (front-right) */}
      <WireConnection from={[0.15, 0.08, 0.22]} to={[0.55, 0.08, 0.55]} color="#34D399" />
      {/* Wire to Battery (back) */}
      <WireConnection from={[0, 0.08, -0.22]} to={[0, 0.08, -0.55]} color="#FBBF24" />

      {/* ═══════════════════════════════════════
          SOIL SENSOR CONNECTOR (left side)
         ═══════════════════════════════════════ */}
      <group position={[-1.05, 0.08, 0]}>
        {/* Connector block on board */}
        <Box args={[0.15, 0.08, 0.12]} position={[0.05, 0.04, 0]}>
          <meshStandardMaterial color="#1F2937" metalness={0.6} roughness={0.4} />
        </Box>
        {/* Probe cable exit */}
        <Cylinder args={[0.025, 0.025, 0.15, 8]} position={[-0.05, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color="#374151" metalness={0.5} roughness={0.5} />
        </Cylinder>
        {/* Soil probe — extending down from board */}
        <Cylinder args={[0.035, 0.035, 0.7, 8]} position={[-0.15, -0.3, 0]}>
          <meshStandardMaterial color="#4B5563" metalness={0.7} roughness={0.3} />
        </Cylinder>
        <Cylinder args={[0.03, 0.012, 0.25, 8]} position={[-0.15, -0.72, 0]}>
          <meshStandardMaterial color="#047857" metalness={0.6} roughness={0.4} />
        </Cylinder>
        {/* Probe tip glow */}
        <Sphere args={[0.015, 8, 8]} position={[-0.15, -0.86, 0]}>
          <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={2} />
        </Sphere>
        {/* Label area */}
        <Box args={[0.06, 0.04, 0.06]} position={[-0.15, 0.02, 0]}>
          <meshStandardMaterial color="#059669" emissive="#059669" emissiveIntensity={0.5} />
        </Box>
      </group>

      {/* ═══════════════════════════════════════
          LoRa MODULE + ANTENNA (right side)
         ═══════════════════════════════════════ */}
      <group position={[0.95, 0.08, -0.15]}>
        <RoundedBox args={[0.3, 0.05, 0.22]} radius={0.01}>
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.25} />
        </RoundedBox>
        {/* RF chip */}
        <Box args={[0.08, 0.02, 0.08]} position={[0, 0.035, 0]}>
          <meshStandardMaterial color="#333" metalness={0.85} roughness={0.15} />
        </Box>
        {/* Antenna mount */}
        <Cylinder args={[0.025, 0.025, 0.06, 8]} position={[0.1, 0.06, 0.08]}>
          <meshStandardMaterial color="#555" metalness={0.8} roughness={0.2} />
        </Cylinder>
        {/* Antenna rod */}
        <Cylinder args={[0.008, 0.005, 0.55, 6]} position={[0.1, 0.37, 0.08]}>
          <meshStandardMaterial color="#6EE7B7" metalness={0.8} roughness={0.15} />
        </Cylinder>
        {/* Antenna tip */}
        <Sphere args={[0.015, 8, 8]} position={[0.1, 0.66, 0.08]}>
          <meshStandardMaterial color="#6EE7B7" emissive="#6EE7B7" emissiveIntensity={2} />
        </Sphere>
        {/* Signal indicator */}
        <Sphere args={[0.01, 8, 8]} position={[-0.08, 0.035, -0.06]}>
          <meshStandardMaterial color="#34D399" emissive="#34D399" emissiveIntensity={2.5} />
        </Sphere>
      </group>

      {/* ═══════════════════════════════════════
          DHT22 SENSOR (front-right)
         ═══════════════════════════════════════ */}
      <group position={[0.55, 0.08, 0.55]}>
        <RoundedBox args={[0.2, 0.06, 0.16]} radius={0.02}>
          <meshStandardMaterial color="#e8e8e8" metalness={0.3} roughness={0.6} />
        </RoundedBox>
        {/* Ventilation slots */}
        {[-0.04, 0, 0.04].map((x, i) => (
          <Box key={`vent-${i}`} args={[0.02, 0.07, 0.005]} position={[x, 0, 0.08]}>
            <meshStandardMaterial color="#c0c0c0" metalness={0.4} roughness={0.5} />
          </Box>
        ))}
        {/* Pins */}
        {[-0.04, 0, 0.04].map((x, i) => (
          <Cylinder key={`dht-pin-${i}`} args={[0.005, 0.005, 0.08, 4]} position={[x, -0.06, 0]}>
            <meshStandardMaterial color="#C0A050" metalness={0.9} roughness={0.1} />
          </Cylinder>
        ))}
      </group>

      {/* ═══════════════════════════════════════
          BATTERY + CHARGE CONTROLLER (back)
         ═══════════════════════════════════════ */}
      <group position={[0, 0.08, -0.6]}>
        {/* Li-Po Battery */}
        <RoundedBox args={[0.55, 0.1, 0.3]} radius={0.02}>
          <meshStandardMaterial color="#2d3748" metalness={0.5} roughness={0.4} />
        </RoundedBox>
        {/* Battery label stripe */}
        <Box args={[0.5, 0.005, 0.15]} position={[0, 0.055, 0]}>
          <meshStandardMaterial color="#FBBF24" emissive="#FBBF24" emissiveIntensity={0.3} transparent opacity={0.4} />
        </Box>
        {/* Charge controller board */}
        <Box args={[0.2, 0.03, 0.12]} position={[0.35, 0.04, 0]}>
          <meshStandardMaterial color="#1a472a" metalness={0.6} roughness={0.4} />
        </Box>
        {/* USB charging port */}
        <Box args={[0.06, 0.03, 0.04]} position={[0.46, 0.04, 0]}>
          <meshStandardMaterial color="#888" metalness={0.9} roughness={0.1} />
        </Box>
        {/* Charge LED */}
        <Sphere args={[0.01, 8, 8]} position={[0.35, 0.06, 0.04]}>
          <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={2} />
        </Sphere>
      </group>

      {/* ═══════════════════════════════════════
          SOLAR PANEL (mounted above on bracket)
         ═══════════════════════════════════════ */}
      <group position={[0, 0, 0]}>
        {/* Support bracket — back */}
        <Cylinder args={[0.02, 0.02, 0.65, 6]} position={[-0.35, 0.37, -0.55]} rotation={[0.15, 0, 0]}>
          <meshStandardMaterial color="#4B5563" metalness={0.6} roughness={0.3} />
        </Cylinder>
        <Cylinder args={[0.02, 0.02, 0.65, 6]} position={[0.35, 0.37, -0.55]} rotation={[0.15, 0, 0]}>
          <meshStandardMaterial color="#4B5563" metalness={0.6} roughness={0.3} />
        </Cylinder>
        {/* Cross bar */}
        <Cylinder args={[0.015, 0.015, 0.75, 6]} position={[0, 0.65, -0.5]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color="#4B5563" metalness={0.6} roughness={0.3} />
        </Cylinder>
        {/* Solar panel */}
        <group position={[0, 0.72, -0.5]} rotation={[0.4, 0, 0]}>
          <Box args={[0.9, 0.025, 0.55]}>
            <meshStandardMaterial color="#1e3a5f" metalness={0.9} roughness={0.08} />
          </Box>
          {/* Panel frame */}
          <Box args={[0.93, 0.03, 0.58]}>
            <meshStandardMaterial color="#374151" metalness={0.7} roughness={0.3} />
          </Box>
          {/* Grid lines */}
          {[-0.15, 0, 0.15].map((z, i) => (
            <Box key={`grid-h-${i}`} args={[0.88, 0.027, 0.003]} position={[0, 0.001, z]}>
              <meshStandardMaterial color="#2a4a6f" metalness={0.5} />
            </Box>
          ))}
          {[-0.25, 0, 0.25].map((x, i) => (
            <Box key={`grid-v-${i}`} args={[0.003, 0.027, 0.53]} position={[x, 0.001, 0]}>
              <meshStandardMaterial color="#2a4a6f" metalness={0.5} />
            </Box>
          ))}
          {/* Solar cable */}
          <Cylinder args={[0.01, 0.01, 0.3, 6]} position={[0.3, -0.15, 0.2]} rotation={[0.5, 0, 0]}>
            <meshStandardMaterial color="#FBBF24" metalness={0.4} roughness={0.6} />
          </Cylinder>
        </group>
      </group>
    </group>
  )
}

/* ── Wire Connection (curved tube between two points) ── */
function WireConnection({ from, to, color = '#10B981' }) {
  const midY = Math.max(from[1], to[1]) + 0.04
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(...from),
    new THREE.Vector3((from[0]+to[0])/2, midY, (from[2]+to[2])/2),
    new THREE.Vector3(...to),
  ])
  return (
    <mesh>
      <tubeGeometry args={[curve, 16, 0.008, 6, false]} />
      <meshStandardMaterial color={color} metalness={0.4} roughness={0.6} />
    </mesh>
  )
}

export default function HardwareScene3D() {
  const { isDark } = useTheme()
  return (
    <div style={{ width: '100%', height: '100%', minHeight: 450 }}>
      <Canvas
        camera={{ position: [2.5, 2, 2.5], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
        dpr={[1, 1.5]}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
        }}
      >
        <ambientLight intensity={isDark ? 1.2 : 2.5} />
        <directionalLight position={[5, 8, 5]} intensity={isDark ? 1.5 : 3.0} color="#ffffff" />
        <directionalLight position={[-5, 5, -3]} intensity={isDark ? 0.8 : 1.5} color="#E0F2FE" />
        <pointLight position={[-3, 4, 3]} intensity={isDark ? 1.2 : 0.5} color="#10B981" />
        <pointLight position={[3, 2, -3]} intensity={isDark ? 0.8 : 0.4} color="#FBBF24" />
        <pointLight position={[0, -2, 0]} intensity={isDark ? 0.5 : 0.8} color={isDark ? '#34D399' : '#ffffff'} />
        <hemisphereLight intensity={isDark ? 0.6 : 2.0} color={isDark ? '#A7F3D0' : '#ffffff'} groundColor={isDark ? '#071410' : '#e0e0e0'} />

        <SensorNodeAssembly />

        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={2}
          maxDistance={6}
          autoRotate
          autoRotateSpeed={1.5}
          minPolarAngle={0.3}
          maxPolarAngle={Math.PI / 1.8}
        />
      </Canvas>
    </div>
  )
}
