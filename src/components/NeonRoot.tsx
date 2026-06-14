import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';

export default function NeonRoot() {
  const { scrollYProgress } = useScroll();
  
  // Smooth out the scroll progress so the line feels fluid and electric
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001
  });

  // Calculate slightly delayed versions of progress for different branches
  // Branch 1: Starts at y ~ 200 (20% of page), grows for next 20%
  const branch1Progress = useTransform(smoothProgress, [0.15, 0.35], [0, 1]);
  // Branch 2: Starts at y ~ 450 (45% of page)
  const branch2Progress = useTransform(smoothProgress, [0.4, 0.55], [0, 1]);
  // Branch 3: Starts at y ~ 700 (70% of page)
  const branch3Progress = useTransform(smoothProgress, [0.65, 0.85], [0, 1]);
  // Branch 4: Short spark near the end
  const branch4Progress = useTransform(smoothProgress, [0.85, 0.95], [0, 1]);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden mix-blend-screen opacity-70">
      <svg 
        className="absolute top-0 left-0 w-full h-full"
        viewBox="0 0 100 1000"
        preserveAspectRatio="none"
        style={{ filter: 'drop-shadow(0 0 8px rgba(57,255,20,0.8)) drop-shadow(0 0 20px rgba(57,255,20,0.4))' }}
      >
        {/* Main Root Path: Zigzags from Top-Left (5, 0) to Bottom-Right (85, 1000) */}
        <motion.path
          d="
            M -5 0 
            Q 15 50, 10 100 
            T 25 200 
            T 15 300 
            Q 40 400, 30 500 
            T 50 600
            T 40 700
            Q 70 800, 60 900
            T 85 1000
          "
          fill="none"
          stroke="#39ff14"
          strokeWidth="2.5"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            pathLength: smoothProgress,
          }}
        />

        {/* Branch 1 */}
        <motion.path
          d="
            M 25 200
            Q 40 230, 35 260
            T 55 300
          "
          fill="none"
          stroke="#39ff14"
          strokeWidth="1.5"
          strokeDasharray="2 4"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          style={{
            pathLength: branch1Progress,
            opacity: branch1Progress
          }}
        />

        {/* Branch 2 */}
        <motion.path
          d="
            M 30 500
            Q 10 520, 15 550
            T 5 580
          "
          fill="none"
          stroke="#39ff14"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          style={{
            pathLength: branch2Progress,
            opacity: branch2Progress
          }}
        />

        {/* Branch 3 */}
        <motion.path
          d="
            M 40 700
            Q 60 740, 50 780
            T 80 820
          "
          fill="none"
          stroke="#39ff14"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          style={{
            pathLength: branch3Progress,
            opacity: branch3Progress
          }}
        />

        {/* Branch 4 */}
        <motion.path
          d="
            M 60 900
            L 50 920
            L 70 940
            L 60 970
          "
          fill="none"
          stroke="#39ff14"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          style={{
            pathLength: branch4Progress,
            opacity: branch4Progress
          }}
        />
      </svg>

      {/* A static glowing ball that traces the tip of the root could be cool, but pathLength handles it magically enough! */}
    </div>
  );
}
