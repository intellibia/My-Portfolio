import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, MessageSquare, Briefcase, Cpu, Terminal, Mail } from "lucide-react";

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenChat: () => void;
}

export default function Navbar({ activeSection, onNavigate, onOpenChat }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "hero", label: "Overview", icon: Terminal },
    { id: "skills", label: "Skills", icon: Cpu },
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "projects", label: "Projects", icon: ArrowUpRight },
    { id: "contact", label: "Contact", icon: Mail },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <nav
      id="navbar-container"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/80 backdrop-blur-md border-b border-slate-800/60 py-3 shadow-lg shadow-slate-950/20"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo Brand */}
          <div
            id="brand-logo"
            onClick={() => handleNavClick("hero")}
            className="flex flex-col cursor-pointer group"
          >
            <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-cyan-400 transition-colors">
              Chinonso Ugwonna
            </span>
            <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">
              Senior Software & AI Engineer
            </span>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeSection === item.id
                      ? "bg-slate-900 text-cyan-400 border border-slate-800"
                      : "text-slate-400 hover:text-white hover:bg-slate-900/50"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Right Buttons: Open to Remote Roles & Chat Assist */}
          <div className="hidden lg:flex items-center space-x-3">
            <div
              id="remote-roles-indicator"
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-400"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Open to Remote Roles
            </div>

            <button
              id="navbar-ai-assistant-btn"
              onClick={onOpenChat}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium transition-all duration-200 shadow-md shadow-cyan-950/20 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              Recruiter Assistant
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              id="navbar-mobile-ai-btn"
              onClick={onOpenChat}
              className="p-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white cursor-pointer"
              title="Recruiter Assistant"
            >
              <MessageSquare className="w-4 h-4" />
            </button>
            
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 transition-colors cursor-pointer"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div id="mobile-navigation-menu" className="md:hidden bg-slate-950 border-b border-slate-800/80 px-4 pt-2 pb-6 space-y-2 animate-in fade-in slide-in-from-top-5 duration-200">
          <div className="flex items-center justify-between px-3 pb-3 border-b border-slate-900">
            <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">Availability</span>
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
              Remote Roles
            </div>
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-2.5 w-full px-4 py-3 rounded-lg text-left text-sm font-medium transition-all ${
                  activeSection === item.id
                    ? "bg-slate-900 text-cyan-400 border border-slate-800"
                    : "text-slate-400 hover:text-white hover:bg-slate-900/50"
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
}
