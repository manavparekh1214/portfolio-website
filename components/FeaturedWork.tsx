'use client';

import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';

const projects = [
  {
    number: '01',
    title: 'Parking Management System',
    description:
      'Comprehensive real-time vehicle tracking and parking management platform built for enterprise-grade operations with role-based access and advanced analytics.',
    features: [
      'Real-time vehicle entry/exit tracking with timestamps',
      'Multi-facility dashboard with live occupancy analytics',
      'Dynamic parking charge calculation engine',
      'Comprehensive reporting and data export system',
      'Role-based admin management with permissions',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MSSQL', 'RESTful API'],
    isRealProject: true,
    badge: 'Live Project',
  },
  {
    number: '02',
    title: 'Luxury Service Booking Platform',
    description:
      'Premium service booking experience for high-end brands — combining elegant UI with intelligent scheduling, gallery showcasing, and client management.',
    features: [
      'Premium service showcase with before/after gallery',
      'Intelligent real-time booking system',
      'Customer inquiry and CRM management',
      'Admin analytics and revenue dashboard',
      'Automated appointment reminders',
    ],
    technologies: ['Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    isRealProject: true,
    badge: 'Live Project',
  },
  {
    number: '03',
    title: 'Modern Analytics Dashboard',
    description:
      'Enterprise data visualization platform providing real-time insights, custom reporting, and intelligent filtering for data-driven organizations.',
    features: [
      'Real-time data visualization with interactive charts',
      'User management with granular access control',
      'Custom report builder and export engine',
      'Performance KPI tracking and alerts',
      'Advanced filtering and date-range analysis',
    ],
    technologies: ['React.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Chart.js'],
    isRealProject: false,
    badge: 'Concept',
  },
  {
    number: '04',
    title: 'Mobile App Ecosystem',
    description:
      'Cross-platform React Native application with offline-first architecture, secure authentication, and native performance optimizations.',
    features: [
      'React Native cross-platform iOS & Android',
      'Secure biometric authentication',
      'Intelligent push notification scheduling',
      'Offline-first with background sync',
      'Native-performance UI components',
    ],
    technologies: ['React Native', 'TypeScript', 'Node.js', 'SQLite', 'Firebase'],
    isRealProject: false,
    badge: 'Concept',
  },
];

export default function FeaturedWork() {
  return (
    <section id="work" className="py-32 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="mb-20"
      >
        <p className="section-label mb-4">Selected Work</p>
        <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
          Projects that{' '}
          <span className="gradient-text">matter</span>
        </h2>
      </motion.div>

      {/* Projects */}
      <div className="space-y-6">
        {projects.map((project, i) => (
          <motion.div
            key={project.number}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            viewport={{ once: true }}
            className="group card hover:glow cursor-default"
          >
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Left */}
              <div className="lg:w-1/2">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-5xl font-bold text-premium-text-muted/30 font-mono">
                    {project.number}
                  </span>
                  <span
                    className={`text-xs px-3 py-1 rounded-sm font-semibold tracking-wider ${
                      project.isRealProject
                        ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                        : 'bg-premium-border/50 text-premium-text-muted border border-premium-border'
                    }`}
                  >
                    {project.badge}
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-premium-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-premium-text-secondary leading-relaxed mb-6">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1 border border-premium-border rounded-sm text-premium-text-muted group-hover:border-premium-accent/40 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right */}
              <div className="lg:w-1/2">
                <p className="section-label mb-4">Key Features</p>
                <ul className="space-y-3">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-premium-text-secondary">
                      <span className="text-premium-accent mt-0.5 shrink-0">→</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
