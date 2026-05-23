'use client';

import { motion } from 'framer-motion';
import {
  FiMonitor,
  FiServer,
  FiDatabase,
  FiSmartphone,
  FiTool,
  FiStar,
} from 'react-icons/fi';

const categories = [
  {
    icon: <FiMonitor size={18} />,
    title: 'Frontend',
    techs: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'React Query'],
  },
  {
    icon: <FiServer size={18} />,
    title: 'Backend',
    techs: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT Auth', 'Middleware', 'WebSockets'],
  },
  {
    icon: <FiDatabase size={18} />,
    title: 'Databases',
    techs: ['MSSQL', 'MySQL', 'MongoDB', 'PostgreSQL', 'Query Optimization', 'Data Modeling'],
  },
  {
    icon: <FiSmartphone size={18} />,
    title: 'Mobile',
    techs: ['React Native', 'Expo', 'Cross-Platform', 'Native Performance', 'Offline First', 'Push Notifications'],
  },
  {
    icon: <FiTool size={18} />,
    title: 'Tools & DevOps',
    techs: ['Git & GitHub', 'Vercel', 'Docker', 'Postman', 'VS Code', 'npm / yarn'],
  },
  {
    icon: <FiStar size={18} />,
    title: 'Practices',
    techs: ['Clean Architecture', 'System Design', 'Performance Tuning', 'Code Reviews', 'SOLID Principles', 'API Design'],
  },
];

export default function TechStack() {
  return (
    <section id="tech" className="py-32 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="mb-20"
      >
        <p className="section-label mb-4">Tech Stack</p>
        <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
          Tools I trust to
          <br />
          <span className="gradient-text">build great things</span>
        </h2>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            viewport={{ once: true }}
            className="group card"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="text-premium-text-muted group-hover:text-premium-accent transition-colors">
                {cat.icon}
              </div>
              <h3 className="font-bold text-sm tracking-widest uppercase text-premium-text-muted group-hover:text-premium-accent transition-colors">
                {cat.title}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {cat.techs.map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-3 py-1.5 border border-premium-border rounded-sm text-premium-text-secondary group-hover:border-premium-accent/30 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
