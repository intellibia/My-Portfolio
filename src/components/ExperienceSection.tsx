import React, { useState } from "react";
import { Briefcase, Calendar, ChevronRight, MapPin, Radio, Zap } from "lucide-react";
import { resumeData } from "../data/resumeData";

export default function ExperienceSection() {
  const [activeCompany, setActiveCompany] = useState<string>(resumeData.experience[0].company);

  return (
    <section id="experience" className="py-24 bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16 space-y-4">
          <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
            CHRONOLOGY
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Professional Experience
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Detailed breakdown of founder, architect, and lead engineer roles delivering production-grade systems in demanding market domains.
          </p>
        </div>

        {/* Tabbed Interactive Timeline Experience */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Timeline Tabs Sidebar */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-2 pb-4 lg:pb-0 scrollbar-none border-b lg:border-b-0 lg:border-l border-slate-900">
            {resumeData.experience.map((exp) => (
              <button
                key={exp.company}
                id={`exp-tab-${exp.company.replace(/[^a-zA-Z]/g, '')}`}
                onClick={() => setActiveCompany(exp.company)}
                className={`flex flex-col items-start px-5 py-4 rounded-xl text-left border lg:border-0 transition-all duration-200 shrink-0 lg:shrink select-none cursor-pointer ${
                  activeCompany === exp.company
                    ? "bg-slate-900 text-cyan-400 border-cyan-500/20 lg:border-l-2 lg:border-cyan-500 lg:rounded-l-none"
                    : "border-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
                }`}
              >
                <span className="text-xs font-mono tracking-wider text-slate-500 uppercase">
                  {exp.period}
                </span>
                <span className="text-sm font-bold font-display tracking-tight text-white mt-1">
                  {exp.company}
                </span>
                <span className="text-xs text-slate-400 mt-0.5">
                  {exp.role}
                </span>
              </button>
            ))}
          </div>

          {/* Active Job Accomplishments Card */}
          <div className="lg:col-span-8">
            {resumeData.experience.map((exp) => {
              if (exp.company !== activeCompany) return null;

              return (
                <div
                  key={exp.company}
                  id={`exp-details-${exp.company.replace(/[^a-zA-Z]/g, '')}`}
                  className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 sm:p-8 space-y-6 backdrop-blur-sm animate-in fade-in slide-in-from-right-3 duration-300"
                >
                  {/* Job Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/60">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 mt-1.5 text-cyan-400 text-sm font-medium">
                        <span>{exp.company}</span>
                        <span className="h-1 w-1 rounded-full bg-slate-700"></span>
                        <span className="text-slate-400 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.period}
                        </span>
                      </div>
                    </div>
                    
                    {/* Visual Stamp for Founders */}
                    {exp.role.includes("Co-Founder") || exp.role.includes("Founder") ? (
                      <div className="self-start sm:self-center px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400 flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5" />
                        Venturer / Architect
                      </div>
                    ) : null}
                  </div>

                  {/* Highlights Bullet List */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono text-slate-500 uppercase tracking-widest">
                      Key Accomplishments & Systems Built
                    </h4>
                    <ul className="space-y-3.5">
                      {exp.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                          <ChevronRight className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Quick summary for recruitment */}
                  <div className="pt-6 border-t border-slate-800/60 flex items-center gap-2.5">
                    <Briefcase className="w-4 h-4 text-slate-500" />
                    <span className="text-xs font-mono text-slate-500">
                      Primary environment: Production Ready Cloud Ingress (WAT Timezone)
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
