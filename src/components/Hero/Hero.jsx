import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import FloatingImageField from './FloatingImageField';
import HeroContent from './HeroContent';
import './Hero.css';

const Hero = ({ onCtaClick }) => {
  const heroRef = useRef(null);
  const titleLinesRef = useRef([]);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // -------------------------------------------------------------
      // TYPOGRAPHY & CTA REVEAL TIMELINE
      // -------------------------------------------------------------
      const entranceTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      gsap.set(titleLinesRef.current, { y: 65, opacity: 0, rotateX: -12 });
      gsap.set(ctaRef.current, { y: 25, opacity: 0 });

      // Reveal Typography Lines
      entranceTl.to(titleLinesRef.current, {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 1.15,
        stagger: 0.14,
      });

      // Reveal CTA Button
      entranceTl.to(
        ctaRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
        },
        '-=0.5'
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="hero-section">
      <div className="hero-bg-canvas" />

      {/* Dynamic Floating Image Field Ecosystem */}
      <FloatingImageField heroRef={heroRef} />

      {/* Hero Center Content: Typography & CTA */}
      <HeroContent titleLinesRef={titleLinesRef} ctaRef={ctaRef} onCtaClick={onCtaClick} />
    </section>
  );
};

export default Hero;
