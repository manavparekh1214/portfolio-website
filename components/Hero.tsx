'use client';

import { motion } from 'framer-motion';
import { FiArrowRight, FiCode } from 'react-icons/fi';

const stats = [
  { value: '1.5+', label: 'Years Experience' },
  { value: '10+', label: 'Projects Built' },
  { value: '97%', label: 'Client Satisfaction' },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-20 max-w-7xl mx-auto">
      {/* Background Orbs */}
      <div
        className="orb w-96 h-96 bg-white/5 -top-20 -right-32"
        style={{ animation: 'pulse 6s ease-in-out infinite' }}
      />
      <div
        className="orb w-64 h-64 bg-white/3 bottom-20 -left-16"
        style={{ animation: 'pulse 8s ease-in-out infinite 2s' }}
      />

      <div className="relative z-10 w-full">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 mb-8"
        >
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="section-label">Available for new projects</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight mb-8"
        >
          Building{' '}
          <span className="gradient-text">premium</span>
          <br />
          digital experiences
          <br />
          <span className="text-premium-text-muted">for ambitious brands.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg md:text-xl text-premium-text-secondary max-w-2xl mb-10 leading-relaxed"
        >
          Full-stack developer specializing in React Native, Node.js, and modern web applications.
          I craft clean, performant, and scalable solutions that drive real business impact.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 mb-20"
        >
          <a href="#work" className="btn-primary flex items-center gap-2 w-fit">
            View Work <FiArrowRight size={16} />
          </a>
          <a href="#contact" className="btn-secondary flex items-center gap-2 w-fit">
            Contact Me
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap gap-12 border-t border-premium-border pt-10"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
            >
              <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-sm text-premium-text-muted">{stat.label}</div>
            </motion.div>
          ))}

          {/* Floating Badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="ml-auto hidden lg:flex items-center gap-2 border border-premium-border rounded-sm px-4 py-2 bg-premium-card-bg self-center"
          >
            <FiCode size={14} className="text-premium-accent" />
            <span className="text-xs text-premium-text-secondary">React Native • Node.js • Next.js</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
