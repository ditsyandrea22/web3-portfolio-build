'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const projects = [
  {
    title: 'Aligned Layer',
    description:
      'A verification layer for zero-knowledge proofs using Eigen Layer. Accelerating adoption of ZK and validity proofs on Ethereum.',
    tech: ['Rust', 'ZK Proofs', 'Ethereum'],
    url: 'https://github.com/ditsyandrea22/aligned_layer',
    color: 'from-purple-500/20 to-blue-500/20',
  },
  {
    title: 'AI Hedge Fund Dashboard',
    description:
      'Advanced analytics and portfolio management dashboard powered by AI for intelligent trading insights.',
    tech: ['TypeScript', 'React', 'AI/ML'],
    url: 'https://github.com/ditsyandrea22/AI-Hedge-Fund-Dashboard',
    color: 'from-cyan-500/20 to-blue-500/20',
  },
  {
    title: 'Celo Name Services on Farcaster',
    description:
      'Integration of Celo name services with Farcaster, bridging different blockchain ecosystems.',
    tech: ['TypeScript', 'Blockchain', 'Web3'],
    url: 'https://github.com/ditsyandrea22/.farcaster.celo',
    color: 'from-green-500/20 to-cyan-500/20',
  },
  {
    title: 'AutoSend',
    description: 'Automation toolkit for seamless web3 interactions and transaction management.',
    tech: ['JavaScript', 'Web3', 'Automation'],
    url: 'https://github.com/ditsyandrea22/autosend',
    color: 'from-orange-500/20 to-red-500/20',
  },
];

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
    transition: {
      duration: 0.6,
    },
  },
};

export function ProjectsShowcase() {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Web3 Research & Projects
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Exploring the frontier of blockchain, zero-knowledge proofs, and decentralized finance
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {projects.map((project, index) => (
          <motion.a
            key={index}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            variants={itemVariants}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="group relative"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${project.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
            />

            <div className="relative bg-card border border-border rounded-2xl p-6 h-full hover:border-accent/50 transition-colors">
              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {project.description}
              </p>

              {/* Link Arrow */}
              <div className="flex items-center text-accent text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                Explore Project
                <span className="ml-2 group-hover:translate-x-2 transition-transform">
                  →
                </span>
              </div>
            </div>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
}
