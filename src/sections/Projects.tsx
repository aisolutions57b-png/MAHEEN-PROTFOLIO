import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'SmartDental AI',
    subtitle: 'Customer Support & Appointment Booking System for Dental Clinics',
    features: [
      'Instant patient responses',
      'Automated appointment scheduling',
      'Reduced front desk workload',
      'Improved patient experience',
    ],
    hasDemo: true,
    demoLink: 'https://drive.google.com/file/d/1wi6Z9AASl8Vc3yWJIJ2TACwSalL0_d7w/view?usp=drivesdk',
  },
  {
    title: 'MedSpaFlow AI',
    subtitle: 'Customer Support & Appointment Booking System for MedSpa Clinics',
    features: [
      '24/7 customer engagement',
      'Automated consultation booking',
      'Faster lead conversion',
      'Reduced administrative work',
    ],
    hasDemo: true,
    demoLink: 'https://drive.google.com/file/d/1wIuP_A0d1ik98shFNna7yWrlvj8eOHBb/view?usp=drivesdk',
  },
  {
    title: 'InstaLead Engine',
    subtitle: 'Instagram Lead Scraper & Lead Generation System',
    features: [
      'Automated lead sourcing',
      'Eliminated manual prospecting',
      'Faster lead generation',
      'Organized outreach-ready data',
    ],
    hasDemo: true,
    demoLink: 'https://drive.google.com/file/d/1-cHFCEX6dSHvhnA9g8jV7xRgJmi5ouHB/view?usp=drivesdk',
  },
  {
    title: 'EstateFlow AI',
    subtitle: 'Real Estate Lead Qualification & Property Recommendation System',
    features: [
      'Automated lead qualification',
      'Personalized property recommendations',
      'Automated appointment scheduling',
      'Faster response times',
    ],
    hasDemo: true,
    demoLink: 'https://drive.google.com/file/d/1wUixJj5VUBTMdp33U4F1Rv4ArBCrWyD2/view?usp=drivesdk',
  },
  {
    title: 'SalonSync AI',
    subtitle: 'Salon Appointment Booking & Customer Management System',
    features: [
      'Automated booking process',
      'Reduced scheduling conflicts',
      'Improved customer experience',
      'Less manual coordination',
    ],
    hasDemo: true,
    demoLink: 'https://drive.google.com/file/d/1wV4GiXk0PKyvXTrvQoMwrccbtGYlHdVH/view?usp=drivesdk',
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="relative py-24 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 text-sm font-medium tracking-widest uppercase mb-4 block">
            — Portfolio
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold">
            <span className="text-white">Featured</span>
            <br />
            <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 flex flex-col"
            >
              <h3 className="text-white font-bold text-xl mb-2">{project.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{project.subtitle}</p>
              <ul className="space-y-2 mb-6 flex-1">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-gray-300">
                    <Check size={16} className="text-purple-400 mt-0.5 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              {project.hasDemo && (
                <a
                  href={project.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors"
                >
                  View Demo <ExternalLink size={14} />
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
