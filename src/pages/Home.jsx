import Hero from "@/components/Hero/Hero";
import InfiniteCarousel from "@/components/InfiniteCarousel";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import { projects } from "@/data/projects";
import { useRef } from "react";

export default function Home() {
  const projectsSectionRef = useRef(null);

  const handleCtaClick = () => {
    projectsSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="w-full bg-[#fcfcfc] overflow-x-hidden">
      {/* 1. Hero Section from nextAnim */}
      <Hero onCtaClick={handleCtaClick} />

      {/* 2. Showcase / Projects Section */}
      <section
        id="projects"
        ref={projectsSectionRef}
        className="min-h-screen py-20 flex flex-col items-center justify-center w-full border-t border-gray-100"
      >
        <div className="w-full px-12 mb-8 flex flex-col items-center text-center">
          <span className="text-xs uppercase tracking-widest font-mono text-gray-400 mb-2">
            02. PORTFOLIO SHOWCASE
          </span>
          <h2 className="text-4xl font-bold tracking-tight text-black font-mono">
            FEATURED PROJECTS
          </h2>
          <p className="text-gray-500 mt-2 text-lg font-sans">
            Explore our visual showcase & animated portfolio projects
          </p>
        </div>
        <InfiniteCarousel projects={projects} />
      </section>

      {/* 3. About Developer Section (Java Full Stack Developer) */}
      <AboutSection />

      {/* 4. Contact Section */}
      <ContactSection />
    </main>
  );
}
