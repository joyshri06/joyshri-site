import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const fadeInView = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: 0.6 } };

const techChip = (t: string) => (
  <span key={t} className="font-mono text-xs px-3 py-1 border border-primary/40 text-primary">{t}</span>
);

const projects = [
  {
    icon: "🩺",
    tag: "ML · Streamlit · Production",
    period: "Jul 2025 – Present",
    title: "Smart Health Prediction System",
    desc: "Predicts 55+ diseases from symptom input using Random Forest. Returns home remedies, precautions, and Indian medicine suggestions. Deployed on Streamlit Cloud.",
    owned: ["Built end-to-end ML pipeline", "Integrated 55+ disease dataset", "Deployed via Streamlit"],
    tech: ["Python", "Scikit-learn", "Streamlit", "Pandas", "Random Forest"],
    github: "https://github.com/joyshri06",
  },
  {
    icon: "📡",
    tag: "Institutional · Certificate of Appreciation 🏆",
    period: "Aug 2025 – Nov 2025 · 4 Months",
    title: "SRM Relay Campus App",
    desc: "Role-based communication platform for SRM college. Principal → VP → HoD → Staff secure message chain. Recognized with Certificate of Appreciation from college Principal.",
    owned: ["Architected role-based access system", "Firebase Firestore integration", "Full development lifecycle"],
    tech: ["Python", "Django", "Firebase", "Streamlit", "Role Auth"],
    github: "https://github.com/joyshri06",
    badge: "🏆 Awarded by College Principal",
  },
  {
    icon: "📓",
    tag: "Django · Full Stack",
    period: "2025",
    title: "Personal Journal Web App",
    desc: "Secure personal journaling app with user authentication, CRUD operations, date-based organization, and clean Django backend.",
    owned: ["Designed full backend architecture", "Implemented auth system", "Built clean data models"],
    tech: ["Python", "Django", "SQLite", "HTML/CSS"],
    github: "https://github.com/joyshri06",
  },
];

const Projects = () => (
  <section id="projects" className="relative z-10 py-24">
    <div className="gold-divider mb-24" />
    <div className="container mx-auto px-6">
      <motion.span {...fadeInView} className="font-mono text-sm text-primary tracking-[4px] uppercase">Projects</motion.span>
      <motion.h2 {...fadeInView} className="font-heading text-5xl md:text-6xl font-bold mt-3 mb-4 text-white">
        Systems Built with<br /><span className="text-primary">Ownership.</span>
      </motion.h2>
      <motion.p {...fadeInView} className="font-body text-base text-gray-200 max-w-xl mb-16">
        I focus on solving real problems under real constraints. Each project reflects end-to-end ownership — architecture, development, testing, and deployment.
      </motion.p>

      {/* Featured project */}
      <motion.div {...fadeInView} className="glass-card border-t-2 border-t-primary p-8 md:p-12 mb-12 relative gold-glow-hover" style={{ background: "rgba(255,255,255,0.05)" }}>
        <span className="absolute top-4 right-4 font-mono text-xs bg-primary text-primary-foreground px-3 py-1">FEATURED · Dec 2025 – Present</span>
        <div className="grid lg:grid-cols-[1fr_300px] gap-8 items-start">
          <div>
            <p className="font-mono text-sm text-gray-300 mb-2">Gevinst Technologies · Production App</p>
            <h3 className="font-heading text-3xl md:text-4xl text-white mb-4">Digital Library — AI Text-to-Speech Mobile App</h3>
            <p className="font-body text-base text-gray-200 leading-relaxed mb-6">
              A Flutter + FastAPI mobile application that converts uploaded PDF, DOCX, and TXT documents into natural-sounding audio. Built for accessibility — anyone can listen to documents instead of reading. Features asynchronous processing for large files, cloud deployment, and an in-app audio player.
            </p>
            <p className="font-mono text-xs text-primary tracking-[3px] uppercase mb-3">What I Owned</p>
            <ul className="space-y-2 mb-6">
              {["Designed Flutter frontend with clean UX and audio playback controls", "Built FastAPI backend integrating AI-based Text-to-Speech APIs", "Implemented async document processing pipeline", "Managed end-to-end deployment on cloud infrastructure"].map((a) => (
                <li key={a} className="font-body text-sm text-gray-200">→ {a}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mb-4">{["Flutter", "Dart", "FastAPI", "Python", "TTS API", "Cloud", "REST APIs"].map(techChip)}</div>
            <a href="https://github.com/joyshri06/Digital-Library-app" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-sm text-primary hover:underline">
              GitHub <ArrowUpRight size={14} />
            </a>
          </div>
          {/* Phone wireframe */}
          <div className="hidden lg:flex justify-center">
            <div className="w-48 h-80 rounded-2xl border-2 border-primary/40 p-3 flex flex-col gap-2">
              <div className="w-12 h-1 bg-primary/30 rounded mx-auto" />
              <div className="flex-1 rounded bg-secondary/50 flex flex-col items-center justify-center gap-3 p-4">
                <div className="w-full h-3 bg-primary/20 rounded" />
                <div className="w-3/4 h-3 bg-primary/10 rounded" />
                <div className="w-16 h-16 rounded-full border border-primary/30 flex items-center justify-center mt-2">
                  <span className="text-primary/50 text-xl">▶</span>
                </div>
                <div className="w-full h-2 bg-primary/15 rounded mt-2" />
                <div className="w-full h-2 bg-primary/10 rounded" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Project grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.div key={p.title} {...fadeInView} transition={{ ...fadeInView.transition, delay: i * 0.1 }}
            className="glass-card p-6 gold-glow-hover group relative">
            <div className="text-3xl mb-3">{p.icon}</div>
            <span className="font-mono text-xs text-primary">{p.tag}</span>
            <p className="font-mono text-xs text-gray-400 mt-1">{p.period}</p>
            <h3 className="font-heading text-xl text-white mt-3 mb-2">{p.title}</h3>
            <p className="font-body text-sm text-gray-200 leading-relaxed mb-4">{p.desc}</p>
            <p className="font-mono text-xs text-primary tracking-[3px] uppercase mb-2">What I Owned</p>
            <ul className="space-y-1 mb-4">
              {p.owned.map((o) => <li key={o} className="font-body text-sm text-gray-200">→ {o}</li>)}
            </ul>
            <div className="flex flex-wrap gap-1 mb-4">{p.tech.map(techChip)}</div>
            {p.badge && <p className="font-mono text-sm text-primary mb-3">{p.badge}</p>}
            <a href={p.github} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-sm text-primary hover:underline">
              GitHub <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;