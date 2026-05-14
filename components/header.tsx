'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export function Header() {
  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/50 border-b border-border/30"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-2xl font-bold text-foreground"
        >
          <span className="text-accent">{'<'}</span>
          <span className="text-primary">ditsy</span>
          <span className="text-accent">{'/>'}</span>
        </motion.div>

        {/* Navigation */}
        <nav className="hidden md:flex gap-8">
          <motion.a
            href="#research"
            whileHover={{ color: 'hsl(var(--accent))' }}
            className="text-muted-foreground hover:text-accent transition-colors text-sm font-medium"
          >
            Research
          </motion.a>
          <motion.a
            href="#about"
            whileHover={{ color: 'hsl(var(--accent))' }}
            className="text-muted-foreground hover:text-accent transition-colors text-sm font-medium"
          >
            About
          </motion.a>
          <motion.a
            href="#skills"
            whileHover={{ color: 'hsl(var(--accent))' }}
            className="text-muted-foreground hover:text-accent transition-colors text-sm font-medium"
          >
            Skills
          </motion.a>
          <motion.a
            href="#resume"
            whileHover={{ color: 'hsl(var(--accent))' }}
            className="text-muted-foreground hover:text-accent transition-colors text-sm font-medium"
          >
            Resume
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ color: 'hsl(var(--accent))' }}
            className="text-muted-foreground hover:text-accent transition-colors text-sm font-medium"
          >
            Contact
          </motion.a>
        </nav>

        {/* Social Links */}
        <div className="flex gap-4 items-center">
          <motion.a
            href="https://x.com/Crypto_ditsy"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="text-muted-foreground hover:text-accent transition-colors"
            aria-label="X (Twitter)"
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 9 2.25 11-7a4.5 4.5 0 00.5-2V3z" />
            </svg>
          </motion.a>

          <motion.a
            href="https://github.com/ditsyandrea22"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="text-muted-foreground hover:text-accent transition-colors"
            aria-label="GitHub"
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </motion.a>
        </div>
      </div>
    </motion.header>
  );
}
