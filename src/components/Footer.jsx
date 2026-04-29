import { motion } from 'motion/react'
import { ArrowRight, Play, Sprout } from 'lucide-react'

const GithubIcon = (props) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
  </svg>
)

export default function Footer() {
  return (
    <>
      {/* CTA Section */}
      <section className="section" id="contact" style={{ position: 'relative' }}>
        {/* Background Image Layer */}
        <div 
          style={{ 
            position: 'absolute', 
            inset: 0, 
            backgroundImage: 'url(/images/farm_footer_bg.png)', 
            backgroundSize: 'cover', 
            backgroundPosition: 'center', 
            opacity: 0.25,
            mixBlendMode: 'luminosity',
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 40%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 40%)',
            pointerEvents: 'none'
          }} 
        />
        <div className="glow-green" style={{ position: 'absolute', inset: 0 }} />
        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card"
            style={{ padding: '80px 48px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}
          >
            <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 500, height: 300, background: 'radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
            <div style={{ position: 'relative', zIndex: 10 }}>
              <div className="section-label" style={{ margin: '0 auto 24px' }}>
                <span className="dot" />
                Get Involved
              </div>
              <h2 className="heading-lg" style={{ marginBottom: 20, fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
                Ready for the Future of <span className="gradient-text">Farming</span>?
              </h2>
              <p className="body-lg" style={{ maxWidth: 480, margin: '0 auto 40px' }}>
                Whether you're a farmer, investor, researcher, or developer — join us in building intelligent agriculture for everyone.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
                <a href="https://github.com/Neel2102/AIfarmxpertHFGB" target="_blank" rel="noopener noreferrer" className="btn-primary" id="cta-github">
                  <GithubIcon style={{ width: 20, height: 20 }} />
                  View on GitHub
                  <ArrowRight style={{ width: 16, height: 16 }} />
                </a>
                <a href="https://drive.google.com/file/d/1bVbbdMs2CcsApIb266sNw4gRG01Mdv59/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="btn-secondary" id="cta-demo">
                  <Play style={{ width: 16, height: 16 }} />
                  Watch Demo
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 0', borderTop: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <img src="/images/logo.png" alt="FarmXpert Logo" style={{ width: 28, height: 28, objectFit: 'contain' }} />
                <span className="gradient-text" style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem', fontWeight: 700 }}>FarmXpert</span>
              </div>
              <span className="text-faint" style={{ fontSize: '0.75rem' }}>AI-Powered Smart Agriculture Platform</span>
            </div>
            <div className="text-faint" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 16, fontSize: '0.75rem' }}>
              <span>Made by Team FarmXpert</span>
              <span>•</span>
              <span>Gujarat Technological University</span>
              <span>•</span>
              {/* <span>© 2026 FarmXpert. Built for GDG Solution Challenge.</span> */}
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
