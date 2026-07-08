import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Brain, Zap, Workflow, TrendingUp, MessageSquare, Network } from 'lucide-react';

const skills = [
  {
    icon: Brain,
    title: 'Problem Solving',
    description: 'Identifying inefficiencies and designing strategic solutions that address core business challenges',
  },
  {
    icon: Zap,
    title: 'AI Automation',
    description: 'Building intelligent systems that replace manual processes with automated, AI-driven workflows',
  },
  {
    icon: Workflow,
    title: 'Workflow Design',
    description: 'Creating seamless, end-to-end automation flows that connect tools and eliminate friction',
  },
  {
    icon: TrendingUp,
    title: 'Business Process Optimization',
    description: 'Analyzing and refining operations to maximize productivity and reduce operational costs',
  },
  {
    icon: MessageSquare,
    title: 'AI Chatbot Development',
    description: 'Designing conversational AI agents that handle customer interactions 24/7 with human-like precision',
  },
  {
    icon: Network,
    title: 'Multi-Workflow & AI Infrastructure',
    description: 'Architecting complex, interconnected automation systems that scale with your business',
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="relative py-24 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 text-sm font-medium tracking-widest uppercase mb-4 block">
            — Expertise
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold">
            <span className="text-white">Skills &</span>
            <br />
            <span className="gradient-text">Expertise</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 hover:bg-white/10 transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-4 group-hover:bg-purple-500/30 transition-colors">
                <skill.icon size={24} className="text-purple-400" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{skill.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{skill.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
