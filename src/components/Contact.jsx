import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  Sparkles,
  Clock,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [copiedField, setCopiedField] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [submitState, setSubmitState] = useState(null); // null | 'success' | 'error'

  const quickTopics = [
    'Full-Stack Role',
    'AI / ML Project',
    'Freelance Work',
    'Collaboration',
  ];

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleCopy = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic);
    setFormData((prev) => ({
      ...prev,
      subject: prev.subject ? prev.subject : `${topic} — Inquiry`,
    }));
    if (errors.subject) {
      setErrors((prev) => ({ ...prev, subject: '' }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitState) setSubmitState(null);
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const buildMailtoHref = () => {
    const { name, email, subject, message } = formData;
    const mailtoSubject = encodeURIComponent(subject || 'Portfolio Inquiry');
    const bodyTemplate = `Hi Arun,\n\n${message}\n\nBest regards,\n${name}\nEmail: ${email}`;
    return `mailto:moorthyarun2007@gmail.com?subject=${mailtoSubject}&body=${encodeURIComponent(bodyTemplate)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate() || isSending) return;

    setIsSending(true);
    setSubmitState(null);

    try {
      const response = await fetch('https://formsubmit.co/ajax/moorthyarun2007@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: formData.subject,
          message: formData.message,
          _template: 'table',
        }),
      });

      const data = await response.json();
      if (response.ok && (data.success === 'true' || data.success === true)) {
        setSubmitState('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setSelectedTopic('');
      } else {
        setSubmitState('error');
      }
    } catch {
      setSubmitState('error');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="section container">
      <div className="section-header reveal">
        <h2>Get In Touch</h2>
        <p>Let&apos;s build something extraordinary together — reach out for opportunities or collaborations</p>
      </div>

      <div className="contact-grid">
        {/* Left Column: Premium Status + Direct Channels */}
        <div className="contact-info reveal reveal-left">
          {/* Availability Banner Card */}
          <div className="glass-card contact-status-card" onMouseMove={handleMouseMove}>
            <div className="contact-status-top">
              <span className="contact-availability-pill">
                <span className="contact-pulse-dot" />
                Available for Opportunities
              </span>
              <span className="contact-response-pill">
                <Clock size={13} /> &lt; 24h reply
              </span>
            </div>
            <h3 className="contact-status-heading">
              Let&apos;s talk about your next <span className="text-gradient">project</span>
            </h3>
            <p className="contact-status-sub">
              Open to Full-Stack Engineering roles, AI/Vision prototypes, and impactful product collaborations.
            </p>
          </div>

          {/* Email Card with Copy */}
          <div className="glass-card contact-info-card" onMouseMove={handleMouseMove}>
            <div className="contact-info-icon">
              <Mail size={20} />
            </div>
            <div className="contact-info-text">
              <h4>Email</h4>
              <p>
                <a href="mailto:moorthyarun2007@gmail.com">moorthyarun2007@gmail.com</a>
              </p>
            </div>
            <button
              type="button"
              className={`contact-copy-btn ${copiedField === 'email' ? 'copied' : ''}`}
              onClick={() => handleCopy('moorthyarun2007@gmail.com', 'email')}
              aria-label="Copy email address"
              title="Copy email"
            >
              {copiedField === 'email' ? <Check size={15} /> : <Copy size={15} />}
              <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          {/* Phone Card with Copy */}
          <div className="glass-card contact-info-card" onMouseMove={handleMouseMove}>
            <div className="contact-info-icon">
              <Phone size={20} />
            </div>
            <div className="contact-info-text">
              <h4>Phone</h4>
              <p>
                <a href="tel:+918778487067">+91 8778487067</a>
              </p>
            </div>
            <button
              type="button"
              className={`contact-copy-btn ${copiedField === 'phone' ? 'copied' : ''}`}
              onClick={() => handleCopy('+918778487067', 'phone')}
              aria-label="Copy phone number"
              title="Copy phone"
            >
              {copiedField === 'phone' ? <Check size={15} /> : <Copy size={15} />}
              <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          {/* Location Card */}
          <div className="glass-card contact-info-card" onMouseMove={handleMouseMove}>
            <div className="contact-info-icon">
              <MapPin size={20} />
            </div>
            <div className="contact-info-text">
              <h4>Location</h4>
              <p>Gobichettipalayam, Erode, Tamil Nadu</p>
            </div>
          </div>

          {/* Quick Social Connect Row */}
          <div className="contact-socials-row">
            <a
              href="https://github.com/ARUN-1-tech"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card contact-social-pill"
              onMouseMove={handleMouseMove}
            >
              <Github size={16} />
              <span>GitHub</span>
              <ArrowUpRight size={14} className="contact-social-arrow" />
            </a>
            <a
              href="https://linkedin.com/in/arun-t-84b61b328"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card contact-social-pill"
              onMouseMove={handleMouseMove}
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
              <ArrowUpRight size={14} className="contact-social-arrow" />
            </a>
          </div>
        </div>

        {/* Right Column: Premium Liquid Glassmorphic Contact Form */}
        <div className="glass-card contact-form-container reveal reveal-right" onMouseMove={handleMouseMove}>
          <div className="contact-form-header">
            <div className="contact-form-badge">
              <Sparkles size={14} /> Direct Message
            </div>
            <h3>Send a Message</h3>
          </div>

          {/* Quick Topic Chips */}
          <div className="contact-topics">
            <span className="contact-topics-label">Quick Topic:</span>
            <div className="contact-topics-list">
              {quickTopics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  className={`contact-topic-chip ${selectedTopic === topic ? 'active' : ''}`}
                  onClick={() => handleTopicSelect(topic)}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-form-row">
              <div className="form-group">
                <label htmlFor="name" className="form-label">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-input"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject" className="form-label">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="form-input"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Collaboration Proposal"
              />
              {errors.subject && <span className="form-error">{errors.subject}</span>}
            </div>

            <div className="form-group">
              <div className="form-label-row">
                <label htmlFor="message" className="form-label">Message</label>
                <span className="form-char-count">{formData.message.length} chars</span>
              </div>
              <textarea
                id="message"
                name="message"
                className="form-textarea"
                value={formData.message}
                onChange={handleChange}
                placeholder="Hi Arun, I would love to connect and discuss..."
              />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </div>

            {submitState === 'success' && (
              <div className="contact-success-banner">
                <CheckCircle2 size={18} />
                <span>Message sent! Thank you for reaching out — Arun will reply shortly.</span>
              </div>
            )}

            {submitState === 'error' && (
              <div className="contact-error-banner">
                <span>
                  Direct send failed. You can{' '}
                  <a href={buildMailtoHref()} className="contact-fallback-link">
                    open your email app
                  </a>{' '}
                  or email moorthyarun2007@gmail.com directly.
                </span>
              </div>
            )}

            <div className="contact-submit-row">
              <button type="submit" className="btn btn-primary contact-submit-btn" disabled={isSending}>
                <Send size={18} /> {isSending ? 'Sending...' : 'Send Message'}
              </button>
              <a href={buildMailtoHref()} className="btn btn-secondary contact-mailto-btn">
                <Mail size={16} /> Open Email App
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
