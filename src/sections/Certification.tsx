import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, BadgeCheck, ExternalLink } from 'lucide-react';

export default function Certification() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="certification" className="relative py-24 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 text-sm font-medium tracking-widest uppercase mb-4 block">
            Official n8n Certification
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold">
            <span className="text-white">Professional</span>
            <br />
            <span className="gradient-text">Certification</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Verified credentials that demonstrate expertise and commitment to excellence
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="glass-card-strong p-8 lg:p-12 text-center">
            <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm mb-6">
              <BadgeCheck size={16} />
              Officially Verified
            </div>

            <div className="w-20 h-20 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-6">
              <Award size={40} className="text-purple-400" />
            </div>

            <h3 className="text-white font-bold text-2xl mb-4">
              Certified n8n AI Automation Professional
            </h3>

            <p className="text-gray-400 leading-relaxed mb-8 max-w-lg mx-auto">
              Successfully completed the official n8n AI Automation certification,
              demonstrating expertise in workflow automation, AI integrations, APIs,
              business process automation, and scalable AI systems.
            </p>

            <button className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-full font-medium hover:opacity-90 transition-opacity">
              View Official Certificate <ExternalLink size={16} />
            </button>

            <p className="text-gray-500 text-sm mt-8 flex items-center justify-center gap-2">
              Officially Certified by{' '}
              <span className="text-purple-400 font-semibold">n8n</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
