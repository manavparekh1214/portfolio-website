'use client';

import { FiLinkedin, FiGithub, FiMail } from 'react-icons/fi';

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-premium-border px-6 md:px-12 lg:px-20 py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        {/* Brand */}
        <div>
          <span className="gradient-text text-xl font-bold block mb-1">Manav Parekh</span>
          <p className="text-xs text-premium-text-muted">Full Stack & React Native Developer</p>
          <ul className="mt-2 space-y-0.5">
            <li className="text-premium-text-secondary text-sm">Surat, Gujarat, India</li>
            <li className="text-premium-text-secondary text-sm">parekhmanav012@gmail.com</li>
          </ul>
        </div>

        {/* Nav */}
        <nav className="flex gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-premium-text-muted hover:text-premium-text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Socials */}
        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/manavparekh1214"
            target="_blank"
            rel="noopener noreferrer"
            className="text-premium-text-muted hover:text-premium-accent transition-colors"
          >
            <FiLinkedin size={18} />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-premium-text-muted hover:text-premium-accent transition-colors"
          >
            <FiGithub size={18} />
          </a>
          <a
            href="mailto:parekhmanav012@gmail.com"
            className="text-premium-text-muted hover:text-premium-accent transition-colors"
          >
            <FiMail size={18} />
          </a>
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-premium-border flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-xs text-premium-text-muted">
          © {new Date().getFullYear()} Manav Parekh. All rights reserved.
        </p>
        <p className="text-xs text-premium-text-muted">
          Built with Next.js · TypeScript · Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
