import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiMail, FiMapPin, FiGithub, FiLinkedin } from 'react-icons/fi';
import axios from 'axios';
import { personalInfo } from '../data/content';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay },
});

export default function Contact() {
  const [form, setForm]     = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'success' | 'error'
  const [loading, setLoading] = useState(false);

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      await axios.post('/api/contact', form);
      setStatus('success');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  const contactDetails = [
    { icon: <FiMail />,    label: 'Email',    value: personalInfo.email },
    { icon: <FiMapPin />,  label: 'Location', value: personalInfo.location },
  ];
  const socialLinks = [
    { icon: <FiGithub />,   href: personalInfo.github,   label: 'GitHub' },
    { icon: <FiLinkedin />, href: personalInfo.linkedin,  label: 'LinkedIn' },
  ];

  return (
    <section className="contact-section" id="contact">
      <motion.p className="section-label" style={{ textAlign: 'center' }} {...fadeUp()}>
        Get In Touch
      </motion.p>
      <motion.h2 className="section-title" style={{ textAlign: 'center', marginBottom: '1.5rem' }} {...fadeUp(0.1)}>
        Let's <span className="gradient-text">Connect</span>
      </motion.h2>
      <motion.p className="section-sub" style={{ textAlign: 'center', margin: '0 auto 6rem' }} {...fadeUp(0.2)}>
        Have a project in mind, want to collaborate, or just want to say hi? My inbox is always open.
      </motion.p>

      <div className="contact-inner">
        {/* Left: Info */}
        <motion.div className="contact-info" {...fadeUp(0.1)}>
          <h3>Let's build something <span className="gradient-text">amazing together</span></h3>
          <p>
            I'm currently open to full-time roles, freelance projects, and research collaborations. Whether it's a startup product or a side project, let's talk!
          </p>

          <div className="contact-details">
            {contactDetails.map(d => (
              <div className="contact-detail glass" key={d.label}>
                <div className="contact-detail-icon">{d.icon}</div>
                <div className="contact-detail-text">
                  <div className="label">{d.label}</div>
                  <div className="value">{d.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="contact-socials">
            {socialLinks.map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="contact-social" aria-label={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right: Form */}
        <motion.form className="contact-form glass" onSubmit={onSubmit} {...fadeUp(0.2)}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="name">Full Name *</label>
              <input id="name" name="name" className="form-input" placeholder="Pranesh Murali" value={form.name} onChange={onChange} required />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="email">Email *</label>
              <input id="email" name="email" type="email" className="form-input" placeholder="hello@example.com" value={form.email} onChange={onChange} required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="phone">Phone</label>
              <input id="phone" name="phone" type="tel" className="form-input" placeholder="+91 XXXXXXXXXX" value={form.phone} onChange={onChange} />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="subject">Subject</label>
              <input id="subject" name="subject" className="form-input" placeholder="Project Collab" value={form.subject} onChange={onChange} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="message">Message *</label>
            <textarea id="message" name="message" className="form-textarea" placeholder="Tell me about your project or idea..." rows={6} value={form.message} onChange={onChange} required />
          </div>

          <button type="submit" className="btn-primary form-submit" disabled={loading}>
            {loading ? 'Sending...' : <><FiSend /> Send Message</>}
          </button>

          {status === 'success' && (
            <div className="form-status success">✅ Message sent! I'll get back to you soon.</div>
          )}
          {status === 'error' && (
            <div className="form-status error">❌ Something went wrong. Please try again or email me directly.</div>
          )}
        </motion.form>
      </div>
    </section>
  );
}
