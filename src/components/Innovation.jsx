import { motion } from 'motion/react'
import { Radio, Wifi, BrainCircuit, Mic } from 'lucide-react'

const innovations = [
  { icon: Radio, title: 'Real-Time Field Sensing', desc: '7-in-1 soil sensors capture NPK, pH, moisture, temperature, and EC directly from the field — ground truth, not assumptions.', tag: 'Hardware', color: '#10B981' },
  { icon: Wifi, title: 'LoRa Mesh Network', desc: 'Offline-first multi-hop communication. Sensor nodes relay data without internet — one gateway serves an entire village.', tag: 'Connectivity', color: '#34D399' },
  { icon: BrainCircuit, title: '11+ AI Agents', desc: 'Specialized agents for soil health, crop selection, weather, market intelligence, yield prediction — coordinated by a central orchestrator.', tag: 'Intelligence', color: '#6EE7B7' },
  { icon: Mic, title: 'Voice Interaction', desc: 'Farmers interact in their local language through voice. No technical literacy required — just ask and get contextual advice.', tag: 'Accessibility', color: '#FBBF24' },
]

export default function Innovation() {
  return (
    <section className="section" id="innovation" style={{ position: 'relative' }}>
      {/* Background Image Layer */}
      <div 
        style={{ 
          position: 'absolute', 
          inset: 0, 
          backgroundImage: 'url(/images/bg_innovation.png)', 
          backgroundSize: 'cover', 
          backgroundPosition: 'center', 
          opacity: 0.15,
          mixBlendMode: 'screen',
          pointerEvents: 'none'
        }} 
      />
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div className="section-header">
          <div className="section-label">
            <span className="dot" />
            Core Innovation
          </div>
          <h2 className="heading-lg">
            What Makes FarmXpert <span className="gradient-text">Different</span>
          </h2>
          <p className="body-lg">
            Four breakthrough innovations that set FarmXpert apart from every other agricultural platform.
          </p>
        </div>

        <div className="grid-2">
          {innovations.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card"
              style={{ padding: 32, position: 'relative' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
                <div className="icon-box icon-box-lg" style={{ background: `${item.color}12`, borderColor: `${item.color}25` }}>
                  <item.icon style={{ width: 24, height: 24, color: item.color }} />
                </div>
                <span className="tag" style={{ color: item.color, background: `${item.color}10`, border: `1px solid ${item.color}18` }}>
                  {item.tag}
                </span>
              </div>
              <h3 className="heading-md" style={{ marginBottom: 12 }}>{item.title}</h3>
              <p className="body-md">{item.desc}</p>
              <div style={{ position: 'absolute', bottom: 0, left: 32, right: 32, height: 2, background: `linear-gradient(90deg, ${item.color}, transparent)`, opacity: 0, transition: 'opacity 0.3s' }} className="glow-line" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
