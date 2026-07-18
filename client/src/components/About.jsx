import { motion } from 'framer-motion';
import { personalInfo, education } from '../data/content';

const fadeUp = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } } };

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-inner">
        {/* Image */}
        <motion.div
          className="about-img-wrap"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="about-img-frame glass">
            <img src="/image.jpg" alt="Pranesh" />
          </div>

          {/* Floating cards */}
          <motion.div
            className="about-float-card glass top-right"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <span style={{ fontSize: '2.5rem' }}>🎓</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.5rem' }}>Amrita University</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>B.Tech CSE · 8.47 CGPA</div>
            </div>
          </motion.div>

          <motion.div
            className="about-float-card glass bottom-left"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <span style={{ fontSize: '2.5rem' }}>💼</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.5rem' }}>Intern @ Vattara</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Full-Stack Dev</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Content */}
        <motion.div
          className="about-content"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ show: { transition: { staggerChildren: 0.15 } } }}
        >
          <motion.p className="section-label" variants={fadeUp}>Who I Am</motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>
            Crafting Digital <span className="gradient-text">Experiences</span>
          </motion.h2>

          <motion.p className="about-bio" variants={fadeUp}>{personalInfo.bio}</motion.p>
          <motion.p className="about-bio" variants={fadeUp}>{personalInfo.bioExtended}</motion.p>

          {/* Education */}
          {education.map(edu => (
            <motion.div className="edu-card glass" key={edu.institution} variants={fadeUp}>
              <div className="edu-icon">🎓</div>
              <div className="edu-info">
                <h4>{edu.degree}</h4>
                <p>{edu.institution} · {edu.location}</p>
                <p style={{ color: 'var(--text-muted)', marginTop: '0.3rem' }}>{edu.duration}</p>
                <span className="cgpa">CGPA: {edu.cgpa}</span>
              </div>
            </motion.div>
          ))}

          {/* Fun facts */}
          <motion.div className="fun-facts" variants={fadeUp}>
            {personalInfo.funFacts.map(f => (
              <div className="fun-fact glass" key={f.label}>
                <span className="fun-fact-icon">{f.icon}</span>
                <span style={{ fontSize: '1.4rem', fontWeight: 500 }}>{f.label}</span>
              </div>
            ))}
          </motion.div>

          <motion.div style={{ marginTop: '3.5rem', display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }} variants={fadeUp}>
            <a href="#experience" className="btn-primary">View Experience →</a>
            <a href={personalInfo.resume} download className="btn-outline">Download Resume</a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
