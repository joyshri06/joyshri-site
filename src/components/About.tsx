import { motion } from "framer-motion";

const fadeInView = { 
  initial: { opacity: 0, y: 30 }, 
  whileInView: { opacity: 1, y: 0 }, 
  viewport: { once: true, margin: "-100px" }, 
  transition: { duration: 0.6 } 
};

const About = () => (
  <section id="about" className="relative z-10 py-24">
    <div className="gold-divider mb-24" />
    <div className="container mx-auto px-6 grid lg:grid-cols-[380px_1fr] gap-16 items-start">
      
      {/* Left card */}
      <motion.div {...fadeInView} className="glass-card p-8 text-center">
        <div className="relative w-28 h-28 rounded-full border-2 border-primary mx-auto mb-4 overflow-hidden bg-secondary flex items-center justify-center">
          {/* 📸 REPLACE: Place your photo as /public/photo.jpg */}
          <img 
            src="/photo.jpg" 
            alt="Joyshri S" 
            className="w-full h-full object-cover" 
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} 
          />
          <span className="absolute font-heading text-xl text-primary"></span>
        </div>

        <h3 className="font-heading text-2xl text-primary mb-1">Joyshri S</h3>
        <p className="font-body text-sm text-gray-300 mb-4">AI & Data Science Engineer</p>
        <div className="gold-divider mb-4" />

        <div className="font-mono text-sm text-gray-200 space-y-2 text-left">
          <p>📍 Madurai, Tamil Nadu</p>
          <p>🎓 B.Tech AIDS · SRM Madurai</p>
          <p>📅 Expected Graduation: 2028</p>
          <p>🗣 Languages: English, Hindi</p>
        </div>

        <div className="gold-divider my-4" />
        <span className="inline-block bg-primary text-primary-foreground font-mono text-xs px-3 py-1">
          Silent Finishers Founder
        </span>
      </motion.div>

      {/* Right content */}
      <div>
        <motion.span 
          {...fadeInView} 
          className="font-mono text-sm text-primary tracking-[4px] uppercase"
        >
          About Me
        </motion.span>

        <motion.h2 
          {...fadeInView} 
          className="font-heading text-5xl md:text-6xl font-bold mt-3 mb-8 text-white"
        >
          Turning Ideas Into<br />Intelligent Systems
        </motion.h2>

        <motion.p 
          {...fadeInView} 
          className="font-body text-base text-gray-200 leading-relaxed mb-5 max-w-xl"
        >
          I'm a 2nd-year B.Tech student in Artificial Intelligence & Data Science at SRM Madurai. 
          In under two years, I've shipped real applications used by real people — a campus 
          communication system recognized by my college principal, an AI-powered digital library, 
          and a health prediction platform covering 55+ diseases.
        </motion.p>

        <motion.p 
          {...fadeInView} 
          className="font-body text-base text-gray-200 leading-relaxed mb-10 max-w-xl"
        >
          I founded Silent Finishers — a peer tech community of builders, learners, and doers — 
          because I believe the best way to grow is to build together. I don't wait for permission. 
          I ship.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            { title: "Builder First", desc: "I learn by shipping production code, not tutorials." },
            { title: "Team Amplifier", desc: "Every project I join moves faster and ships better." },
            { title: "Outcome Focused", desc: "I measure success by impact, not effort." },
          ].map((v, i) => (
            <motion.div 
              key={v.title} 
              {...fadeInView} 
              transition={{ ...fadeInView.transition, delay: i * 0.1 }} 
              className="border-l-2 border-primary pl-4 py-2"
            >
              <h4 className="font-heading text-xl text-white mb-2">{v.title}</h4>
              <p className="font-body text-sm text-gray-300">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;