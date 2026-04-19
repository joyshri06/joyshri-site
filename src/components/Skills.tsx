import { motion } from "framer-motion";

const fadeInView = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: 0.6 } };

const categories = [
  { label: "AI & Machine Learning", skills: ["Python", "Scikit-learn", "Random Forest", "NLP", "Feature Engineering", "Model Evaluation", "Data Preprocessing", "AI Automation"] },
  { label: "Data Science & Analytics", skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Power BI", "Data Cleaning", "Data Visualization", "Statistical Analysis"] },
  { label: "Web & App Development", skills: ["Django", "Streamlit", "FastAPI", "Flutter", "Dart", "REST APIs", "HTML/CSS", "Responsive Design"] },
  { label: "Cloud & Tools", skills: ["Microsoft Azure", "GitHub", "VS Code", "Jupyter Notebook", "Google Cloud (Fundamentals)", "Excel", "Firebase"] },
];

const certs = [
  "🏅 IBM AI Fundamentals",
  "🏅 Microsoft Elevate (Azure + Power BI + Copilot)",
  "🏅 Shaastra Visa AI Hackathon",
  "🏅 Red Hat Sustainable AI",
];

const stats = ["3 Internships", "4+ Projects", "6+ Hackathons", "8.0 CGPA"];

const Skills = () => (
  <section id="skills" className="relative z-10 py-24">
    <div className="gold-divider mb-24" />
    <div className="container mx-auto px-6">
      <motion.span {...fadeInView} className="font-mono text-sm text-primary tracking-[4px] uppercase">Technical Skills</motion.span>
      <motion.h2 {...fadeInView} className="font-heading text-5xl md:text-6xl font-bold mt-3 mb-16 text-white">My Arsenal</motion.h2>

      <div className="space-y-10">
        {categories.map((cat, ci) => (
          <motion.div key={cat.label} {...fadeInView} transition={{ ...fadeInView.transition, delay: ci * 0.1 }}>
            <h3 className="font-mono text-sm text-gray-300 tracking-[3px] uppercase mb-4">{cat.label}</h3>
            <div className="flex flex-wrap gap-3">
              {cat.skills.map((s) => (
                <span key={s}
                  className="font-body text-sm px-4 py-2 border border-primary/50 text-white hover:bg-primary hover:text-primary-foreground transition-colors cursor-default">
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Certifications */}
      <motion.div {...fadeInView} className="mt-14">
        <h3 className="font-mono text-sm text-gray-300 tracking-[3px] uppercase mb-4">Certifications</h3>
        <div className="flex flex-wrap gap-3">
          {certs.map((c) => (
            <span key={c} className="font-body text-sm px-4 py-2 bg-primary text-primary-foreground">{c}</span>
          ))}
        </div>
      </motion.div>

      {/* Stats row */}
      <motion.div {...fadeInView} className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14">
        {stats.map((s) => (
          <div key={s} className="glass-card p-6 text-center">
            <p className="font-heading text-2xl text-white font-bold">{s.split(" ")[0]}</p>
            <p className="font-body text-sm text-gray-300 mt-1">{s.split(" ").slice(1).join(" ")}</p>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Skills;