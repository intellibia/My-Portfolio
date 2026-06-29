import React, { useState } from "react";
import { Server, Laptop, Brain, Database, Cloud, MapPin, Share2, CreditCard, Code, Target } from "lucide-react";
import { resumeData } from "../data/resumeData";

const iconMap: { [key: string]: any } = {
  "Backend": Server,
  "Frontend / Mobile": Laptop,
  "AI / ML": Brain,
  "Data & Storage": Database,
  "DevOps & Cloud": Cloud,
  "Geospatial & IoT": MapPin,
  "Protocols & Infra": Share2,
  "Payments & Fintech": CreditCard,
  "Languages": Code
};

export default function SkillsSection() {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  return (
    <section id="skills" className="py-24 bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center md:text-left mb-16 space-y-4">
          <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
            REPERTOIRE
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Core Technical Skills
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Over 15 years of technical versatility, with a balance of production experience in high-throughput backend services, Web3 settlements, and advanced computer vision/AI integration.
          </p>
        </div>

        {/* Domain Expertise Row */}
        <div className="mb-16 bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 sm:p-8 relative overflow-hidden backdrop-blur-sm">
          <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-slate-700">
            COMPREHENSIVE_DOMAINS
          </div>
          <div className="flex items-center gap-2 mb-6">
            <Target className="w-5 h-5 text-cyan-400" />
            <h3 className="font-display text-lg font-bold text-white tracking-wide uppercase">
              Areas of Domain Expertise
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {resumeData.expertise.map((exp, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-3 rounded-lg bg-slate-950/60 border border-slate-900 hover:border-cyan-500/30 transition-colors"
              >
                <span className="flex-shrink-0 h-2 w-2 rounded-full bg-cyan-400"></span>
                <span className="text-sm font-medium text-slate-300">{exp}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(resumeData.skills).map(([category, items]) => {
            const Icon = iconMap[category] || Code;
            const isHovered = hoveredCategory === category;

            return (
              <div
                key={category}
                id={`skills-card-${category.replace(/[^a-zA-Z]/g, '')}`}
                className={`group p-6 rounded-2xl bg-slate-900/30 border transition-all duration-300 backdrop-blur-sm flex flex-col justify-between ${
                  isHovered
                    ? "border-cyan-500/40 bg-slate-900/50 shadow-lg shadow-cyan-950/10"
                    : "border-slate-800/60 hover:border-slate-700"
                }`}
                onMouseEnter={() => setHoveredCategory(category)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl transition-all ${
                        isHovered ? "bg-cyan-500/10 text-cyan-400" : "bg-slate-950 text-slate-400"
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-sm font-bold tracking-wide text-white uppercase">
                        {category}
                      </h3>
                    </div>
                  </div>

                  {/* Skills tags list */}
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span
                        key={item}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 ${
                          isHovered
                            ? "bg-cyan-950/40 text-cyan-300 border border-cyan-800/40"
                            : "bg-slate-950 text-slate-400 border border-slate-900 group-hover:border-slate-800"
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Decorative border bar */}
                <div className={`h-1 w-12 rounded-full mt-6 transition-all duration-300 ${
                  isHovered ? "bg-cyan-500 w-full" : "bg-slate-800"
                }`} />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
