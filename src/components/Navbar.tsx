import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useActiveSection, SectionId } from "@/context/ActiveSectionContext";

const navLinks: { label: string; id: SectionId }[] = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Work & Exposure", id: "work" },
  { label: "Skills", id: "skills" },
  { label: "Resume", id: "resume" },
  { label: "Contact", id: "contact" },
];

const Navbar = () => {
  const { active, setActive } = useActiveSection();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleClick = (id: SectionId) => {
    setActive(id);
    setMobileOpen(false);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: "rgba(8,12,20,0.85)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(201,168,76,0.2)",
      }}
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-6">
        <button
          onClick={() => handleClick("home")}
          className="font-heading text-2xl text-primary border border-primary px-2 py-0.5 tracking-wider"
        >
          JS
        </button>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleClick(link.id)}
              className="relative font-body text-sm tracking-wide transition-colors duration-300 hover:text-primary"
              style={{ color: active === link.id ? "hsl(43,50%,54%)" : "hsl(36,30%,93%)" }}
            >
              {active === link.id && (
                <motion.span
                  layoutId="navDot"
                  className="absolute -top-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                />
              )}
              {link.label}
            </button>
          ))}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed top-16 right-0 bottom-0 w-64 z-50 flex flex-col gap-6 p-8"
            style={{ background: "rgba(8,12,20,0.95)", backdropFilter: "blur(20px)" }}
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleClick(link.id)}
                className="text-left font-body text-lg text-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
