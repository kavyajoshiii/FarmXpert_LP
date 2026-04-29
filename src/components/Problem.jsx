import { motion } from 'motion/react'
import { Droplets, FlaskConical, Wifi, CloudRain, TrendingDown } from 'lucide-react'

const problems = [
  { icon: Droplets, title: 'Water Wastage', desc: 'Up to 60% of irrigation water is wasted due to lack of soil moisture data.' },
  { icon: FlaskConical, title: 'Fertilizer Misuse', desc: 'Overuse of chemicals degrades soil health and increases costs.' },
  { icon: Wifi, title: 'No Real-Time Monitoring', desc: '70% of Indian farmers lack access to real-time field data.' },
  { icon: CloudRain, title: 'Poor Weather Planning', desc: 'Unpredictable weather causes massive crop losses every year.' },
  { icon: TrendingDown, title: 'Low Productivity', desc: 'Smallholder farms produce 30-50% below potential due to guesswork.' },
]

export default function Problem() {
  return (
    <section className="section" id="problem">
      <div className="container">
        <div className="section-header">
          <div className="section-label">
            <span className="dot" />
            The Problem
          </div>
          <h2 className="heading-lg">
            Why <span className="gradient-text">Farmers Struggle</span>
          </h2>
          <p className="body-lg">
            Smallholder farmers face severe crop losses due to unpredictable conditions and a critical lack of real-time intelligence.
          </p>
        </div>

        <div className="grid-5">
          {problems.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card"
              style={{ padding: 24, cursor: 'default' }}
            >
              <div className="icon-box icon-box-sm" style={{ background: 'rgba(239,68,68,0.08)', borderColor: 'rgba(239,68,68,0.15)', marginBottom: 16 }}>
                <p.icon style={{ width: 20, height: 20, color: '#f87171' }} />
              </div>
              <h3 className="heading-sm" style={{ marginBottom: 8 }}>{p.title}</h3>
              <p className="body-sm">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
