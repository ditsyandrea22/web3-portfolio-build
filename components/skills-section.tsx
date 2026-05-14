'use client';

import { motion } from 'framer-motion';

export function SkillsSection() {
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

  const skillCategories = [
    {
      name: 'Blockchain & Web3',
      skills: [
        'Solidity',
        'Rust',
        'Smart Contracts',
        'Zero-Knowledge Proofs',
        'EVM Architecture',
        'Ethereum',
        'Layer 2 Solutions',
        'DeFi Protocols',
      ],
      icon: '⛓️',
    },
    {
      name: 'Cryptography',
      skills: [
        'ZK-SNARKs/STARKs',
        'Elliptic Curves',
        'Hash Functions',
        'Signature Schemes',
        'Merkle Trees',
        'Cryptographic Proofs',
        'Protocol Design',
        'Security Analysis',
      ],
      icon: '🔐',
    },
    {
      name: 'Frontend Development',
      skills: [
        'TypeScript/JavaScript',
        'React',
        'Next.js',
        'Tailwind CSS',
        'Web3.js',
        'Ethers.js',
        'UI/UX Design',
        'Framer Motion',
      ],
      icon: '⚛️',
    },
    {
      name: 'Backend & Infrastructure',
      skills: [
        'Node.js',
        'Python',
        'REST APIs',
        'Database Design',
        'System Architecture',
        'DevOps Basics',
        'Docker',
        'Web3 Indexing',
      ],
      icon: '🖥️',
    },
    {
      name: 'Tools & Platforms',
      skills: [
        'Hardhat',
        'Foundry',
        'Git & GitHub',
        'Vercel',
        'Testing Frameworks',
        'Circom',
        'Truffle',
        'OpenZeppelin',
      ],
      icon: '🛠️',
    },
    {
      name: 'Research & Analysis',
      skills: [
        'Blockchain Analysis',
        'Protocol Research',
        'Technical Writing',
        'Performance Testing',
        'Security Auditing',
        'Proof Verification',
        'Code Review',
        'Documentation',
      ],
      icon: '🔬',
    },
  ];

  return (
    <section
      id="skills"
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
            Skills & Expertise
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            A comprehensive toolkit built through hands-on web3 development and research
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="group relative"
            >
              {/* Animated Background Glow */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              />

              {/* Card */}
              <div className="relative bg-card border border-border rounded-2xl p-6 h-full hover:border-accent/50 transition-all duration-300">
                {/* Icon */}
                <div className="text-4xl mb-4">{category.icon}</div>

                {/* Category Title */}
                <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-accent transition-colors">
                  {category.name}
                </h3>

                {/* Skills List */}
                <div className="space-y-2">
                  {category.skills.map((skill, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-2 text-muted-foreground text-sm hover:text-accent transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Proficiency Levels */}
        <motion.div variants={itemVariants} className="space-y-8">
          <h3 className="text-2xl font-bold text-foreground">Proficiency Levels</h3>

          <div className="space-y-6">
            {[
              {
                category: 'Smart Contract Development',
                level: 'Expert',
                percentage: 90,
              },
              {
                category: 'Zero-Knowledge Proofs',
                level: 'Advanced',
                percentage: 85,
              },
              {
                category: 'Blockchain Architecture',
                level: 'Advanced',
                percentage: 85,
              },
              {
                category: 'Full-Stack Web3',
                level: 'Advanced',
                percentage: 80,
              },
              {
                category: 'Cryptography & Security',
                level: 'Advanced',
                percentage: 80,
              },
              {
                category: 'Frontend Development',
                level: 'Proficient',
                percentage: 75,
              },
            ].map((skill, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="space-y-2"
              >
                <div className="flex justify-between items-center">
                  <span className="text-foreground font-medium">
                    {skill.category}
                  </span>
                  <span className="text-accent text-sm font-semibold">
                    {skill.level}
                  </span>
                </div>
                <div className="w-full bg-border rounded-full h-2 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary to-accent"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    viewport={{ once: true }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications & Achievements */}
        <motion.div variants={itemVariants} className="space-y-6">
          <h3 className="text-2xl font-bold text-foreground">
            Achievements & Recognition
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'Active open-source contributor to web3 protocols',
              'ZK proof verification system developer',
              'Layer 2 scaling solutions researcher',
              'DeFi protocol analyzer & optimizer',
              'Smart contract security researcher',
              'Web3 community educator & technical writer',
            ].map((achievement, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="flex items-start gap-3 p-4 bg-card border border-border rounded-xl hover:border-accent/50 transition-colors"
              >
                <div className="text-accent text-xl flex-shrink-0 mt-1">✓</div>
                <p className="text-foreground text-sm">{achievement}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
