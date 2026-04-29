import { motion } from 'motion/react'
import { Droplets, CloudSun, HeartPulse, Sprout, BellRing, Sun, LayoutDashboard, MonitorSmartphone } from 'lucide-react'

const features = [
  { icon: Droplets, title: '7-in-1 Soil Monitoring', desc: 'NPK, pH, moisture, temperature, and EC measured directly from the field in real-time.' },
  { icon: CloudSun, title: 'Weather Forecasting', desc: 'Ambient temperature, humidity, and predictive weather analytics for smarter planning.' },
  { icon: HeartPulse, title: 'AI Health Score', desc: 'Each crop gets a real-time health score powered by multi-agent AI analysis.' },
  { icon: Sprout, title: 'Crop Recommendation', desc: 'Suggests optimal crops based on current soil condition, weather, and market demand.' },
  { icon: BellRing, title: 'Smart Alerts', desc: 'Instant SMS and voice alerts for critical conditions — pest risk, low moisture, weather warnings.' },
  { icon: Sun, title: 'Solar Powered System', desc: 'Fully solar-powered sensor nodes — works in remote farms without reliable electricity.' },
  { icon: LayoutDashboard, title: 'Cloud Dashboard', desc: 'Beautiful visual dashboard showing soil charts, weather data, alerts, and AI recommendations.' },
  { icon: MonitorSmartphone, title: 'Remote Monitoring', desc: 'Monitor your entire farm from anywhere — mobile, tablet, or desktop via the web app.' },
]

export default function Features() {
  return (
    <section className="section" id="features" style={{ position: 'relative' }}>
      {/* Background Image Layer */}
      <div 
        style={{ 
          position: 'absolute', 
          inset: 0, 
          backgroundImage: 'url(/images/bg_features.png)', 
          backgroundSize: 'cover', 
          backgroundPosition: 'center', 
          opacity: 0.12,
          mixBlendMode: 'luminosity',
          pointerEvents: 'none'
        }} 
      />
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div className="section-header">
          <div className="section-label">
            <span className="dot" />
            Core Features
          </div>
          <h2 className="heading-lg">
            Everything for <span className="gradient-text">Precision Farming</span>
          </h2>
          <p className="body-lg">
            A comprehensive system spanning hardware sensing, AI intelligence, and farmer-friendly interaction tools.
          </p>
        </div>

        <div className="grid-4">
          {features.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card"
              style={{ padding: 28, cursor: 'default' }}
            >
              <div className="icon-box icon-box-md" style={{ marginBottom: 20 }}>
                <feat.icon style={{ width: 20, height: 20, color: '#34D399' }} />
              </div>
              <h3 className="heading-sm" style={{ marginBottom: 8 }}>{feat.title}</h3>
              <p className="body-sm">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
