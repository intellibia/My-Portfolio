import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SkillsSection from "./components/SkillsSection";
import ExperienceSection from "./components/ExperienceSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import AIAssistant from "./components/AIAssistant";
import { ChevronUp, Brain, Cpu, MessageSquare, Terminal } from "lucide-react";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Scroll spy to highlight active nav link
  useEffect(() => {
    const handleScroll = () => {
      // Toggle back to top button visibility
      setShowScrollTop(window.scrollY > 400);

      const sections = ["hero", "skills", "experience", "projects", "contact"];
      const scrollPosition = window.scrollY + 180; // offset

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="app-root-container" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Navbar header */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenChat={() => setIsChatOpen(true)}
      />

      {/* Main layout contents */}
      <main className="flex-grow">
        {/* Hero Landing */}
        <Hero
          onExploreResume={() => handleNavigate("experience")}
          onOpenChat={() => setIsChatOpen(true)}
        />

        {/* Skills Bento Grid & Domain expertise */}
        <SkillsSection />

        {/* Experience Timeline */}
        <ExperienceSection />

        {/* Interactive Architectural Projects */}
        <ProjectsSection />

        {/* Direct contact, education & goals */}
        <ContactSection onOpenChat={() => setIsChatOpen(true)} />
      </main>

      {/* Modern Compact Tech Footer */}
      <footer id="app-footer" className="bg-slate-950 py-10 border-t border-slate-900 text-center text-xs font-mono text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-col items-center sm:items-start gap-1">
            <span className="text-slate-400 font-display font-semibold tracking-wide text-sm">Chinonso Uche Ugwonna</span>
            <span className="text-[10px]">Senior Software & AI Engineer Portfolio</span>
          </div>
          
          <div className="flex items-center justify-center gap-2 text-[10px]">
            <Terminal className="w-3.5 h-3.5 text-cyan-500" />
            <span>Built with React + Vite + Express + Gemini 3.5 Flash</span>
          </div>

          <div className="text-[10px] text-slate-600">
            © {new Date().getFullYear()} • Remote (Nigeria WAT)
          </div>
        </div>
      </footer>

      {/* Recruiter Floating Toggle button (Only shown when chat is closed) */}
      {!isChatOpen && (
        <button
          id="floating-ai-toggle"
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 left-6 sm:bottom-8 sm:left-8 z-40 p-4 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white shadow-xl shadow-cyan-950/40 hover:scale-105 transition-all flex items-center gap-2 group cursor-pointer select-none"
          title="Recruiter AI Assistant"
        >
          <Brain className="w-5 h-5 animate-pulse" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-mono text-xs font-bold uppercase tracking-wider whitespace-nowrap">
            Recruiter Assist
          </span>
        </button>
      )}

      {/* Floating Scroll to Top button */}
      {showScrollTop && (
        <button
          id="floating-scroll-top"
          onClick={handleScrollToTop}
          className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 p-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white shadow-lg border border-slate-800 transition-all select-none cursor-pointer"
          title="Scroll to Top"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* Interactive AI Drawer Sidebar */}
      <AIAssistant
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />

    </div>
  );
}
