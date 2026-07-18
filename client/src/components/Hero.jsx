import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiCode } from 'react-icons/fi';
import { personalInfo, typingRoles } from '../data/content';
import { useTypingEffect } from '../hooks/useTypingEffect';

/* ── Animation variants ── */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 36 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

/* Floating tech badges that orbit the photo */
const BADGES = [
  { label: 'React.js',  icon: '⚛️',  pos: 'badge-tr', color: '#61dafb' },
  { label: 'Node.js',   icon: '🟢',  pos: 'badge-r',  color: '#68a063' },
  { label: 'Next.js',   icon: '▲',   pos: 'badge-br', color: '#ffffff' },
  { label: 'MongoDB',   icon: '🍃',  pos: 'badge-bl', color: '#47a248' },
  { label: 'Python',    icon: '🐍',  pos: 'badge-l',  color: '#3776ab' },
  { label: 'DSA',       icon: '⚡',  pos: 'badge-tl', color: '#f59e0b' },
];

const SOCIALS = [
  { icon: <FiGithub />,   href: personalInfo.github,                  label: 'GitHub' },
  { icon: <FiLinkedin />, href: personalInfo.linkedin,                 label: 'LinkedIn' },
  { icon: <FiMail />,     href: `mailto:${personalInfo.email}`,        label: 'Email' },
  { icon: <FiCode />,     href: personalInfo.leetcode,                 label: 'LeetCode' },
];

export default function Hero() {
  const typed    = useTypingEffect(typingRoles);
  const canvasRef = useRef(null);

  /* ── Particle canvas ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.4,
      dx: (Math.random() - 0.5) * 0.35,
      dy: (Math.random() - 0.5) * 0.35,
      a: Math.random() * 0.35 + 0.08,
    }));

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(124,58,237,${p.a})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  return (
    <section className="hero" id="home">
      {/* Particle background */}
      <div className="hero-bg">
        <div className="hero-grid" />
        <canvas ref={canvasRef} style={{ position:'absolute', inset:0, width:'100%', height:'100%' }} />
      </div>

      {/* ── LEFT: Text content ── */}
      <motion.div
        className="hero-left"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div className="hero-tag" variants={item}>
          <span className="dot" />
          Open to Work &nbsp;·&nbsp; Full-Stack Developer
        </motion.div>

        <motion.h1 className="hero-name" variants={item}>
          Hi, I'm <br />
          <span className="gradient-text">M Pranesh</span>
        </motion.h1>

        <motion.p className="hero-role" variants={item}>
          <span className="typed-label">I build&nbsp;</span>
          <span className="typed">{typed}</span>
          <span className="cursor">|</span>
        </motion.p>

        <motion.p className="hero-desc" variants={item}>
          {personalInfo.bio}
        </motion.p>

        <motion.div className="hero-actions" variants={item}>
          <a href="#projects" className="btn-primary">View My Work ↓</a>
          <a href="#contact"  className="btn-outline">Let's Talk</a>
        </motion.div>

        <motion.div className="hero-socials" variants={item}>
          {SOCIALS.map(s => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank" rel="noreferrer"
              className="social-icon"
              aria-label={s.label}
              whileHover={{ scale: 1.15, y: -4 }}
              whileTap={{ scale: 0.92 }}
            >
              {s.icon}
            </motion.a>
          ))}
        </motion.div>

        {/* Quick stats row */}
        <motion.div className="hero-stats-row" variants={item}>
          {personalInfo.stats.map(s => (
            <div className="hero-stat" key={s.label}>
              <span className="stat-val gradient-text">{s.value}</span>
              <span className="stat-lbl">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* ── RIGHT: Creative profile image ── */}
      <div className="hero-right">
        {/* Decorative rings */}
        <div className="deco-ring ring-1" />
        <div className="deco-ring ring-2" />

        {/* Photo in morphing blob */}
        <motion.div
          className="blob-frame"
          initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: 'easeOut' }}
        >
          <img src="/image.jpg" alt="M Pranesh" />
        </motion.div>

        {/* Floating tech badges */}
        {BADGES.map((badge, i) => (
          <motion.div
            key={badge.label}
            className={`hero-badge ${badge.pos}`}
            style={{ '--badge-color': badge.color }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.0 + i * 0.12, type: 'spring', stiffness: 260, damping: 20 }}
          >
            <span className="badge-icon">{badge.icon}</span>
            <span>{badge.label}</span>
          </motion.div>
        ))}
      </div>

      {/* Scroll cue */}
      <div className="hero-scroll">
        <span>Scroll</span>
        <span className="scroll-arrow">↓</span>
      </div>
    </section>
  );
}
