'use client';

import { motion } from 'framer-motion';
import {
  FiSearch,
  FiMap,
  FiLayout,
  FiCpu,
  FiZap,
  FiHeadphones,
} from 'react-icons/fi';

const steps = [
  {
    number: '01',
    icon: <FiSearch size={18} />,
    title: 'Discovery',
    description: 'Deep dive into your goals, audience, and technical requirements to define a clear project scope.',
    details: ['Business objectives analysis', 'Tech stack evaluation', 'Timeline & milestone planning'],
  },
  {
    number: '02',
    icon: <FiMap size={18} />,
    title: 'Strategy',
    description: 'Architectural decisions, technology choices, and a detailed development roadmap.',
    details: ['System architecture design', 'API design & data modeling', 'Risk assessment & mitigation'],
  },
  {
    number: '03',
    icon: <FiLayout size={18} />,
    title: 'Design',
    description: 'Wireframes and UI/UX designs crafted for usability, beauty, and conversion.',
    details: ['Component library setup', 'Responsive layouts', 'Interaction design'],
  },
  {
    number: '04',
    icon: <FiCpu size={18} />,
    title: 'Development',
    description: 'Clean, tested, and documented code delivery — with regular progress updates.',
    details: ['Iterative feature delivery', 'Code reviews & testing', 'Weekly progress reports'],
  },
  {
    number: '05',
    icon: <FiZap size={18} />,
    title: 'Launch',
    description: 'Production-grade deployment with performance optimization and monitoring.',
    details: ['CI/CD pipeline setup', 'Performance auditing', 'Analytics integration'],
  },
  {
    number: '06',
    icon: <FiHeadphones size={18} />,
    title: 'Support',
    description: 'Post-launch maintenance, bug fixes, and feature iterations as your product grows.',
    details: ['Bug fixes & patches', 'Feature enhancements', 'Performance monitoring'],
  },
];

export default function Process() {
  return (
    <section id="process" className="py-32 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="mb-20"
      >
        <p className="section-label mb-4">How I Work</p>
        <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
          A process built for{' '}
          <span className="gradient-text">clarity</span>
        </h2>
      </motion.div>

      {/* Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {steps.map((step, i) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: true }}
            className="group card relative overflow-hidden"
          >
            {/* Background number */}
            <span className="absolute top-4 right-4 text-6xl font-bold text-premium-text-muted/10 font-mono select-none">
              {step.number}
            </span>

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-premium-text-muted group-hover:text-premium-accent transition-colors">
                  {step.icon}
                </div>
                <h3 className="font-bold text-lg group-hover:text-premium-accent transition-colors">
                  {step.title}
                </h3>
              </div>
              <p className="text-sm text-premium-text-secondary leading-relaxed mb-4">
                {step.description}
              </p>
              <ul className="space-y-1.5">
                {step.details.map((detail) => (
                  <li key={detail} className="text-xs text-premium-text-muted flex items-center gap-2">
                    <span className="text-premium-accent">→</span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
