import { motion } from "framer-motion";

const fadeInView = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: 0.6 } };

const internships = [
  {
    current: true,
    period: "Dec 2025 – Present · Remote, India",
    company: "Microsoft Elevate — AICTE & Edunet Foundation",
    role: "AI Intern — Azure · Power BI · Machine Learning",
    achievements: [
      "Built executive Power BI dashboard analyzing Global Superstore KPIs",
      "Trained Random Forest model on 421,000+ records for Walmart Sales Prediction",
      "Contributed to Academic Compass — AI student risk prediction system",
      "Completed Azure + Copilot + AI/ML certification modules",
    ],
  },
  {
    period: "Dec 2025 – Jan 2026 · Chennai, Hybrid",
    company: "Gevinst Technologies",
    role: "AI Full Stack Development Intern",
    achievements: [
      "Delivered production Digital Library app (PDF/DOCX/TXT → Audio)",
      "Python backend + Flutter frontend + FastAPI + TTS APIs",
      "Followed professional dev workflow: requirements → dev → testing → deployment",
      "Gained real-world exposure to scalable AI application architecture",
    ],
  },
  {
    period: "Jul 2025 – Aug 2025 · Madurai, On-site",
    company: "Vinsup Infotech (P) Ltd",
    role: "Data Scientist Intern",
    achievements: [
      "Built Health Tracker Django app: symptom input → remedies + prescriptions",
      "Python, Pandas, ML algorithms, Streamlit UI",
      "Cleaned and preprocessed real health datasets",
      "Delivered multiple mini-projects during internship duration",
    ],
  },
];

const hackathons = [
  { name: "TNWISE 2026", org: "TANCAM · Life Science & Health Tech · TIDCO + Dassault Systèmes" },
  { name: "Visa 24hrs AI Hackathon", org: "Shaastra 2026 · IIT Madras · via Unstop" },
  { name: "BUGSLAYER'26", org: "National Level Hackathon · Dhanalakshmi Srinivasan College of Engineering" },
  { name: "Prof. ARV Innovators' Arena 2K26", org: "Inter-collegiate Innovation & Startup Pitch Hackathon" },
  { name: "Red Hat Sustainable AI Mini Hackathon 2026", org: "Dataset → Working AI Model in 2 hours · SRM Madurai" },
  { name: "🏆 Certificate of Appreciation", org: "SRM Relay App · Awarded by Principal, SRM Madurai College" },
];

const WorkExposure = () => (
  <section id="work" className="relative z-10 py-24">
    <div className="gold-divider mb-24" />
    <div className="container mx-auto px-6">
      <motion.span {...fadeInView} className="font-mono text-sm text-primary tracking-[4px] uppercase">Work & Exposure</motion.span>
      <motion.h2 {...fadeInView} className="font-heading text-5xl md:text-6xl font-bold mt-3 mb-16 text-white">Where I've Grown</motion.h2>

      {/* Timeline */}
      <div className="relative pl-8 border-l border-primary/40 space-y-12 mb-20">
        {internships.map((item, i) => (
          <motion.div key={i} {...fadeInView} transition={{ ...fadeInView.transition, delay: i * 0.15 }} className="relative">
            <div className="absolute -left-[41px] w-4 h-4 rounded-full border-2 border-primary bg-background" />
            {item.current && (
              <span className="font-mono text-xs bg-primary text-primary-foreground px-2 py-0.5 mb-2 inline-block">CURRENT</span>
            )}
            <p className="font-mono text-sm text-gray-300 mb-1">{item.period}</p>
            <h3 className="font-heading text-2xl text-white mb-1">{item.company}</h3>
            <p className="font-body text-base text-primary mb-3">{item.role}</p>
            <ul className="space-y-2">
              {item.achievements.map((a) => (
                <li key={a} className="font-body text-sm text-gray-200">→ {a}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Hackathons */}
      <motion.h3 {...fadeInView} className="font-heading text-3xl text-white mb-8">Hackathons & Recognition</motion.h3>
      <div className="grid md:grid-cols-2 gap-4 mb-16">
        {hackathons.map((h, i) => (
          <motion.div key={i} {...fadeInView} transition={{ ...fadeInView.transition, delay: i * 0.08 }}
            className="glass-card border-l-2 border-l-primary p-5">
            <h4 className="font-body text-base text-white font-semibold">{h.name}</h4>
            <p className="font-mono text-xs text-gray-300 mt-1">{h.org}</p>
          </motion.div>
        ))}
      </div>

      {/* Community Spotlight */}
      <motion.div {...fadeInView} className="border border-primary/40 p-8 md:p-12" style={{ background: "rgba(201,168,76,0.04)" }}>
        <span className="font-mono text-sm text-primary tracking-[3px] uppercase">Founder · Silent Finishers · Aug 2025 – Present</span>
        <p className="font-body text-base text-gray-200 mt-4 leading-relaxed max-w-2xl">
          Founded and lead a peer tech community of builders, learners, and doers focused on collaborative project building, hackathon participation, and skill-driven learning. 733+ LinkedIn followers. Active brand under #SilentFinishers documenting team journey and projects.
        </p>
        <div className="flex flex-wrap gap-6 mt-6">
          {["733+ Followers", "6+ Team Hackathons", "Multiple Projects Shipped", "Active on LinkedIn"].map((s) => (
            <span key={s} className="font-mono text-sm text-primary">{s}</span>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default WorkExposure;