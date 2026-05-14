'use client';

import { motion } from 'framer-motion';

export function AboutDetailed() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <section
      id="about"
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
            About Me
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Web3 researcher passionate about advancing blockchain technology and cryptographic innovations
          </p>
        </motion.div>

        {/* Main Bio */}
        <motion.div variants={itemVariants} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Bio Text */}
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed text-lg">
                I&apos;m Ditsy, a dedicated web3 researcher and developer with a deep passion for
                exploring the frontiers of blockchain technology. My expertise lies in zero-knowledge
                proofs, Layer 2 scaling solutions, and decentralized finance protocols.
              </p>

              <p className="text-muted-foreground leading-relaxed text-lg">
                With a focus on practical implementation and innovation, I contribute to projects
                that push the boundaries of what&apos;s possible in the decentralized web. I believe
                in creating accessible solutions that bridge the gap between complex cryptographic
                concepts and real-world applications.
              </p>

              <p className="text-muted-foreground leading-relaxed text-lg">
                Through my work on projects like Aligned Layer and various DeFi protocols, I&apos;ve
                built a strong foundation in blockchain architecture, smart contract development,
                and cryptographic verification systems. My research focuses on optimizing proof
                verification, enhancing cross-chain interoperability, and improving blockchain scalability.
              </p>
            </div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 gap-4"
              variants={containerVariants}
            >
              {[
                { label: 'Projects Built', value: '10+' },
                { label: 'Research Focus', value: 'ZK & L2s' },
                { label: 'Experience', value: 'Web3 Dev' },
                { label: 'Community', value: 'Active' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="bg-card border border-border rounded-xl p-4 text-center hover:border-accent/50 transition-colors"
                >
                  <div className="text-2xl font-bold text-accent mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Research Focus */}
        <motion.div variants={itemVariants} className="space-y-6">
          <h3 className="text-2xl font-bold text-foreground">Research Focus</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: 'Zero-Knowledge Proofs',
                desc: 'Developing and optimizing ZK proof systems for scalability and privacy.',
              },
              {
                title: 'Layer 2 Solutions',
                desc: 'Building and analyzing scaling solutions that enhance blockchain throughput.',
              },
              {
                title: 'Smart Contract Security',
                desc: 'Researching vulnerabilities and designing secure contract architectures.',
              },
              {
                title: 'DeFi Protocols',
                desc: 'Exploring decentralized finance mechanisms and protocol optimization.',
              },
              {
                title: 'Cross-Chain Bridges',
                desc: 'Developing interoperable solutions connecting different blockchain ecosystems.',
              },
              {
                title: 'Cryptography',
                desc: 'Advanced cryptographic primitives and their practical blockchain applications.',
              },
            ].map((focus, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4, borderColor: 'hsl(var(--accent))' }}
                className="bg-card border border-border rounded-xl p-4 space-y-2 transition-colors"
              >
                <h4 className="font-semibold text-foreground">{focus.title}</h4>
                <p className="text-sm text-muted-foreground">{focus.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Journey */}
        <motion.div variants={itemVariants} className="space-y-6">
          <h3 className="text-2xl font-bold text-foreground">My Journey</h3>
          <div className="space-y-4">
            {[
              {
                period: 'Present',
                title: 'Independent Web3 Researcher',
                desc: 'Contributing to open-source blockchain projects and conducting advanced cryptographic research.',
              },
              {
                period: 'Recent',
                title: 'Aligned Layer Development',
                desc: 'Building verification infrastructure for zero-knowledge proofs using Eigen Layer technology.',
              },
              {
                period: 'Earlier',
                title: 'DeFi Exploration & Smart Contracts',
                desc: 'Developed AI-powered trading dashboards and explored decentralized finance protocols.',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 4 }}
                className="flex gap-4 p-4 bg-card border border-border rounded-xl transition-all"
              >
                <div className="flex-shrink-0 w-24 text-sm font-semibold text-accent">
                  {item.period}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground mb-1">
                    {item.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Philosophy */}
        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-border rounded-2xl p-8 space-y-4"
        >
          <h3 className="text-2xl font-bold text-foreground">Philosophy</h3>
          <p className="text-muted-foreground leading-relaxed">
            I believe that the future of the web lies in decentralization, privacy, and cryptographic
            verification. My mission is to contribute meaningfully to the web3 ecosystem by building
            robust, scalable solutions that empower users and developers. I&apos;m committed to making
            advanced blockchain concepts accessible through clear documentation, open-source contributions,
            and community engagement.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
