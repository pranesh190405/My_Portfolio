import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SiPython, SiOpenjdk, SiC, SiMysql, SiHaskell,
  SiReact, SiNextdotjs, SiTailwindcss, SiHtml5,
  SiNodedotjs, SiExpress, SiDjango, SiPostman,
  SiMongodb, SiPostgresql,
  SiNumpy, SiPandas, SiScikitlearn,
  SiGit, SiGithub, SiVercel,
} from 'react-icons/si';
import { FiCode, FiBarChart2, FiPieChart, FiMonitor } from 'react-icons/fi';
import { skills as skillData } from '../data/content';

const ICON_MAP = {
  SiPython, SiOpenjdk, SiC, SiMysql, SiHaskell,
  SiReact, SiNextdotjs, SiTailwindcss, SiHtml5,
  SiNodedotjs, SiExpress, SiDjango, SiPostman, SiSocketdotio: FiCode,
  SiMongodb, SiPostgresql,
  SiNumpy, SiPandas, SiTableau: FiBarChart2, SiPowerbi: FiPieChart, SiScikitlearn, SiPlotly: FiCode,
  SiGit, SiGithub, SiVercel, SiVisualstudiocode: FiMonitor,
};

const TABS = [
  { key: 'all',        label: 'All' },
  { key: 'languages',  label: '💬 Languages' },
  { key: 'frontend',   label: '🎨 Frontend' },
  { key: 'backend',    label: '⚙️ Backend' },
  { key: 'databases',  label: '🗄️ Databases' },
  { key: 'dataScience',label: '📊 Data Science' },
  { key: 'tools',      label: '🛠️ Tools' },
];

function SkillCard({ skill, index }) {
  const IconComp = ICON_MAP[skill.icon] || FiCode;
  return (
    <motion.div
      className="skill-card glass"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      whileHover={{ y: -8, scale: 1.03 }}
    >
      <div className="skill-icon" style={{ color: skill.color }}>
        <IconComp />
      </div>
      <div className="skill-name">{skill.name}</div>
      <div className="skill-bar-wrap">
        <motion.div
          className="skill-bar"
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: index * 0.05 }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const getSkills = () => {
    if (activeTab === 'all') return Object.values(skillData).flat();
    return skillData[activeTab] || [];
  };

  return (
    <section className="skills-section" id="skills">
      <div className="skills-inner">
        <motion.p className="section-label" style={{ textAlign: 'center' }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          Expertise
        </motion.p>
        <motion.h2 className="section-title" style={{ textAlign: 'center', marginBottom: '1.5rem' }}
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}>
          Technical <span className="gradient-text">Skills</span>
        </motion.h2>
        <motion.p className="section-sub" style={{ textAlign: 'center', margin: '0 auto 5rem' }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          A curated stack of technologies I work with across the entire product lifecycle.
        </motion.p>

        {/* Tabs */}
        <motion.div className="skill-tabs"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5 }}>
          {TABS.map(t => (
            <button
              key={t.key}
              className={`skill-tab ${activeTab === t.key ? 'active' : ''}`}
              onClick={() => setActiveTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div className="skills-grid" key={activeTab}>
            {getSkills().map((skill, i) => (
              <SkillCard key={skill.name} skill={skill} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
