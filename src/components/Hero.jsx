import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Mail, Sparkles, Code2, Cpu } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import heroPortrait from '../assets/hero-portrait.jpg';

export default function Hero({ isReady = true }) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const portraitRef = useRef(null);

  const words = [
    'Full Stack Developer',
    'Backend Developer',
    'AI Enthusiast',
    'Problem Solver',
  ];

  const TYPING_SPEED = 100;
  const DELETING_SPEED = 50;
  const PAUSE_DURATION = 2000;

  useEffect(() => {
    let timer;
    const currentWord = words[wordIndex];

    if (!isDeleting) {
      timer = setTimeout(() => {
        setText(currentWord.substring(0, text.length + 1));
      }, TYPING_SPEED);

      if (text === currentWord) {
        clearTimeout(timer);
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, PAUSE_DURATION);
      }
    } else {
      timer = setTimeout(() => {
        setText(currentWord.substring(0, text.length - 1));
      }, DELETING_SPEED);

      if (text === '') {
        setIsDeleting(false);
        setWordIndex((prevIndex) => (prevIndex + 1) % words.length);
      }
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex]);

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      if (window.lenis) {
        window.lenis.scrollTo(element, { offset: -95, duration: 1.2 });
      } else {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handlePortraitMove = (e) => {
    const card = portraitRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = -((y - rect.height / 2) / (rect.height / 2)) * 7;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 7;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  const handlePortraitLeave = () => {
    const card = portraitRef.current;
    if (!card) return;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
  };

  return (
    <section id="hero" className="section container">
      <div className={`hero-grid ${isReady ? 'hero-entered' : 'hero-entering'}`}>
        {/* Left Column: Intro & CTAs */}
        <div className="hero-content">
          <div className="hero-glass-badge hero-stagger hero-stagger-1">
            <span className="hero-badge-dot" />
            <Sparkles size={14} />
            <span>Full-Stack &amp; AI Engineering Portfolio</span>
          </div>

          <span className="hero-subtitle hero-stagger hero-stagger-2">Hello World, I&apos;m</span>
          <h1 className="hero-title hero-stagger hero-stagger-3">
            <span className="text-gradient">ARUN T</span>
          </h1>
          <div className="hero-tagline hero-stagger hero-stagger-4">
            I&apos;m a{' '}
            <span
              style={{
                borderRight: '2px solid hsl(var(--accent-glow))',
                paddingRight: '4px',
                animation: 'blink 0.8s infinite',
              }}
            >
              {text}
            </span>
          </div>
          <p className="hero-desc hero-stagger hero-stagger-5">
            Building AI-powered applications and scalable web solutions with a passion for innovation and real-world problem solving.
          </p>

          <div className="hero-buttons hero-stagger hero-stagger-6">
            <button
              className="btn btn-primary"
              onClick={() => handleScrollTo('projects')}
            >
              Explore Projects <ArrowRight size={18} />
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => handleScrollTo('contact')}
            >
              Get In Touch
            </button>
          </div>

          <div className="hero-socials hero-stagger hero-stagger-7">
            <a
              href="https://github.com/ARUN-1-tech"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com/in/arun-t-84b61b328"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:moorthyarun2007@gmail.com"
              className="hero-social-link"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Right Column: Liquid Glassmorphic Cropped B&W Portrait */}
        <div className="hero-visual hero-stagger hero-stagger-4">
          <div className="hero-portrait-aura" aria-hidden="true" />
          <div
            ref={portraitRef}
            className="glass-card hero-portrait-card"
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
          >
            <div className="hero-portrait-ring" aria-hidden="true" />
            <div className="hero-portrait-inner">
              <img
                src={heroPortrait}
                alt="Arun T portrait"
                className="hero-portrait-img"
              />
              <div className="hero-portrait-vignette" aria-hidden="true" />
            </div>

            {/* Floating Liquid Glass Pills */}
            <div className="hero-float-pill hero-float-pill-top">
              <Code2 size={14} />
              <span>Full Stack</span>
            </div>
            <div className="hero-float-pill hero-float-pill-bottom">
              <Cpu size={14} />
              <span>AI &amp; Vision</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blink {
          50% { border-color: transparent }
        }
      `}</style>
    </section>
  );
}
