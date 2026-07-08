import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Search, PenTool, Code2, TrendingUp } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Identify Bottlenecks',
    description: 'Deep-dive analysis of your current workflows to pinpoint inefficiencies, manual tasks, and areas where automation can deliver maximum impact',
  },
  {
    number: '02',
    icon: PenTool,
    title: 'Design Intelligent Workflows',
    description: 'Create detailed automation blueprints mapping out every step, decision point, and integration required for a seamless workflow',
  },
  {
    number: '03',
    icon: Code2,
    title: 'Build AI Systems',
    description: 'Develop and deploy production-ready automation systems using cutting-edge AI tools and no-code/low-code platforms',
  },
  {
    number: '04',
    icon: TrendingUp,
    title: 'Optimize & Scale',
    description: 'Monitor performance, refine workflows based on real data, and scale your automation infrastructure as your business grows',
  },
];

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="process" className="relative py-24 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 text-sm font-medium tracking-widest uppercase mb-4 block">
            — How I Work
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold">
            <span className="text-white">My</span>{' '}
            <span className="gradient-text">Process</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              <div className="text-6xl font-bold text-white/5 mb-4">{step.number}</div>
              <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-4">
                <step.icon size={24} className="text-purple-400" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-3">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
