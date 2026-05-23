'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FiArrowRight } from 'react-icons/fi';

export default function About() {
  return (
    <section id="about" className="py-32 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="mb-20"
      >
        <p className="section-label mb-4">About Me</p>
        <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
          The person behind
          <br />
          <span className="gradient-text">the code</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left — Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div>
            <p className="section-label mb-3">Who I Am</p>
            <p className="text-lg text-premium-text-secondary leading-relaxed">
              I&apos;m a full-stack developer with 1.5+ years of professional experience building
              real-world applications used in production. I specialize in creating performant,
              scalable systems with clean architecture — from REST APIs to cross-platform mobile apps.
            </p>
          </div>

          <div>
            <p className="section-label mb-3">Core Expertise</p>
            <p className="text-premium-text-secondary">
              React Native · React.js · Next.js · Node.js · Express.js · TypeScript · MSSQL · MongoDB
            </p>
          </div>

          <div>
            <p className="section-label mb-3">Focus Areas</p>
            <p className="text-premium-text-secondary">
              Building premium digital products for ambitious brands, automotive & service industries,
              and data-driven enterprises that demand reliability and elegance.
            </p>
          </div>

          <div>
            <p className="section-label mb-3">My Philosophy</p>
            <p className="text-premium-text-secondary">
              Clean code, thoughtful architecture, and user-centric design. Every decision I make
              is rooted in delivering measurable value — not just shipping features.
            </p>
          </div>

          <a href="#contact" className="btn-primary flex items-center gap-2 w-fit">
            Get In Touch <FiArrowRight size={16} />
          </a>
        </motion.div>

        {/* Right — Photo */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative aspect-[3/4] max-w-sm mx-auto rounded-sm overflow-hidden border border-premium-border glow">
            <Image
              src="/images/Profile.jpeg"
              alt="Manav Parekh"
              fill
              className="object-cover"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-premium-dark-bg/60 to-transparent" />
          </div>

          {/* Floating badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-4 -left-4 bg-premium-card-bg border border-premium-border rounded-sm px-5 py-3 glow"
          >
            <p className="text-xs text-premium-text-muted mb-1">Currently based in</p>
            <p className="font-semibold text-sm">Surat, Gujarat, India</p>
          </motion.div>

          {/* Decorative corner */}
          <div className="absolute -top-3 -right-3 w-12 h-12 border-t-2 border-r-2 border-premium-accent/30" />
        </motion.div>
      </div>
    </section>
  );
}
