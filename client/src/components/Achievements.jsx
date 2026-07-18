import { motion } from 'framer-motion';
import { achievements } from '../data/content';

export default function Achievements() {
  return (
    <section className="achievements-section" id="achievements">
      <div className="ach-inner">
        <motion.p className="section-label" style={{ textAlign: 'center' }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          Recognition
        </motion.p>
        <motion.h2 className="section-title" style={{ textAlign: 'center', marginBottom: '1.5rem' }}
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}>
          Achievements &amp; <span className="gradient-text">Certifications</span>
        </motion.h2>
        <motion.p className="section-sub" style={{ textAlign: 'center', margin: '0 auto 5rem' }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          Milestones, hackathon wins, sporting achievements, and continuous learning.
        </motion.p>

        <div className="ach-grid">
          {achievements.map((ach, i) => (
            <motion.div
              key={ach.title}
              className="ach-card glass"
              style={{ '--card-accent': ach.color }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
            >
              <span className="ach-icon">{ach.icon}</span>
              <span
                className="ach-cat"
                style={{ color: ach.color, borderColor: `${ach.color}50`, background: `${ach.color}15` }}
              >
                {ach.category}
              </span>
              <h4 className="ach-title">{ach.title}</h4>
              <p className="ach-desc">{ach.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
