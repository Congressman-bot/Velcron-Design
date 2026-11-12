// components/RevealOnScroll.jsx
import React from 'react';
import { motion } from 'framer-motion';

export default function RevealOnScroll({ children, className = "", delay = 0, direction = "up" }) {
  // Define directional offsets for slide-in effects
  const directions = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { y: 0, x: -50 },
    right: { y: 0, x: 50 },
  };

  const initialOffset = directions[direction] || directions.up;

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }} // Triggers slightly before scrolling into full view
      transition={{ duration: 0.8, delay: delay, ease: [0.21, 0.47, 0.32, 0.98] }} // Luxurious easing curve
      className={className}
    >
      {children}
    </motion.div>
  );
}