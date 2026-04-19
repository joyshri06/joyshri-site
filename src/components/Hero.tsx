import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ChevronDown } from "lucide-react";
import CountUp from "./CountUp";
import { useEffect, useState } from "react";

const roles = ["AI Developer", "ML Engineer", "Full Stack Builder", "Community Founder", "Problem Solver"];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
});

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const role = roles[roleIndex];
    if (typing) {
      if (displayed.length < role.length) {
        const t = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 60);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1500);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
        return () => clearTimeout(t);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIndex]);

  const stats = [
    { value: 3, label: "Internships", pos: "top-0 left-0" },
    { value: 4, suffix: "+", label: "Projects Built", pos: "top-0 right-0" },
    { value: 6, suffix: "+", label: "Hackathons", pos: "bottom-0 left-0" },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      <div className="container mx-auto px-6 grid lg:grid-cols-[55%_45%] gap-12 items-center py-20">
        {/* Left */}
        <div className="z-10">
          <motion.div {...fadeUp(0)} className="flex items-center gap-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-primary pulse-gold" />
            <span className="font-mono text-xs tracking-[4px] uppercase text-primary">Available for Internship · 2025–26</span>
          </motion.div>

          <motion.h1 {...fadeUp(0.1)} className="font-heading text-5xl md:text-7xl lg:text-[96px] leading-[1.05] font-bold mb-4">
            <span className="text-foreground">I Build Things</span>
            <br />
            <span className="text-primary">That Matter.</span>
          </motion.h1>

          <motion.div {...fadeUp(0.2)} className="font-body text-lg text-muted-foreground mb-4 h-8">
            {displayed}<span className="inline-block w-[2px] h-5 bg-primary ml-1 animate-pulse" />
          </motion.div>

          <motion.p {...fadeUp(0.3)} className="font-body text-sm text-muted-foreground max-w-[480px] leading-relaxed mb-8">
            B.Tech AI & Data Science · SRM Madurai · 2nd Year · I turn ideas into production-grade applications — from ML health prediction systems to Flutter mobile apps. 3 internships. 6+ hackathons. 1 community built from scratch.
          </motion.p>

          <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-4 mb-8">
            <a href="#projects" className="bg-primary text-primary-foreground font-body text-sm tracking-[2px] uppercase px-8 py-3 hover:opacity-90 transition-opacity">View My Work</a>
            {/* 📄 Resume file must be placed at /public/Joyshri_S_Resume.pdf */}
            <a href="/Joyshri_S_Resume.pdf" download className="border border-primary text-primary font-body text-sm tracking-[2px] uppercase px-8 py-3 hover:bg-primary hover:text-primary-foreground transition-colors">Download Resume</a>
          </motion.div>

          <motion.div {...fadeUp(0.5)} className="flex items-center gap-5">
            <a href="https://github.com/joyshri06" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><Github size={20} /></a>
            <a href="https://linkedin.com/in/joyshri06" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin size={20} /></a>
            <a href="mailto:joyshri.06@gmail.com" className="text-muted-foreground hover:text-primary transition-colors"><Mail size={20} /></a>
          </motion.div>
        </div>

        {/* Right */}
        <motion.div {...fadeUp(0.3)} className="relative flex justify-center items-center z-10">
          {/* Ghost text */}
          <span className="absolute font-heading text-[200px] font-bold text-foreground opacity-[0.04] select-none pointer-events-none">JOY</span>

          {/* Photo circle */}
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            {/* Spinning dashed outer ring */}
            <div className="absolute inset-[-16px] rounded-full animate-spin-slow" style={{ border: "2px dashed hsl(43,50%,54%,0.5)" }} />
            {/* Inner gold ring */}
            <div className="absolute inset-0 rounded-full border-2 border-primary" />
            {/* Photo — place photo.jpg inside /public folder */}
            <div className="absolute inset-1 rounded-full overflow-hidden bg-secondary flex items-center justify-center">
              <img
                src="/photo.jpg"
                alt="Joyshri S"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          </div>

          {/* Open to Work badge */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground font-mono text-xs px-4 py-1 rounded-full pulse-gold z-10">
            Open to Work
          </div>

          {/* Floating stat cards */}
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
              className={`absolute ${s.pos} glass-card px-4 py-3 text-center min-w-[100px] ${i >= 2 ? 'mb-8' : 'mt-4'}`}
            >
              <div className="font-heading text-2xl md:text-3xl text-primary font-bold">
                <CountUp end={s.value} suffix={s.suffix} />
              </div>
              <div className="font-mono text-[10px] text-muted-foreground tracking-wider">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <ChevronDown className="text-primary animate-bounce-slow" size={28} />
      </a>
    </section>
  );
};

export default Hero;