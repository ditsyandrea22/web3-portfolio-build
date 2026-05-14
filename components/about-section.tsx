'use client';

import { motion } from 'framer-motion';

export function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section
      id="about"
      className="py-20 px-4 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Column - Text */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-6"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-foreground"
          >
            Web3 Research Pioneer
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg text-muted-foreground leading-relaxed"
          >
            I&apos;m Ditsy, a passionate web3 researcher exploring the frontiers of blockchain
            technology, zero-knowledge proofs, and decentralized finance. My work focuses on
            developing innovative solutions that accelerate the adoption and practical
            implementation of advanced cryptographic protocols.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-lg text-muted-foreground leading-relaxed"
          >
            Through projects like Aligned Layer and various DeFi explorations, I contribute
            to building the infrastructure of the decentralized web. I believe in making
            complex blockchain concepts accessible and implementable for the broader
            development community.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="pt-4 space-y-3"
          >
            <h3 className="text-xl font-semibold text-foreground">Interests</h3>
            <div className="flex flex-wrap gap-2">
              {[
                'Zero-Knowledge Proofs',
                'Layer 2 Solutions',
                'Smart Contracts',
                'Cryptography',
                'DeFi Protocols',
                'Blockchain Security',
              ].map((interest, i) => (
                <motion.span
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 bg-primary/10 text-primary text-sm rounded-full border border-primary/30 hover:border-primary/60 transition-colors cursor-default"
                >
                  {interest}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column - Visual Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 border border-border"
        >
          {/* Animated Background */}
          <motion.div
            animate={{
              background: [
                'linear-gradient(45deg, hsl(var(--primary)) 0%, hsl(var(--secondary)) 100%)',
                'linear-gradient(45deg, hsl(var(--secondary)) 0%, hsl(var(--accent)) 100%)',
                'linear-gradient(45deg, hsl(var(--primary)) 0%, hsl(var(--secondary)) 100%)',
              ],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute inset-0 opacity-30"
          />

          {/* Floating Elements */}
          <motion.div
            animate={{
              y: [0, -20, 0],
              x: [0, 10, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-12 left-12 w-24 h-24 rounded-lg bg-accent/30 border border-accent/50"
          />

          <motion.div
            animate={{
              y: [0, 20, 0],
              x: [0, -10, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute bottom-12 right-12 w-32 h-32 rounded-full bg-primary/20 border border-primary/40"
          />

          {/* Center Text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="text-6xl mb-4"
              >
                🔬
              </motion.div>
              <p className="text-foreground/80 font-semibold">
                Building the Future of Web3
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
