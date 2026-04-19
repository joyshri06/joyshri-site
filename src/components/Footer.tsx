import { Github, Linkedin, Mail } from "lucide-react";

const navLinks = ["Home", "About", "Projects", "Work", "Skills", "Resume", "Contact"];

const Footer = () => (
  <footer className="relative z-10 border-t border-primary/20 py-12">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-3 gap-8 items-center mb-8">
        <div>
          <h4 className="font-heading text-xl text-primary">Joyshri S</h4>
          <p className="font-body text-xs text-muted-foreground">AI & Data Science Engineer</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          {navLinks.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="font-body text-xs text-muted-foreground hover:text-primary transition-colors">{l}</a>
          ))}
        </div>
        <div className="flex justify-end gap-4">
          <a href="https://github.com/joyshri06" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><Github size={18} /></a>
          <a href="https://linkedin.com/in/joyshri06" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin size={18} /></a>
          <a href="mailto:joyshri.06@gmail.com" className="text-muted-foreground hover:text-primary transition-colors"><Mail size={18} /></a>
        </div>
      </div>
      <div className="gold-divider mb-6" />
      <p className="font-mono text-[10px] text-muted-foreground text-center">© 2026 Joyshri S · Designed with intention · #SilentFinishers</p>
    </div>
  </footer>
);

export default Footer;
