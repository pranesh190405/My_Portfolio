import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { projects } from '../data/content';

const FILTERS = ['All', 'MERN Stack', 'React Native', 'Next.js PWA', 'Python'];

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All'
    ? projects
    : projects.filter(p => p.badge === filter);

  return (
    <section className="projects-section" id="projects">
      <div className="projects-inner">
        <motion.p className="section-label" style={{ textAlign: 'center' }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          Portfolio
        </motion.p>
        <motion.h2 className="section-title" style={{ textAlign: 'center', marginBottom: '1.5rem' }}
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}>
          Featured <span className="gradient-text">Projects</span>
        </motion.h2>
        <motion.p className="section-sub" style={{ textAlign: 'center', margin: '0 auto 4rem' }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          A selection of projects spanning full-stack web, mobile, and algorithmic domains.
        </motion.p>

        {/* Filter */}
        <motion.div className="project-filters"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5 }}>
          {FILTERS.map(f => (
            <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            className="projects-grid"
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                className="project-card glass"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{ '--card-accent': project.color }}
              >
                {/* Image */}
                <div className="project-img">
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <div className="project-img-overlay" />
                  <span className="project-badge" style={{ color: project.color, borderColor: `${project.color}40` }}>
                    {project.badge}
                  </span>
                </div>

                {/* Body */}
                <div className="project-body">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle" style={{ color: project.color }}>{project.subtitle}</p>
                  <p className="project-desc">{project.description}</p>

                  <div className="project-tech">
                    {project.tech.map(t => (
                      <span key={t} className="tech-chip" style={{
                        background: `${project.color}15`,
                        borderColor: `${project.color}30`,
                        color: project.color,
                      }}>{t}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noreferrer" className="proj-link github">
                      <FiGithub /> GitHub
                    </a>
                    {project.live !== '#' && (
                      <a href={project.live} target="_blank" rel="noreferrer" className="proj-link live">
                        <FiExternalLink /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
