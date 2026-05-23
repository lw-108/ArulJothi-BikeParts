import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ZigZagTitles() {
  const { scrollYProgress } = useScroll();
  // Three titles with different offset progress ranges
  const title1Y = useTransform(scrollYProgress, [0, 0.2], ['0%', '-30%']);
  const title2Y = useTransform(scrollYProgress, [0.2, 0.4], ['30%', '-30%']);
  const title3Y = useTransform(scrollYProgress, [0.4, 0.6], ['30%', '0%']);

  return (
    <section className="relative h-[200vh]">
      <motion.h2
        style={{ y: title1Y }}
        className="absolute left-1/4 top-1/3 text-4xl md:text-6xl font-bold text-primary"
      >
        Precision Parts
      </motion.h2>
      <motion.h2
        style={{ y: title2Y }}
        className="absolute right-1/4 top-1/2 text-4xl md:text-6xl font-bold text-primary"
      >
        Aero Dynamics
      </motion.h2>
      <motion.h2
        style={{ y: title3Y }}
        className="absolute left-1/2 top-2/3 transform -translate-x-1/2 text-4xl md:text-6xl font-bold text-primary"
      >
        Velocity X
      </motion.h2>
    </section>
  );
}
