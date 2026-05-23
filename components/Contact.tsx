'use client';

import { motion } from 'framer-motion';
import { FiMail, FiLinkedin, FiGithub, FiMessageCircle, FiArrowRight } from 'react-icons/fi';

const contactLinks = [
  {
    icon: <FiMail size={20} />,
    label: 'Email',
    href: 'mailto:parekhmanav012@gmail.com',
    value: 'parekhmanav012@gmail.com',
    description: 'Best for project inquiries',
  },
  {
    icon: <FiLinkedin size={20} />,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/manavparekh1214',
    value: 'manavparekh1214',
    description: 'Connect professionally',
  },
  {
    icon: <FiMessageCircle size={20} />,
    label: 'WhatsApp',
    href: 'https://wa.me/919265268155',
    value: '+91 9265268155',
    description: 'Quick conversations',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-32 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="mb-20"
      >
        <p className="section-label mb-4">Get In Touch</p>
        <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
          Let&apos;s build something
          <br />
          <span className="gradient-text">exceptional</span>
        </h2>
        <p className="mt-6 text-lg text-premium-text-secondary max-w-xl">
          Have a project in mind? I&apos;d love to hear about it. Reach out through any of the channels below and I&apos;ll get back to you promptly.
        </p>
      </motion.div>

      {/* Contact Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
        {contactLinks.map((link, i) => (
          <motion.a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('mailto') ? undefined : '_blank'}
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            className="group card flex items-center gap-5"
          >
            <div className="w-12 h-12 rounded-sm border border-premium-border flex items-center justify-center text-premium-text-muted group-hover:text-premium-accent group-hover:border-premium-accent/50 transition-all shrink-0">
              {link.icon}
            </div>
            <div className="min-w-0">
              <p className="section-label mb-0.5">{link.label}</p>
              <p className="font-semibold text-sm truncate group-hover:text-premium-accent transition-colors">
                {link.value}
              </p>
              <p className="text-xs text-premium-text-muted mt-0.5">{link.description}</p>
            </div>
            <FiArrowRight
              size={16}
              className="ml-auto text-premium-text-muted group-hover:text-premium-accent group-hover:translate-x-1 transition-all shrink-0"
            />
          </motion.a>
        ))}
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        viewport={{ once: true }}
        className="border border-premium-border rounded-sm p-10 text-center glow"
      >
        <p className="text-premium-text-muted mb-2 text-sm">Ready to start a project?</p>
        <h3 className="text-2xl font-bold mb-6">Send me an email directly</h3>
        <a href="mailto:parekhmanav012@gmail.com" className="btn-primary inline-flex items-center gap-2">
          parekhmanav012@gmail.com <FiArrowRight size={16} />
        </a>
        <p className="mt-4 text-xs text-premium-text-muted">Usually responds within 24 hours</p>
      </motion.div>
    </section>
  );
}
