import { motion } from "framer-motion";
import { Mail, Linkedin, Github, MapPin } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const fadeInView = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: 0.6 } };

const contactLinks = [
  { icon: Mail, label: "joyshri.06@gmail.com", href: "mailto:joyshri.06@gmail.com" },
  { icon: Linkedin, label: "linkedin.com/in/joyshri06", href: "https://linkedin.com/in/joyshri06" },
  { icon: Github, label: "github.com/joyshri06", href: "https://github.com/joyshri06" },
  { icon: MapPin, label: "Madurai, Tamil Nadu, India", href: "#" },
];

const Contact = () => {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
      .then(() => {
        setSubmitted(true);
        toast({ title: "Message sent!", description: "I'll respond within 24 hours." });
        form.reset();
      })
      .catch(() => toast({ title: "Error", description: "Something went wrong. Try emailing directly.", variant: "destructive" }));
  };

  return (
    <section id="contact" className="relative z-10 py-24">
      <div className="gold-divider mb-24" />
      <div className="container mx-auto px-6">
        <motion.span {...fadeInView} className="font-mono text-sm text-primary tracking-[4px] uppercase">Contact</motion.span>
        <motion.h2 {...fadeInView} className="font-heading text-5xl md:text-6xl font-bold mt-3 mb-3 text-white">
          Let's Build Something Together.
        </motion.h2>
        <motion.p {...fadeInView} className="font-body text-base text-gray-200 mb-16 max-w-xl">
          Open to internships, project collaborations, and conversations about AI & tech. I respond within 24 hours.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact cards */}
          <div className="space-y-4">
            {contactLinks.map((c, i) => (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                {...fadeInView}
                transition={{ ...fadeInView.transition, delay: i * 0.1 }}
                className="glass-card p-5 flex items-center gap-4 gold-glow-hover block"
              >
                <c.icon size={22} className="text-primary shrink-0" />
                <span className="font-body text-base text-white">{c.label}</span>
              </motion.a>
            ))}
          </div>

          {/* Form */}
          {/* ✏️ REPLACE: Change YOUR_FORM_ID to your Formspree form ID */}
          <motion.form
            {...fadeInView}
            action="https://formspree.io/f/YOUR_FORM_ID"
            method="POST"
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <input name="name" placeholder="Your Name" required
              className="w-full bg-secondary border border-primary/30 px-4 py-3 font-body text-base text-white placeholder:text-gray-400 focus:border-primary outline-none transition-colors" />
            <input name="email" type="email" placeholder="Your Email" required
              className="w-full bg-secondary border border-primary/30 px-4 py-3 font-body text-base text-white placeholder:text-gray-400 focus:border-primary outline-none transition-colors" />
            <input name="subject" placeholder="Subject"
              className="w-full bg-secondary border border-primary/30 px-4 py-3 font-body text-base text-white placeholder:text-gray-400 focus:border-primary outline-none transition-colors" />
            <textarea name="message" placeholder="Message" rows={5} required
              className="w-full bg-secondary border border-primary/30 px-4 py-3 font-body text-base text-white placeholder:text-gray-400 focus:border-primary outline-none transition-colors resize-none" />
            <button type="submit"
              className="bg-primary text-primary-foreground font-body text-sm tracking-[2px] uppercase px-8 py-3 hover:opacity-90 transition-opacity w-full">
              Send Message →
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;