import { useRef, useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Target, Droplets, BarChart3, Clock } from 'lucide-react'

const stats = [
  { icon: Target, value: 95, suffix: '%', label: 'Prediction Accuracy', color: '#10B981' },
  { icon: Droplets, value: 40, suffix: '%', label: 'Water Saved', color: '#34D399' },
  { icon: BarChart3, value: 60, suffix: '%', label: 'Better Monitoring', color: '#6EE7B7' },
  { icon: Clock, value: 24, suffix: '/7', label: 'Live Tracking', color: '#FBBF24' },
]

function AnimatedCounter({ value, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const duration = 2000, startTime = performance.now()
          const animate = (now) => {
            const progress = Math.min((now - startTime) / duration, 1)
            setCount(Math.floor((1 - Math.pow(1 - progress, 4)) * value))
            if (progress < 1) requestAnimationFrame(animate)
          }
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value])

  return <span ref={ref}>{count}{suffix}</span>
}

export default function Stats() {
  return (
    <section className="section" id="stats" style={{ position: 'relative' }}>
      {/* Background Image Layer */}
      <div 
        style={{ 
          position: 'absolute', 
          inset: 0, 
          backgroundImage: 'url(/images/bg_performance.png)', 
          backgroundSize: 'cover', 
          backgroundPosition: 'center', 
          opacity: 0.15,
          mixBlendMode: 'screen',
          pointerEvents: 'none'
        }} 
      />
      <div className="glow-green" style={{ position: 'absolute', inset: 0 }} />
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div className="section-header">
          <div className="section-label">
            <span className="dot" />
            Performance
          </div>
          <h2 className="heading-lg">
            Impact in <span className="gradient-text">Numbers</span>
          </h2>
        </div>

        <div className="grid-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass-card"
              style={{ padding: 32, textAlign: 'center' }}
            >
              <div className="icon-box icon-box-lg" style={{ margin: '0 auto 20px', background: `${stat.color}10`, borderColor: `${stat.color}20` }}>
                <stat.icon style={{ width: 24, height: 24, color: stat.color }} />
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3rem)', color: stat.color, marginBottom: 8 }}>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <span className="body-sm" style={{ fontWeight: 500 }}>{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
