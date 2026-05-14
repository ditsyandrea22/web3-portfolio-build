'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export function GiftBox() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const boxVariants = {
    closed: {
      rotateX: 0,
      rotateY: 0,
    },
    open: {
      rotateX: 15,
      rotateY: 25,
    },
  };

  const lidVariants = {
    closed: {
      y: 0,
      rotateZ: 0,
    },
    open: {
      y: -40,
      rotateZ: 20,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const ribbonVariants = {
    closed: {
      scaleY: 1,
      opacity: 1,
    },
    open: {
      scaleY: 0.8,
      opacity: 0.5,
      transition: {
        duration: 0.6,
      },
    },
  };

  const confettiVariants = {
    hidden: {
      opacity: 0,
      y: 0,
      x: 0,
    },
    visible: (i: number) => ({
      opacity: [1, 0],
      y: [0, -100],
      x: [0, (Math.random() - 0.5) * 200],
      transition: {
        duration: 1.5,
        delay: i * 0.05,
        ease: 'easeOut',
      },
    }),
  };

  if (!isMounted) {
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-8">
      <motion.div
        className="perspective w-32 h-32"
        style={{ perspective: '1200px' }}
        variants={boxVariants}
        animate={isOpen ? 'open' : 'closed'}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      >
        {/* Box Base */}
        <motion.div
          className="relative w-32 h-28 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Main Box */}
          <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-red-700 rounded-lg shadow-2xl border-2 border-red-400">
            {/* Ribbon Vertical */}
            <motion.div
              className="absolute top-0 bottom-0 left-1/2 w-8 bg-gradient-to-r from-yellow-300 to-yellow-200 transform -translate-x-1/2"
              variants={ribbonVariants}
              animate={isOpen ? 'open' : 'closed'}
            />

            {/* Ribbon Horizontal */}
            <motion.div
              className="absolute left-0 right-0 top-1/3 h-6 bg-gradient-to-b from-yellow-300 to-yellow-200"
              variants={ribbonVariants}
              animate={isOpen ? 'open' : 'closed'}
            />
          </div>

          {/* Lid */}
          <motion.div
            className="absolute -top-4 left-0 right-0 h-8 bg-gradient-to-br from-red-400 to-red-600 rounded-t-lg shadow-lg border-2 border-red-300 mx-1"
            variants={lidVariants}
            animate={isOpen ? 'open' : 'closed'}
            style={{ transformStyle: 'preserve-3d' }}
          />

          {/* Bow */}
          <motion.div
            className="absolute -top-6 left-1/2 transform -translate-x-1/2"
            animate={isOpen ? { y: -20, rotate: 45 } : { y: 0, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
          >
            <div className="flex gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-yellow-200 to-yellow-300 rounded-full shadow-lg" />
              <div className="w-8 h-8 bg-gradient-to-br from-yellow-200 to-yellow-300 rounded-full shadow-lg" />
            </div>
          </motion.div>

          {/* Confetti Particles */}
          {isOpen &&
            Array.from({ length: 20 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute left-1/2 top-1/2 w-2 h-2 rounded-full"
                style={{
                  background: ['#FFD700', '#FF69B4', '#87CEEB', '#98FB98'][
                    i % 4
                  ],
                }}
                variants={confettiVariants}
                initial="hidden"
                animate="visible"
                custom={i}
              />
            ))}
        </motion.div>
      </motion.div>

      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Click the gift to explore
        </h2>
        <p className="text-muted-foreground">
          {isOpen ? 'Your research awaits!' : 'Discover my web3 research'}
        </p>
      </div>
    </div>
  );
}
