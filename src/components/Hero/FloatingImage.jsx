import React, { forwardRef } from 'react';
import './Hero.css';

const FloatingImage = forwardRef((props, ref) => {
  const {
    id,
    src,
    alt,
    x,
    y,
    width,
    height,
    depth,
    speed,
    scale,
    rotation,
    direction,
  } = props;

  // Determine z-index layer based on depth system (0.15 - 1.0)
  const zIndex = Math.floor((depth || 0.5) * 10) + 1;
  const isBackground = (depth || 0.5) < 0.4;

  return (
    <div
      ref={(el) => {
        if (ref) {
          if (typeof ref === 'function') ref(el);
          else ref.current = el;
        }
      }}
      className={`floating-image-container ${
        isBackground ? 'is-background-layer' : 'is-foreground-layer'
      }`}
      style={{
        left: `${x}vw`,
        top: `${y}vh`,
        zIndex: zIndex,
        opacity: 0, // initially 0 opacity for GSAP directional entrance animation
      }}
      data-id={id}
      data-depth={depth}
      data-speed={speed}
      data-direction={direction}
    >
      <div
        className="floating-image-inner"
        style={{
          width: `${width}px`,
          height: `${height}px`,
          transform: `scale(${scale || 1}) rotate(${rotation || 0}deg)`,
        }}
      >
        <img
          src={src}
          alt={alt || `Editorial portfolio visual ${id}`}
          className="floating-image-img"
          draggable="false"
          loading="eager"
        />
      </div>
    </div>
  );
});

FloatingImage.displayName = 'FloatingImage';

export default FloatingImage;
