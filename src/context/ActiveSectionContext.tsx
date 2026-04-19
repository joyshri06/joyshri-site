import { createContext, useContext, useState, ReactNode } from "react";

export const SECTIONS = ["home", "about", "projects", "work", "skills", "resume", "contact"] as const;
export type SectionId = (typeof SECTIONS)[number];

interface Ctx {
  active: SectionId;
  setActive: (id: SectionId) => void;
}

const ActiveSectionContext = createContext<Ctx | null>(null);

export const ActiveSectionProvider = ({ children }: { children: ReactNode }) => {
  const [active, setActiveState] = useState<SectionId>("home");
  const setActive = (id: SectionId) => {
    setActiveState(id);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
    }
  };
  return (
    <ActiveSectionContext.Provider value={{ active, setActive }}>
      {children}
    </ActiveSectionContext.Provider>
  );
};

export const useActiveSection = () => {
  const ctx = useContext(ActiveSectionContext);
  if (!ctx) throw new Error("useActiveSection must be used within ActiveSectionProvider");
  return ctx;
};
