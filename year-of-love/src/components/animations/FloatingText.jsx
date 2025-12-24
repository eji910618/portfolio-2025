import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

const FloatingText = ({ text, className, duration = 2 }) => {
  const textRef = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(
        textRef.current,
        {
          y: -10,
        },
        {
          y: 10,
          duration: duration,
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut',
        },
      );
    },
    { scope: textRef },
  );

  return (
    <div
      ref={textRef}
      className={`instrument-serif-regular text-title ${className}`}
    >
      {text}
      <span>{text}</span>
    </div>
  );
};

export default FloatingText;
