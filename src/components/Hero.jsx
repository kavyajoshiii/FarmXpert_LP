import { Suspense } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, Play } from 'lucide-react'
import FarmScene3D from './three/FarmScene3D'

export default function Hero() {
  return (
    <section id="hero" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      {/* Background Image Layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/images/farm_hero_bg_1.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.15,
          mixBlendMode: 'luminosity',
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 100%)'
        }}
      />
      <div className="glow-top-right" style={{ position: 'absolute', inset: 0 }} />
      <div className="glow-bottom-left" style={{ position: 'absolute', inset: 0 }} />

      <div className="container" style={{ paddingTop: 120, paddingBottom: 64, position: 'relative', zIndex: 10 }}>
        <div className="grid-split">
          {/* Left Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
              <div className="section-label">
                <span className="dot" />
                AI-Powered Agriculture Platform
              </div>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }} className="heading-xl">
              Smart Farming <br />
              Powered by <span className="gradient-text">AI + IoT</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.6 }} className="body-lg" style={{ maxWidth: 480 }}>
              Monitor Soil • Predict Crop Health • Save Water • Increase Yield — empowering smallholder farmers with actionable intelligence, even without internet connectivity.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.8 }} style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
              <button className="btn-primary" id="hero-cta-primary" onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}>
                Get Started <ArrowRight style={{ width: 16, height: 16 }} />
              </button>
              <a href="https://drive.google.com/file/d/1bVbbdMs2CcsApIb266sNw4gRG01Mdv59/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="btn-secondary" id="hero-cta-demo">
                <Play style={{ width: 16, height: 16 }} /> Watch Demo
              </a>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.0 }} style={{ display: 'flex', alignItems: 'center', gap: 40, marginTop: 16 }}>
              {[
                { value: '11+', label: 'AI Agents' },
                { value: 'Low', label: 'Bandwidth Usage' },
                { value: '25%', label: 'Yield Boost' },
                { value: '24/7', label: 'Live Tracking' },
              ].map((stat, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <span className="text-accent" style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700 }}>{stat.value}</span>
                  <span className="text-dim" style={{ fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.05em' }}>{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — 3D Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="canvas-container hero-3d"
            style={{ height: 600 }}
          >
            <div className="canvas-glow" />
            <Suspense fallback={<div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div className="spinner" /></div>}>
              <FarmScene3D />
            </Suspense>
          </motion.div>
        </div>
      </div>



      <style>{`
        @media (max-width: 1024px) {
          .hero-3d { display: none !important; }
        }
      `}</style>
    </section>
  )
}
