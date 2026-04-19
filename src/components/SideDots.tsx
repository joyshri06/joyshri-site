import { useActiveSection, SECTIONS, SectionId } from "@/context/ActiveSectionContext";

const labels: Record<SectionId, string> = {
  home: "Home",
  about: "About",
  projects: "Projects",
  work: "Work & Exposure",
  skills: "Skills",
  resume: "Resume",
  contact: "Contact",
};

const SideDots = () => {
  const { active, setActive } = useActiveSection();
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-4">
      {SECTIONS.map((id) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => setActive(id)}
            aria-label={`Go to ${labels[id]}`}
            className="group relative flex items-center justify-center w-3 h-3"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive ? "w-3 h-3 bg-primary" : "w-2 h-2 bg-muted-foreground/40 group-hover:bg-primary/70"
              }`}
            />
            <span className="absolute right-6 whitespace-nowrap text-xs font-mono-jb text-primary opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              {labels[id]}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default SideDots;
