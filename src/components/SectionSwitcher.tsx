import { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useActiveSection, SectionId } from "@/context/ActiveSectionContext";

interface Props {
  sections: { id: SectionId; node: ReactNode }[];
}

const SectionSwitcher = ({ sections }: Props) => {
  const { active } = useActiveSection();
  const current = sections.find((s) => s.id === active);

  return (
    <main className="relative z-10 min-h-screen">
      <AnimatePresence mode="wait">
        <motion.section
          key={active}
          id={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="min-h-screen w-full"
        >
          {current?.node}
        </motion.section>
      </AnimatePresence>
    </main>
  );
};

export default SectionSwitcher;
