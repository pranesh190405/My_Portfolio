import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiCode } from 'react-icons/fi';
import { personalInfo, typingRoles } from '../data/content';

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

function useTypingEffect(words, speed = 100, deleteSpeed = 60, pause = 1600) {
  const [display, setDisplay]   = useState('');
  const [wordIdx, setWordIdx]   = useState(0);
  const [charIdx, setCharIdx]   = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIdx];
    let timeout;
    if (!deleting) {
      if (charIdx < word.length) {
        timeout = setTimeout(() => setCharIdx(i => i + 1), speed);
      } else {
        timeout = setTimeout(() => setDeleting(true), pause);
      }
    } else {
      if (charIdx > 0) {
        timeout = setTimeout(() => setCharIdx(i => i - 1), deleteSpeed);
      } else {
        setDeleting(false);
        setWordIdx(i => (i + 1) % words.length);
      }
    }
    setDisplay(word.substring(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, deleteSpeed, pause]);

  return display;
}

export default function Hero() {
  const typed = useTypingEffect(typingRoles);
  const canvasRef = useRef(null);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.4 + 0.1,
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
        ctx.fillStyle = `rgba(124, 58, 237, ${p.alpha})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    const onResize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, []);

  const socials = [
    { icon: <FiGithub />, href: personalInfo.github,   label: 'GitHub' },
    { icon: <FiLinkedin />, href: personalInfo.linkedin, label: 'LinkedIn' },
    { icon: <FiMail />,   href: `mailto:${personalInfo.email}`, label: 'Email' },
    { icon: <FiCode />,   href: personalInfo.leetcode,  label: 'LeetCode' },
  ];

  return (
    <section className="hero" id="home">
      {/* Background */}
      <div className="hero-bg">
        <div className="hero-grid" />
        <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      </div>

      {/* Content */}
      <motion.div className="hero-content" variants={containerVariants} initial="hidden" animate="show">
        <motion.div className="hero-tag" variants={itemVariants}>
          <span className="dot" />
          Open to Work · Full-Stack Developer
        </motion.div>

        <motion.h1 className="hero-name" variants={itemVariants}>
          M <span className="gradient-text">Pranesh</span>
        </motion.h1>

        <motion.p className="hero-role" variants={itemVariants}>
          I'm a <span className="typed">{typed}</span><span className="cursor">|</span>
        </motion.p>

        <motion.p className="hero-desc" variants={itemVariants}>
          {personalInfo.bio}
        </motion.p>

        {/* Stats */}
        <motion.div className="hero-stats glass" variants={itemVariants}>
          {personalInfo.stats.map(s => (
            <div className="stat-item" key={s.label}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Actions */}
        <motion.div className="hero-actions" variants={itemVariants}>
          <a href="#projects" className="btn-primary">View My Work ↓</a>
          <a href="#contact" className="btn-outline">Let's Talk</a>
        </motion.div>

        {/* Socials */}
        <motion.div className="hero-socials" variants={itemVariants}>
          {socials.map(s => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="social-icon"
              aria-label={s.label}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
            >
              {s.icon}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Profile Image — gradient border + pulsing glow + float */}
      <div className="hero-image-wrap">
        <div className="hero-image-float">
          <motion.div
            className="hero-img-ring"
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.5, ease: 'easeOut' }}
          >
            <div className="hero-img-inner">
              <img src="/image.jpg" alt="Pranesh" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero-scroll">
        <span>Scroll</span>
        <span className="scroll-arrow">↓</span>
      </div>
    </section>
  );
}
