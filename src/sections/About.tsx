import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-24 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-purple-400 text-sm font-medium tracking-widest uppercase mb-4 block">
              — About
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
              <span className="text-white">Turning Business</span>
              <br />
              <span className="text-white">Bottlenecks Into</span>
              <br />
              <span className="gradient-text">Intelligent</span>
              <br />
              <span className="gradient-text">Systems</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-gray-400 text-lg leading-relaxed">
              I help businesses eliminate repetitive work and improve operational
              efficiency through AI-powered automation. My focus is on solving real
              business problems by designing intelligent workflows that automate
              customer interactions, lead management, appointment scheduling, and
              internal operations.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
