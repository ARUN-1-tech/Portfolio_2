import React, { useState, useEffect } from 'react';
import { Sparkles, Code2, Cpu, Layers, ArrowRight } from 'lucide-react';

/**
 * Attractive liquid glassmorphic entrance animation shown when entering the portfolio.
 */
export default function IntroLoader({ isVisible, onSkip }) {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);

  const statusMessages = [
    'Initializing Liquid Workspace...',
    'Loading AI & Full-Stack Showcase...',
    'Welcome to Arun T\'s Portfolio',
  ];

  useEffect(() => {
    if (!isVisible) return;

    const start = performance.now();
    const duration = 2100;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - ratio, 3);
      const pct = Math.round(eased * 100);
      setProgress(pct);

      if (pct < 40) setStatusIndex(0);
      else if (pct < 82) setStatusIndex(1);
      else setStatusIndex(2);

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isVisible]);

  return (
    <div className={`loader-screen ${!isVisible ? 'fade-out' : ''}`} aria-hidden={!isVisible}>
      {/* Ambient liquid aurora orbs */}
      <div className="intro-aurora intro-aurora-1" />
      <div className="intro-aurora intro-aurora-2" />
      <div className="intro-aurora intro-aurora-3" />

      {/* Floating liquid glass tech pills */}
      <div className="intro-floating-pills" aria-hidden="true">
        <span className="intro-pill intro-pill-1">
          <Code2 size={14} /> Full Stack
        </span>
        <span className="intro-pill intro-pill-2">
          <Cpu size={14} /> AI & Vision
        </span>
        <span className="intro-pill intro-pill-3">
          <Layers size={14} /> Spring & Django
        </span>
        <span className="intro-pill intro-pill-4">
          <Sparkles size={14} /> React UI
        </span>
      </div>

      {/* Central liquid glassmorphic crest */}
      <div className="intro-center-card">
        <div className="intro-orbit-wrap">
          <div className="intro-orbit-ring intro-orbit-ring-outer" />
          <div className="intro-orbit-ring intro-orbit-ring-inner" />
          <div className="intro-monogram">
            <span className="text-gradient">AT</span>
          </div>
        </div>

        <div className="loader-logo">
          <span className="text-gradient">ARUN T</span>
        </div>

        <p className="intro-status-text" key={statusIndex}>
          {statusMessages[statusIndex]}
        </p>

        <div className="intro-progress-wrap">
          <div className="loader-progress-bar">
            <div className="loader-progress" style={{ width: `${progress}%` }} />
          </div>
          <span className="intro-progress-pct">{progress}%</span>
        </div>
      </div>

      {onSkip && isVisible && (
        <button type="button" className="intro-skip-btn" onClick={onSkip}>
          Skip Intro <ArrowRight size={14} />
        </button>
      )}
    </div>
  );
}
