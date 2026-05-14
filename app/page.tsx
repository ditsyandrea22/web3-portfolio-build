import { Header } from '@/components/header';
import { ProjectsShowcase } from '@/components/projects-showcase';
import { AboutDetailed } from '@/components/about-detailed';
import { SkillsSection } from '@/components/skills-section';
import { ResumeSection } from '@/components/resume-section';
import { ContactSection } from '@/components/contact-section';

export const metadata = {
  title: 'Ditsy | Web3 Research Pioneer',
  description:
    'Exploring blockchain, zero-knowledge proofs, and decentralized finance. Web3 researcher and developer.',
};

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance">
            Web3 Research Pioneer
          </h1>
          <p className="text-xl text-muted-foreground text-balance">
            Exploring blockchain technology, cryptographic innovations, and decentralized finance. 
            Building the future of Web3 through research and development.
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <a
              href="#research"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors font-medium"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="research">
        <ProjectsShowcase />
      </section>

      {/* About Section */}
      <AboutDetailed />

      {/* Skills Section */}
      <section id="skills" className="bg-muted/30 py-4">
        <SkillsSection />
      </section>

      {/* Resume Section */}
      <ResumeSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <footer className="border-t border-border py-16 px-4 mt-20 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* About Footer */}
            <div className="space-y-4">
              <h4 className="font-bold text-foreground">About</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Web3 researcher dedicated to advancing blockchain technology and cryptographic innovations.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="font-bold text-foreground">Quick Links</h4>
              <div className="space-y-2">
                <a
                  href="#research"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors block"
                >
                  Research Projects
                </a>
                <a
                  href="#about"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors block"
                >
                  About Me
                </a>
                <a
                  href="#skills"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors block"
                >
                  Skills & Expertise
                </a>
                <a
                  href="#resume"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors block"
                >
                  Experience & Resume
                </a>
              </div>
            </div>

            {/* Connect */}
            <div className="space-y-4">
              <h4 className="font-bold text-foreground">Connect</h4>
              <div className="space-y-2">
                <a
                  href="https://x.com/Crypto_ditsy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors block"
                >
                  X / Twitter
                </a>
                <a
                  href="https://github.com/ditsyandrea22"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors block"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center">
            <p className="text-muted-foreground text-sm">
              © 2024 Ditsy. Web3 Research & Development. Building the future of decentralized technology.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
