'use client';

import { motion } from 'framer-motion';

export function ResumeSection() {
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

  return (
    <section id="resume" className="py-20 px-4 max-w-6xl mx-auto">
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
            Professional Experience
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            My journey in web3 research and development
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <motion.div variants={containerVariants} className="space-y-6">
          {[
            {
              title: 'Independent Web3 Researcher',
              company: 'Self-Employed',
              period: '2024 - Present',
              responsibilities: [
                'Conducting advanced research on zero-knowledge proofs and Layer 2 scaling',
                'Contributing to open-source blockchain infrastructure projects',
                'Analyzing and optimizing DeFi protocols for security and efficiency',
                'Publishing technical documentation and research findings',
              ],
            },
            {
              title: 'Blockchain Developer',
              company: 'Aligned Layer Project',
              period: '2023 - 2024',
              responsibilities: [
                'Developed verification layer for zero-knowledge proofs using Eigen Layer',
                'Implemented Rust-based proof verification systems',
                'Optimized cryptographic operations for blockchain scalability',
                'Collaborated with core protocol development team',
              ],
            },
            {
              title: 'Full-Stack Web3 Developer',
              company: 'DeFi & Smart Contract Projects',
              period: '2022 - 2023',
              responsibilities: [
                'Built AI-powered hedge fund analytics dashboard',
                'Developed smart contracts for DeFi protocols',
                'Integrated Celo Name Services with Farcaster',
                'Created automation tools for web3 interactions',
              ],
            },
          ].map((exp, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="group"
            >
              <div className="relative p-6 bg-card border border-border rounded-2xl hover:border-accent/50 transition-all duration-300">
                {/* Timeline Indicator */}
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="absolute -left-4 top-8 w-8 h-8 rounded-full bg-accent border-4 border-background"
                />

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
                  {/* Period */}
                  <div className="md:col-span-1">
                    <span className="text-sm font-bold text-accent uppercase">
                      {exp.period}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="md:col-span-3 space-y-3">
                    <div>
                      <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                        {exp.title}
                      </h3>
                      <p className="text-muted-foreground">{exp.company}</p>
                    </div>

                    <ul className="space-y-2">
                      {exp.responsibilities.map((resp, j) => (
                        <li
                          key={j}
                          className="flex gap-3 text-sm text-muted-foreground"
                        >
                          <span className="text-accent flex-shrink-0 mt-1">▸</span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Education & Certification */}
        <motion.div variants={itemVariants} className="space-y-6">
          <h3 className="text-2xl font-bold text-foreground">
            Education & Certification
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: 'Self-Taught Blockchain Developer',
                institution: 'Online Courses & Projects',
                details: 'Completed advanced courses in Solidity, Rust, ZK proofs, and blockchain architecture',
              },
              {
                title: 'Web3 Protocol Research',
                institution: 'Independent Study',
                details: 'Deep research in cryptographic protocols, proof systems, and consensus mechanisms',
              },
              {
                title: 'Open-Source Contributions',
                institution: 'GitHub & Web3 Community',
                details: 'Active contributor to major blockchain projects and DeFi protocols',
              },
              {
                title: 'Technical Security Training',
                institution: 'Smart Contract & Cryptography Focus',
                details: 'Specialized knowledge in contract auditing and cryptographic vulnerabilities',
              },
            ].map((edu, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02, y: -2 }}
                className="p-4 bg-card border border-border rounded-xl hover:border-accent/50 transition-all"
              >
                <h4 className="font-bold text-foreground mb-1">{edu.title}</h4>
                <p className="text-sm text-accent mb-2">{edu.institution}</p>
                <p className="text-sm text-muted-foreground">{edu.details}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Download Resume CTA */}
        <motion.div variants={itemVariants} className="text-center pt-8">
          <p className="text-muted-foreground mb-6">
            Looking for a detailed resume? Connect with me on X or GitHub for more information.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="https://x.com/Crypto_ditsy"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity inline-block"
            >
              Contact via X
            </motion.a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
