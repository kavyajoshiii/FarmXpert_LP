import { useState, useRef, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useLenis } from 'lenis/react'
import { Radio, Cpu, Cloud, BrainCircuit, ClipboardCheck, UserCheck, ChevronLeft, ChevronRight } from 'lucide-react'

const steps = [
  { icon: Radio, num: '01', title: 'Field Data Collection', desc: 'Soil sensors capture NPK, pH, moisture, temperature, and EC. Weather parameters are collected via ambient DHT sensors in real-time.', detail: 'Real-time field-level data instead of assumptions', color: '#10B981' },
  { icon: Cpu, num: '02', title: 'Mesh Data Transmission', desc: 'ESP32 sensor nodes communicate via LoRa mesh network with multi-hop routing. No dependency on continuous internet connectivity.', detail: 'Reliable connectivity in rural low-network areas', color: '#34D399' },
  { icon: Cloud, num: '03', title: 'Gateway & Cloud Upload', desc: 'One gateway node connects the entire mesh to the cloud. Data is aggregated and uploaded using a single internet link — shared across farms.', detail: 'Scalable and cost-efficient deployment model', color: '#6EE7B7' },
  { icon: BrainCircuit, num: '04', title: 'AI Orchestration & Analysis', desc: 'The Farm Orchestrator activates relevant AI agents — Soil Health, Weather Watcher, Crop Selector, Market Intelligence — each analyzing their domain.', detail: 'Multi-agent system ensures context-aware decisions', color: '#A7F3D0' },
  { icon: ClipboardCheck, num: '05', title: 'Decision & Planning', desc: 'The Orchestrator combines outputs from all agents, resolves conflicting recommendations, and generates a single unified action plan.', detail: 'Produces a clear, actionable farming decision', color: '#FBBF24' },
  { icon: UserCheck, num: '06', title: 'Farmer Gets Smart Action', desc: 'Recommendations delivered via voice assistant in local language and mobile dashboard. Farmers ask queries in voice or text and get contextual advice.', detail: 'Easy-to-understand, directly usable output', color: '#F59E0B' },
]

const cardVariants = {
  enter: (dir) => ({ opacity: 0, y: dir > 0 ? 80 : -80, scale: 0.95, filter: 'blur(4px)' }),
  center: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' },
  exit: (dir) => ({ opacity: 0, y: dir > 0 ? -80 : 80, scale: 0.95, filter: 'blur(4px)' }),
}

