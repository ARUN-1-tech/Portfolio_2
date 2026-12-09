import React from 'react';

/**
 * Simple, unique liquid-glass curtain & horizon-reveal entrance loader.
 */
export default function IntroLoader({ isVisible, onSkip }) {
  return (
    <div
      className={`simple-loader-curtain ${!isVisible ? 'curtain-exit' : ''}`}
      aria-hidden={!isVisible}
      onClick={onSkip}
    >
      <div className="simple-loader-core">
        <div className="simple-loader-monogram">
          <span className="simple-loader-letter">A</span>
          <span className="simple-loader-divider" />
          <span className="simple-loader-letter">T</span>
        </div>

        <div className="simple-loader-horizon">
          <span className="simple-loader-beam" />
        </div>

        <p className="simple-loader-caption">Arun T • Portfolio</p>
      </div>
    </div>
  );
}
