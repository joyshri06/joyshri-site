import { motion } from "framer-motion";
import { Download } from "lucide-react";

const fadeInView = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: 0.6 } };

const Resume = () => (
  <section id="resume" className="relative z-10 py-24">
    <div className="gold-divider mb-24" />
    <div className="container mx-auto px-6 text-center">
      <motion.span {...fadeInView} className="font-mono text-xs text-primary tracking-[4px] uppercase">Resume</motion.span>
      <motion.h2 {...fadeInView} className="font-heading text-4xl md:text-5xl font-bold mt-3 mb-3 text-foreground">Download My CV</motion.h2>
      <motion.p {...fadeInView} className="font-body text-sm text-muted-foreground mb-10">Last updated March 2026 · B.Tech AI & Data Science</motion.p>

      <motion.div {...fadeInView}>
        {/* 📄 REPLACE: Place your resume as /public/Joyshri_S_Resume.pdf */}
        <a
          href="/Joyshri_S_Resume.pdf"
          download
          className="inline-flex items-center gap-3 bg-primary text-primary-foreground font-body text-sm tracking-[2px] uppercase px-10 py-4 hover:opacity-90 transition-opacity mb-12"
        >
          <Download size={18} /> Download Resume PDF
        </a>
      </motion.div>

      {/* Resume preview skeleton */}
      <motion.div {...fadeInView} className="inline-block mx-auto" style={{ transform: "rotate(-1deg)" }}>
        <div className="glass-card p-8 w-full max-w-md text-left" style={{ boxShadow: "0 20px 60px rgba(201,168,76,0.15)" }}>
          <h3 className="font-heading text-2xl text-primary mb-1">Joyshri S</h3>
          <p className="font-mono text-[10px] text-muted-foreground mb-4">AI & Data Science Engineer · SRM Madurai</p>
          <div className="gold-divider mb-4" />
          <div className="space-y-3">
            <div className="h-2 bg-foreground/10 rounded w-full" />
            <div className="h-2 bg-foreground/5 rounded w-4/5" />
          </div>
          <p className="font-mono text-[10px] text-primary mt-6 mb-2 tracking-wider">EXPERIENCE</p>
          {["Microsoft Elevate — AI Intern", "Gevinst Technologies — Full Stack", "Vinsup Infotech — Data Scientist"].map((e) => (
            <div key={e} className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary/50" />
              <span className="font-body text-xs text-muted-foreground">{e}</span>
            </div>
          ))}
          <p className="font-mono text-[10px] text-primary mt-4 mb-2 tracking-wider">PROJECTS</p>
          {["Digital Library App", "Smart Health Prediction"].map((p) => (
            <div key={p} className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary/50" />
              <span className="font-body text-xs text-muted-foreground">{p}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default Resume;
