'use client';

import { motion } from 'framer-motion';
import {
  FiCode,
  FiSmartphone,
  FiCalendar,
  FiBarChart2,
  FiSettings,
  FiLayers,
} from 'react-icons/fi';

const services = [
  {
    icon: <FiCode size={22} />,
    title: 'Premium Web Development',
    description: 'High-performance web applications built with Next.js, React, and modern tooling — optimized for speed, SEO, and conversion.',
    benefits: [
      'Custom Next.js / React applications',
      'Pixel-perfect UI implementation',
      'Performance optimization (Core Web Vitals)',
      'SEO-friendly architecture',
    ],
  },
  {
    icon: <FiSmartphone size={22} />,
    title: 'React Native Mobile Apps',
    description: 'Cross-platform iOS & Android apps with native performance, offline support, and seamless backend integration.',
    benefits: [
      'iOS & Android from single codebase',
      'Native-like performance & animations',
      'Push notifications & deep linking',
      'Offline-first architecture',
    ],
  },
  {
    icon: <FiCalendar size={22} />,
    title: 'Booking & Management Platforms',
    description: 'Custom booking systems for service businesses — real-time availability, automated workflows, and admin dashboards.',
    benefits: [
      'Real-time availability management',
      'Automated email/SMS notifications',
      'Client & staff portals',
      'Payment gateway integration',
    ],
  },
  {
    icon: <FiBarChart2 size={22} />,
    title: 'Analytics & Admin Dashboards',
    description: 'Data visualization tools that turn complex datasets into actionable business intelligence with intuitive interfaces.',
    benefits: [
      'Real-time data dashboards',
      'Custom chart & report builders',
      'Role-based access control',
      'CSV / PDF export functionality',
    ],
  },
  {
    icon: <FiSettings size={22} />,
    title: 'Custom Business Software',
    description: 'Bespoke internal tools and business process automation — ERP modules, CRMs, and operational platforms.',
    benefits: [
      'Workflow automation systems',
      'Inventory & resource management',
      'Custom CRM solutions',
      'Third-party API integrations',
    ],
  },
  {
    icon: <FiLayers size={22} />,
    title: 'Full Stack Architecture',
    description: 'End-to-end technical design and implementation — from database schema to frontend UI, built to scale.',
    benefits: [
      'Scalable REST / GraphQL APIs',
      'Database design & optimization',
      'Authentication & security',
      'Cloud deployment (Vercel, AWS)',
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="mb-20"
      >
        <p className="section-label mb-4">What I Offer</p>
        <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
          Services built for{' '}
          <span className="gradient-text">impact</span>
        </h2>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            viewport={{ once: true }}
            className="group card h-full"
          >
            <div className="text-premium-text-muted group-hover:text-premium-accent transition-colors duration-300 mb-5">
              {service.icon}
            </div>
            <h3 className="text-lg font-bold mb-3 group-hover:text-premium-accent transition-colors">
              {service.title}
            </h3>
            <p className="text-sm text-premium-text-secondary leading-relaxed mb-5">
              {service.description}
            </p>
            <ul className="space-y-2">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-2 text-xs text-premium-text-muted">
                  <span className="text-premium-accent">→</span>
                  {benefit}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
