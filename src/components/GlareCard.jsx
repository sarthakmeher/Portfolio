import React, { useRef } from 'react';

export function GlareCard({ className = '', glareClassName = 'bento__glare', style, children, tiltStrength = 4, ...rest }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;
    const rx = ((y - rect.height / 2) / (rect.height / 2)) * -tiltStrength;
    const ry = ((x - rect.width / 2) / (rect.width / 2)) * tiltStrength;

    el.style.setProperty('--glare-x', `${px}%`);
    el.style.setProperty('--glare-y', `${py}%`);
    el.style.setProperty('--glare-opacity', '1');
    el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--glare-opacity', '0');
    el.style.transform = '';
  };

  return (
    <div
      ref={cardRef}
      className={className}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      <div className={glareClassName} aria-hidden="true" />
      {children}
    </div>
  );
}
