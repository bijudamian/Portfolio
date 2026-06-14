import React, { useEffect, useRef, useState } from 'react';
import { audio } from '../lib/audio';

const TRAIL_LENGTH = 8;

interface Point {
  x: number;
  y: number;
  timestamp: number;
}

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const mouseRef = useRef({ x: -100, y: -100 });
  const trailRef = useRef<Point[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let lastTime = performance.now();
    let lastX = -100;
    let lastY = -100;
    let moveTimeout: ReturnType<typeof setTimeout> | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      const dt = Math.max(now - lastTime, 1); // ms
      
      if (lastX !== -100 && lastY !== -100) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        const dist = Math.sqrt(dx*dx + dy*dy);
        const velocity = (dist / dt) * 10; // Simple velocity metric
        
        if (!audio.isDragging) {
          audio.startDrag();
        }
        audio.updateDrag(velocity);
        
        if (moveTimeout) clearTimeout(moveTimeout);
        moveTimeout = setTimeout(() => {
          audio.stopDrag();
        }, 100);
      }

      lastTime = now;
      lastX = e.clientX;
      lastY = e.clientY;
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleClick = () => {
      audio.playClick();
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable = window.getComputedStyle(target).cursor === 'pointer' || 
                          target.tagName.toLowerCase() === 'a' ||
                          target.tagName.toLowerCase() === 'button';
      setIsHovering(isClickable);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('mouseover', handleMouseOver);
      if (moveTimeout) clearTimeout(moveTimeout);
      audio.stopDrag();
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      // Resize canvas to window size
      if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const now = performance.now();
      
      // Update trail
      if (mouseRef.current.x !== -100) {
        trailRef.current.push({ x: mouseRef.current.x, y: mouseRef.current.y, timestamp: now });
      }
      
      // Remove points older than 1.2s (1200ms)
      trailRef.current = trailRef.current.filter(p => now - p.timestamp < 1200);

      // Keep only max length just in case
      if (trailRef.current.length > TRAIL_LENGTH) {
        trailRef.current = trailRef.current.slice(-TRAIL_LENGTH);
      }

      // Determine color based on scroll ratio
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const scrollRatio = docHeight > 0 ? scrollY / docHeight : 0;
      
      let r, g, b;
      if (scrollRatio < 0.4) {
        // Cyan (0, 217, 255)
        r = 0; g = 217; b = 255;
      } else if (scrollRatio < 0.7) {
        // Violet (124, 58, 237)
        r = 124; g = 58; b = 237;
      } else {
        // Green (57, 255, 20)
        r = 57; g = 255; b = 20;
      }

      // Draw lines and dots
      const trail = trailRef.current;
      if (trail.length > 0) {
        ctx.beginPath();
        for (let i = 0; i < trail.length; i++) {
          const pt = trail[i];
          const age = now - pt.timestamp;
          const opacity = Math.max(0, 1 - (age / 1200));
          
          if (i === 0) {
            ctx.moveTo(pt.x, pt.y);
          } else {
            ctx.lineTo(pt.x, pt.y);
          }
        }
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.3)`;
        ctx.lineWidth = 1;
        ctx.stroke();

        trail.forEach((pt) => {
          const age = now - pt.timestamp;
          const opacity = Math.max(0, 1 - (age / 1200));
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${opacity})`;
          ctx.fill();
        });
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [scrollY]);

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  // Crosshair style if hovering
  return (
    <>
      <canvas 
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9998]"
      />
      <div 
        className={`fixed pointer-events-none z-[9999] transition-transform duration-100 ease-out flex items-center justify-center
          ${isHovering ? 'scale-[2.5]' : 'scale-100'}`}
        style={{
          width: '32px',
          height: '32px',
          transform: `translate3d(${mouseRef.current.x - 16}px, ${mouseRef.current.y - 16}px, 0) scale(${isHovering ? 1.5 : 1})`,
          left: 0,
          top: 0
        }}
      >
        {isHovering ? (
          <>
            <div className="absolute w-full h-[1px] bg-cyan/50" />
            <div className="absolute h-full w-[1px] bg-cyan/50" />
            <div className="absolute w-8 h-8 rounded-full border border-cyan/40 animate-ping opacity-50" />
            <div className="absolute w-12 h-12 rounded-full border border-cyan/20 animate-ping opacity-25" style={{ animationDuration: '2s' }}/>
          </>
        ) : (
          <div className="w-2 h-2 rounded-full border border-white bg-transparent mix-blend-difference" />
        )}
      </div>
    </>
  );
}
