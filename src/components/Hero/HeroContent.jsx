import React, { forwardRef } from 'react';
import './Hero.css';

const HeroContent = forwardRef(({ titleLinesRef, ctaRef, onCtaClick }, ref) => {
  return (
    <div ref={ref} className="hero-content-wrapper">
      <h1 className="hero-title">
        <span className="title-line-wrap">
          <span
            ref={(el) => {
              if (titleLinesRef) titleLinesRef.current[0] = el;
            }}
            className="title-line"
          >
            A portfolio
          </span>
        </span>
        <span className="title-line-wrap">
          <span
            ref={(el) => {
              if (titleLinesRef) titleLinesRef.current[1] = el;
            }}
            className="title-line"
          >
            built for every
          </span>
        </span>
        <span className="title-line-wrap">
          <span
            ref={(el) => {
              if (titleLinesRef) titleLinesRef.current[2] = el;
            }}
            className="title-line"
          >
            step.
          </span>
        </span>
      </h1>

      <div ref={ctaRef} className="hero-cta-wrapper">
        <button
          className="hero-cta-button"
          aria-label="Explore Our Brands"
          onClick={onCtaClick}
        >
          <span>Explore Our Brands</span>
          <span className="cta-arrow" aria-hidden="true">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </span>
        </button>
      </div>
    </div>
  );
});

HeroContent.displayName = 'HeroContent';

export default HeroContent;
