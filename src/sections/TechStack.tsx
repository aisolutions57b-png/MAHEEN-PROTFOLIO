import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const tools = [
  'n8n',
  'OpenAI API',
  'Apify',
  'Google Sheets',
  'Airtable',
  'Meta Developer Platform',
  'WhatsApp Business API',
];

export default function TechStack() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative py-24 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 text-sm font-medium tracking-widest uppercase mb-4 block">
            — Tech Stack
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold">
            <span className="text-white">Tools &</span>
            <br />
            <span className="gradient-text">Technologies</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {tools.map((tool, index) => (
            <motion.div
              key={tool}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
              className="glass-card px-6 py-3 text-white font-medium hover:bg-white/10 transition-colors cursor-default"
            >
              {tool}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
