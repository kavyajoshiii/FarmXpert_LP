import { Suspense } from 'react'
import { motion } from 'motion/react'
import { BrainCircuit, Leaf, CloudSun, TrendingUp, ShoppingCart, Bug, Droplets } from 'lucide-react'
import AIBrainScene3D from './three/AIBrainScene3D'

const agents = [
  { icon: BrainCircuit, name: 'Central Orchestrator', desc: 'Combines all agent outputs into a single conflict-free decision', color: '#FBBF24' },
  { icon: Leaf, name: 'Soil Health Agent', desc: 'Analyzes NPK, pH, moisture, and electrical conductivity', color: '#10B981' },
  { icon: CloudSun, name: 'Weather Watcher', desc: 'Monitors atmospheric conditions and forecasts', color: '#34D399' },
  { icon: TrendingUp, name: 'Yield Predictor', desc: 'Estimates expected output and profitability', color: '#6EE7B7' },
  { icon: ShoppingCart, name: 'Market Intelligence', desc: 'Tracks market demand and pricing', color: '#A7F3D0' },
  { icon: Bug, name: 'Pest & Disease Agent', desc: 'Detects and warns about pest risks', color: '#F59E0B' },
  { icon: Droplets, name: 'Irrigation Planner', desc: 'Optimizes water usage based on soil data', color: '#FBBF24' },
]

export default function AIIntelligence() {
  return (
    <section className="section" id="architecture" style={{ background: 'var(--bg-elevated)', position: 'relative' }}>
      {/* Background Image Layer */}
      <div 
        style={{ 
          position: 'absolute', 
          inset: 0, 
          backgroundImage: 'url(/images/farm_hero_bg_2.png)', 
          backgroundSize: 'cover', 
          backgroundPosition: 'center', 
          opacity: 0.08,
          mixBlendMode: 'luminosity',
          pointerEvents: 'none'
        }} 
      />
      <div className="glow-green" style={{ position: 'absolute', inset: 0 }} />
      <div className="glow-amber" style={{ position: 'absolute', inset: 0 }} />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div className="grid-split">
          {/* Left — 3D Brain */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="canvas-container ai-3d"
            style={{ height: 500, order: 1 }}
          >
            <Suspense fallback={<div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div className="spinner" /></div>}>
              <AIBrainScene3D />
            </Suspense>
          </motion.div>

          {/* Right — Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ order: 2, minWidth: 0, overflow: 'hidden' }}
          >
            <div className="section-label" style={{ marginBottom: 20 }}>
              <span className="dot" />
              AI Intelligence Engine
            </div>
            <h2 className="heading-lg" style={{ marginBottom: 20 }}>
              Multi-Agent <span className="gradient-text">AI Brain</span>
            </h2>
            <p className="body-lg" style={{ marginBottom: 40 }}>
              11+ specialized AI agents collaborate under a central orchestrator to deliver accurate, context-aware farming recommendations.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {agents.map((agent, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: 12, borderRadius: 12, transition: 'background 0.2s', cursor: 'default' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(16,185,129,0.05)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div className="icon-box icon-box-sm" style={{ background: `${agent.color}10`, borderColor: `${agent.color}20`, flexShrink: 0 }}>
                    <agent.icon style={{ width: 16, height: 16, color: agent.color }} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <span className="heading-sm" style={{ display: 'block' }}>{agent.name}</span>
                    <span className="body-sm" style={{ display: 'block' }}>{agent.desc}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .ai-3d { display: none !important; }
        }
      `}</style>
    </section>
  )
}
