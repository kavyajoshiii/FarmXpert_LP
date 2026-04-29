import { motion } from 'motion/react'
import { Crown, Code2, Palette, Database } from 'lucide-react'

const team = [
  { name: 'Neel Sutariya', role: 'Team Leader', icon: Crown, color: '#FBBF24', initials: 'NS' },
  { name: 'Kavya Joshi', role: 'Developer', icon: Code2, color: '#10B981', initials: 'KJ' },
  { name: 'Nirja Patel', role: 'Developer', icon: Palette, color: '#34D399', initials: 'NP' },
  { name: 'Dhrumil Kharadi', role: 'Developer', icon: Database, color: '#6EE7B7', initials: 'DK' },
]

export default function Team() {
  return (
    <section className="section" id="team">
      <div className="container">
        <div className="section-header">
          <div className="section-label">
            <span className="dot" />
            Our Team
          </div>
          <h2 className="heading-lg">
            Built by <span className="gradient-text">Team FarmXpert</span>
          </h2>
          <p className="body-lg">
            A passionate team from Gujarat Technological University, building the future of intelligent farming.
          </p>
        </div>

        <div className="grid-4" style={{ maxWidth: 800, margin: '0 auto' }}>
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card"
              style={{ padding: 24, textAlign: 'center' }}
            >
              <div style={{ width: 80, height: 80, margin: '0 auto 20px', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-display)', color: member.color, background: `${member.color}12`, border: `2px solid ${member.color}25`, transition: 'transform 0.3s' }}>
                {member.initials}
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 600, color: '#F0FDF4', marginBottom: 4 }}>{member.name}</h3>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                <member.icon style={{ width: 12, height: 12, color: member.color }} />
                <span style={{ fontSize: '0.75rem', fontWeight: 500, color: member.color }}>{member.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
