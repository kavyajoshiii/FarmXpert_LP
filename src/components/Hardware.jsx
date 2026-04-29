import { Suspense } from 'react'
import { motion } from 'motion/react'
import HardwareScene3D from './three/HardwareScene3D'

const components = [
  { name: 'ESP32', desc: 'Main microcontroller — processes sensor data and manages mesh communication' },
  { name: '7-in-1 Soil Sensor', desc: 'Measures NPK, pH, moisture, temperature, and electrical conductivity' },
  { name: 'DHT22 Sensor', desc: 'Monitors ambient air temperature and humidity' },
  { name: 'LoRa Module', desc: 'Long-range wireless communication for offline mesh networking' },
  { name: 'Solar Panel', desc: 'Powers the entire node — no external electricity required' },
  { name: 'Battery + Controller', desc: 'Stores solar energy for 24/7 uninterrupted operation' },
]

export default function Hardware() {
  return (
    <section className="section" id="hardware">
      <div className="container">
        <div className="grid-split">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="section-label" style={{ marginBottom: 20 }}>
              <span className="dot" />
              Hardware Showcase
            </div>
            <h2 className="heading-lg" style={{ marginBottom: 20 }}>
              Field-Grade <span className="gradient-text">Sensor Nodes</span>
            </h2>
            <p className="body-lg" style={{ marginBottom: 40, maxWidth: 480 }}>
              Each node is solar-powered, weather-resistant, and capable of mesh communication — designed for remote rural farms.
            </p>

            <div className="grid-2" style={{ gap: 8 }}>
              {components.map((comp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: 12, borderRadius: 12 }}
                >
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#34D399', marginTop: 6, flexShrink: 0 }} />
                  <div>
                    <h4 className="heading-sm">{comp.name}</h4>
                    <p className="body-sm">{comp.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — 3D Scene */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="canvas-container hardware-3d"
            style={{ height: 500 }}
          >
            <div className="canvas-glow" />
            <Suspense fallback={<div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div className="spinner" /></div>}>
              <HardwareScene3D />
            </Suspense>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .hardware-3d { display: none !important; }
        }
      `}</style>
    </section>
  )
}
