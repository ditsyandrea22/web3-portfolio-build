'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const commands = [
  '$ whoami',
  'ditsy',
  '',
  '$ cat about.md',
  'Web3 researcher exploring blockchain, cryptography, and DeFi',
  'Building at the intersection of research and code',
  '',
  '$ ls projects/',
  'aligned-layer/',
  'ai-hedge-fund-dashboard/',
  'celo-name-services/',
  'autosend/',
  '',
  '$ focus --on blockchain',
  'Initializing deep research mode...',
];

export function TerminalHero() {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    let lineIndex = 0;
    const interval = setInterval(() => {
      if (lineIndex < commands.length) {
        setDisplayedLines((prev) => [...prev, commands[lineIndex]]);
        lineIndex++;
      } else {
        clearInterval(interval);
      }
    }, 150);

    return () => clearInterval(interval);
  }, [isMounted]);

  if (!isMounted) {
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-3xl"
      >
        {/* Terminal Window */}
        <div className="bg-black rounded-lg shadow-2xl border border-muted overflow-hidden">
          {/* Title Bar */}
          <div className="bg-card border-b border-muted px-4 py-3 flex items-center gap-3">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <span className="text-sm text-muted-foreground font-medium">
              ditsy@web3:~
            </span>
          </div>

          {/* Terminal Content */}
          <div className="bg-black p-6 font-mono text-sm overflow-y-auto max-h-96">
            {displayedLines.map((line, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className={`whitespace-pre-wrap break-words ${
                  line.startsWith('$')
                    ? 'text-accent font-bold'
                    : line.startsWith('ditsy') ||
                      line.startsWith('Initializing') ||
                      line.endsWith('/')
                    ? 'text-primary'
                    : 'text-foreground'
                }`}
              >
                {line}
              </motion.div>
            ))}

            {/* Blinking Cursor */}
            {displayedLines.length === commands.length && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="text-primary"
              >
                ▌
              </motion.span>
            )}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.6 }}
          className="mt-8 text-center"
        >
          <p className="text-muted-foreground mb-4">
            Scroll down to explore my research and projects
          </p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <svg
              className="w-6 h-6 mx-auto text-accent"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
