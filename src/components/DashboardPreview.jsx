import { Suspense } from 'react'
import { motion } from 'motion/react'
import DashboardScene3D from './three/DashboardScene3D'

export default function DashboardPreview() {
  return (
    <section className="section" id="dashboard">
      <div className="container">
        <div className="section-header">
          <div className="section-label">
            <span className="dot" />
            Live Dashboard
          </div>
          <h2 className="heading-lg">
            Your Farm at a <span className="gradient-text">Glance</span>
          </h2>
          <p className="body-lg">
            Beautiful, real-time dashboard showing soil analytics, weather forecasts, AI recommendations, and smart alerts — accessible from any device.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="canvas-container"
          style={{ height: 550 }}
        >
          <div className="canvas-glow" />
          <Suspense fallback={<div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div className="spinner" /></div>}>
            <DashboardScene3D />
          </Suspense>
        </motion.div>
      </div>
    </section>
  )
}