export default function SolutionJourney() {
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isHovering, setIsHovering] = useState(false)
  const cooldownRef = useRef(false)
  const cardAreaRef = useRef(null)
  const lenisRef = useRef(null)

  // Get the Lenis instance
  useLenis((lenis) => {
    lenisRef.current = lenis
  })

  // Track if the card area is fully visible on screen
  const [isFullyVisible, setIsFullyVisible] = useState(false)

  useEffect(() => {
    const el = cardAreaRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFullyVisible(entry.intersectionRatio >= 0.9)
      },
      { threshold: [0, 0.5, 0.9, 1] }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const goTo = useCallback((newIndex, dir) => {
    if (cooldownRef.current) return
    if (newIndex < 0 || newIndex >= steps.length) return
    cooldownRef.current = true
    setDirection(dir)
    setActive(newIndex)
    setTimeout(() => { cooldownRef.current = false }, 500)
  }, [])

  // Pause/resume Lenis
  const pauseLenis = useCallback(() => {
    if (lenisRef.current) lenisRef.current.stop()
  }, [])

  const resumeLenis = useCallback(() => {
    if (lenisRef.current) lenisRef.current.start()
  }, [])

  // Only pause Lenis when BOTH hovering AND fully visible
  const shouldCapture = isHovering && isFullyVisible

  const handleMouseEnter = useCallback(() => {
    setIsHovering(true)
  }, [])

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false)
    resumeLenis()
  }, [resumeLenis])

  // Pause/resume Lenis reactively based on combined state
  useEffect(() => {
    if (shouldCapture) {
      pauseLenis()
    } else {
      resumeLenis()
    }
  }, [shouldCapture, pauseLenis, resumeLenis])

  // Make sure Lenis resumes if component unmounts while hovering
  useEffect(() => {
    return () => {
      if (lenisRef.current) lenisRef.current.start()
    }
  }, [])

  const handleWheel = useCallback((e) => {
    // Only intercept if the block is fully visible AND mouse is inside
    if (!shouldCapture) return

    const delta = e.deltaY

    // At boundaries → resume page scroll
    if (delta > 15 && active >= steps.length - 1) {
      resumeLenis()
      return
    }
    if (delta < -15 && active <= 0) {
      resumeLenis()
      return
    }

    // In the middle → intercept and navigate steps
    if (delta > 15 && active < steps.length - 1) {
      e.preventDefault()
      goTo(active + 1, 1)
      return
    }
    if (delta < -15 && active > 0) {
      e.preventDefault()
      goTo(active - 1, -1)
      return
    }
  }, [active, goTo, resumeLenis, shouldCapture])

  // Re-pause Lenis when coming back from a boundary
  useEffect(() => {
    if (shouldCapture && active > 0 && active < steps.length - 1) {
      pauseLenis()
    }
  }, [active, shouldCapture, pauseLenis])

  const step = steps[active]
  const Icon = step.icon

  return (
    <section className="section" id="solution" style={{ background: 'var(--bg-base)' }}>
      <div className="glow-green" style={{ position: 'absolute', inset: 0 }} />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div className="section-header">
          <div className="section-label">
            <span className="dot" />
            How It Works
          </div>
          <h2 className="heading-lg">
            From <span className="gradient-text">Soil to Decision</span>
          </h2>
          <p className="body-lg">
            An end-to-end pipeline that transforms raw sensor data into actionable farming intelligence in 6 steps.
          </p>
        </div>

        {/* Interactive Card Area — wheel only intercepts inside here */}
        <div
          ref={cardAreaRef}
          onWheel={handleWheel}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          style={{
            maxWidth: 680,
            margin: '0 auto',
            position: 'relative',
            padding: '24px',
            borderRadius: 24,
            border: isHovering ? '1px solid rgba(16,185,129,0.12)' : '1px solid transparent',
            background: isHovering ? 'rgba(16,185,129,0.02)' : 'transparent',
            transition: 'border-color 0.3s, background 0.3s',
          }}
        >
          {/* Progress Bar */}
          <div style={{ height: 4, background: 'rgba(16,185,129,0.10)', borderRadius: 4, overflow: 'hidden', marginBottom: 28 }}>
            <motion.div
              animate={{ width: `${((active + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              style={{ height: '100%', borderRadius: 4, background: 'linear-gradient(90deg, #10B981, #FBBF24)' }}
            />
          </div>

          {/* Step Counter + Arrows */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <span className="text-dim" style={{ fontSize: '0.8rem', fontFamily: 'var(--font-display)', fontWeight: 600 }}>
              Step {active + 1} of {steps.length}
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                onClick={() => goTo(active - 1, -1)}
                disabled={active === 0}
                style={{ width: 36, height: 36, borderRadius: 10, border: '1px solid rgba(16,185,129,0.15)', background: active === 0 ? 'transparent' : 'rgba(16,185,129,0.06)', color: active === 0 ? 'rgba(167,243,208,0.15)' : '#34D399', cursor: active === 0 ? 'default' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
                aria-label="Previous step"
              >
                <ChevronLeft style={{ width: 18, height: 18 }} />
              </button>
              <button
                onClick={() => goTo(active + 1, 1)}
                disabled={active === steps.length - 1}
                style={{ width: 36, height: 36, borderRadius: 10, border: '1px solid rgba(16,185,129,0.15)', background: active === steps.length - 1 ? 'transparent' : 'rgba(16,185,129,0.06)', color: active === steps.length - 1 ? 'rgba(167,243,208,0.15)' : '#34D399', cursor: active === steps.length - 1 ? 'default' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
                aria-label="Next step"
              >
                <ChevronRight style={{ width: 18, height: 18 }} />
              </button>
            </div>
          </div>

          {/* Card */}
          <div style={{ position: 'relative', minHeight: 280, overflow: 'hidden' }}>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active}
                custom={direction}
                variants={cardVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="glass-card"
                style={{ padding: '36px 44px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                  <div className="icon-box icon-box-lg" style={{ background: `${step.color}12`, borderColor: `${step.color}30`, flexShrink: 0 }}>
                    <Icon style={{ width: 24, height: 24, color: step.color }} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: step.color, display: 'block', marginBottom: 2 }}>Step {step.num}</span>
                    <h3 className="heading-md">{step.title}</h3>
                  </div>
                </div>
                <p className="body-md" style={{ marginBottom: 20 }}>{step.desc}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', fontWeight: 500, padding: '12px 16px', borderRadius: 12, color: step.color, background: `${step.color}08`, border: `1px solid ${step.color}18` }}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 8l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  {step.detail}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 24 }}>
            {steps.map((s, i) => (
              <button
                key={i}
                onClick={() => goTo(i, i > active ? 1 : -1)}
                style={{ width: active === i ? 24 : 8, height: 8, borderRadius: 4, border: 'none', cursor: 'pointer', background: active === i ? s.color : `${s.color}40`, transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)' }}
                aria-label={`Go to step ${i + 1}`}
              />
            ))}
          </div>

          <p className="text-faint" style={{ textAlign: 'center', fontSize: '0.68rem', marginTop: 12, letterSpacing: '0.04em' }}>
            Scroll inside to navigate • Move mouse outside to scroll page
          </p>
        </div>
      </div>
    </section>
  )
}
