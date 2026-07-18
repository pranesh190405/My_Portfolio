import { motion } from 'framer-motion';
import { experiences } from '../data/content';

export default function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="exp-inner">
        <motion.p
          className="section-label"
          style={{ textAlign: 'center' }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        >
          Career
        </motion.p>
        <motion.h2
          className="section-title"
          style={{ textAlign: 'center', marginBottom: '6rem' }}
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
        >
          Work <span className="gradient-text">Experience</span>
        </motion.h2>

        <div className="timeline">
          {experiences.map((exp, i) => (
            <motion.div
              className="timeline-item"
              key={i}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
            >
              <div className="tl-dot" />
              <div className="tl-card glass">
                <div className="tl-header">
                  <h3>{exp.title}</h3>
                  <span className="tl-badge">{exp.type}</span>
                </div>
                <div className="tl-meta">
                  <span className="tl-company">{exp.company}</span>
                  <span style={{ color: 'var(--border)', fontSize: '1.4rem' }}>•</span>
                  <span className="tl-date">
                    📍 {exp.location}
                  </span>
                  <span style={{ color: 'var(--border)', fontSize: '1.4rem' }}>•</span>
                  <span className="tl-date">🗓 {exp.duration}</span>
                </div>

                <div className="tl-bullets">
                  {exp.bullets.map((b, j) => (
                    <div className="tl-bullet" key={j}>{b}</div>
                  ))}
                </div>

                <div className="tl-tech">
                  {exp.techUsed.map(t => (
                    <span className="tl-tag" key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Looking-for-work card */}
        <motion.div
          className="glass"
          style={{ padding: '3rem', borderRadius: 'var(--radius-lg)', marginTop: '4rem', textAlign: 'center', borderColor: 'rgba(124,58,237,0.2)' }}
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>
            🚀 <strong>Currently open to full-time roles and internships</strong>
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.5rem', marginBottom: '2.5rem' }}>
            I'm actively looking for Software Engineering, Full-Stack, or SDE roles.
          </p>
          <a href="#contact" className="btn-primary">Let's Connect →</a>
        </motion.div>
      </div>
    </section>
  );
}
