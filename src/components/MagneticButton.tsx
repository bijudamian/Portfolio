import React, { useRef, useState, useEffect } from 'react';
import { audio } from '../lib/audio';

interface Props {
  href?: string;
  className?: string;
  children: React.ReactNode;
  as?: 'button' | 'a';
  target?: string;
  rel?: string;
  onClick?: (e?: any) => void;
}

export default function MagneticButton({ as = 'button', href, className, children, ...props }: Props) {
  const ref = useRef<any>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;
    
    // Calculate distance to origin
    const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);
    
    // Magnetic pull radius.
    if (distance < 80) {
      setPosition({ x: distanceX * 0.3, y: distanceY * 0.3 });
    } else {
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const Component = as as any;

  return (
    <Component
      ref={ref}
      href={href}
      onMouseEnter={() => audio.playHover()}
      onClick={(e: React.MouseEvent) => {
        audio.playClick();
        if (props.onClick) (props as any).onClick(e);
      }}
      onMouseLeave={handleMouseLeave}
      className={`relative inline-flex overflow-hidden transform-gpu will-change-transform z-10 group/mag ${className || ''}`}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        transition: position.x === 0 && position.y === 0 ? 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)' : 'transform 0.1s linear'
      }}
      {...props}
    >
      <span className="relative z-20 flex items-center gap-2 pointer-events-none">
        {children}
      </span>
    </Component>
  );
}
