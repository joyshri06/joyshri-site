import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import WorkExposure from "@/components/WorkExposure";
import Skills from "@/components/Skills";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SideDots from "@/components/SideDots";
import SectionSwitcher from "@/components/SectionSwitcher";
import { ActiveSectionProvider } from "@/context/ActiveSectionContext";

const Index = () => (
  <ActiveSectionProvider>
    <div className="noise-overlay relative min-h-screen">
      {/* Animated gradient mesh background */}
      <div className="gradient-mesh">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <Navbar />
      <SideDots />

      <div className="pt-16">
        <SectionSwitcher
          sections={[
            { id: "home", node: <Hero /> },
            { id: "about", node: <About /> },
            { id: "projects", node: <Projects /> },
            { id: "work", node: <WorkExposure /> },
            { id: "skills", node: <Skills /> },
            { id: "resume", node: <Resume /> },
            { id: "contact", node: <><Contact /><Footer /></> },
          ]}
        />
      </div>
    </div>
  </ActiveSectionProvider>
);

export default Index;
