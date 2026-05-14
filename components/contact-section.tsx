'use client';

import { motion } from 'framer-motion';

export function ContactSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const contactLinks = [
    {
      label: 'X (Twitter)',
      url: 'https://x.com/Crypto_ditsy',
      icon: '𝕏',
      desc: 'Latest web3 research updates',
    },
    {
      label: 'GitHub',
      url: 'https://github.com/ditsyandrea22',
      icon: '⚙️',
      desc: 'Open-source projects & code',
    },
    {
      label: 'Research',
      url: '#research',
      icon: '📊',
      desc: 'Featured blockchain projects',
    },
  ];

  return (
    <section
      id="contact"
      className="py-20 px-4 max-w-6xl mx-auto"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="space-y-12"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Get In Touch
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Interested in collaborating on web3 research or blockchain projects? Let&apos;s connect.
          </p>
        </motion.div>

        {/* Contact Links */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {contactLinks.map((link, idx) => (
            <motion.a
              key={idx}
              href={link.url}
              target={link.url.startsWith('http') ? '_blank' : undefined}
              rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="group"
            >
              <div className="relative bg-card border border-border rounded-2xl p-6 h-full hover:border-accent/50 transition-all duration-300">
                {/* Icon */}
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                  {link.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                  {link.label}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm mb-4">
                  {link.desc}
                </p>

                {/* Link Arrow */}
                <div className="flex items-center text-accent text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  Connect
                  <span className="ml-2 group-hover:translate-x-2 transition-transform">
                    →
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Quick Facts */}
        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-border rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-foreground mb-6">
            Quick Facts
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-muted-foreground uppercase mb-2">
                  Focus Areas
                </h4>
                <p className="text-foreground">
                  Zero-Knowledge Proofs, Layer 2 Solutions, Smart Contract Development, DeFi
                  Protocols
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-muted-foreground uppercase mb-2">
                  Primary Languages
                </h4>
                <p className="text-foreground">
                  Solidity, Rust, TypeScript, JavaScript, Python
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-muted-foreground uppercase mb-2">
                  Blockchain Networks
                </h4>
                <p className="text-foreground">
                  Ethereum, Layer 2s (Arbitrum, Optimism), Celo, and various testnets
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-muted-foreground uppercase mb-2">
                  Preferred Tools
                </h4>
                <p className="text-foreground">
                  Foundry, Hardhat, Circom, OpenZeppelin, Vercel, GitHub
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={itemVariants}
          className="text-center space-y-6 py-8"
        >
          <p className="text-muted-foreground text-lg">
            Ready to explore groundbreaking web3 research or build together?
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="https://x.com/Crypto_ditsy"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Message on X
            </motion.a>

            <motion.a
              href="https://github.com/ditsyandrea22"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              View on GitHub
            </motion.a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
