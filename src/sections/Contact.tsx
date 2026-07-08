import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Phone, Mail, ArrowRight } from 'lucide-react';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" className="relative py-24 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 text-sm font-medium tracking-widest uppercase mb-4 block">
            — Get in Touch
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold">
            <span className="text-white">Maheen Ansari</span>
          </h2>
          <p className="text-gray-400 mt-4 text-lg">AI Automation Specialist</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-lg mx-auto"
        >
          <div className="glass-card-strong p-8 text-center">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 text-gray-300">
              <a href="tel:+923113092636" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone size={18} />
                +92 311 3092636
              </a>
              <span className="hidden sm:inline text-gray-600">|</span>
              <a href="mailto:aisolutions@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail size={18} />
                aisolutions@gmail.com
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+923113092636"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
              >
                Call Now <ArrowRight size={16} />
              </a>
              <a
                href="mailto:aisolutions@gmail.com"
                className="inline-flex items-center justify-center gap-2 border border-white/20 text-white px-6 py-3 rounded-full font-medium hover:bg-white/5 transition-colors"
              >
                Send Email <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
