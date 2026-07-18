import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiCode, FiMail, FiHeart } from 'react-icons/fi';
import { navLinks, personalInfo } from '../data/content';

export default function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    { icon: <FiGithub />,   href: personalInfo.github,   label: 'GitHub' },
    { icon: <FiLinkedin />, href: personalInfo.linkedin,  label: 'LinkedIn' },
    { icon: <FiCode />,     href: personalInfo.leetcode,  label: 'LeetCode' },
    { icon: <FiMail />,     href: `mailto:${personalInfo.email}`, label: 'Email' },
  ];

  return (
    <footer className="footer">
      <div className="footer-inner">
        <motion.div className="footer-logo"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          M <span className="gradient-text">Pranesh</span>
        </motion.div>

        <nav className="footer-nav">
          {navLinks.map(link => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>

        <div className="footer-socials">
          {socials.map(s => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="social-icon"
              aria-label={s.label}
              whileHover={{ scale: 1.15, y: -4 }}
              whileTap={{ scale: 0.9 }}
            >
              {s.icon}
            </motion.a>
          ))}
        </div>

        <div className="footer-divider" />

        <p className="footer-copy">
          © {year} M Pranesh — Built with <span><FiHeart style={{ display: 'inline', verticalAlign: 'middle' }} /></span> using{' '}
          <span>MERN Stack</span> + <span>Framer Motion</span>
        </p>
      </div>
    </footer>
  );
}
