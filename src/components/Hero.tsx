import React from "react";
import { motion } from "motion/react";
import { MessageSquare, ArrowRight, Github, Mail, ShieldAlert, Award, Radio, Coins } from "lucide-react";
import { resumeData } from "../data/resumeData";

interface HeroProps {
  onExploreResume: () => void;
  onOpenChat: () => void;
}

export default function Hero({ onExploreResume, onOpenChat }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-slate-950"
    >
      {/* Decorative Grid and Ambient Lights */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-950/20 via-slate-950 to-slate-950" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl" />
      
      {/* Dynamic Digital Mesh Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          {/* Text Details Section */}
          <div className="md:col-span-7 flex flex-col space-y-6">
            {/* Tag / Status indicator */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex self-center md:self-start items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-400"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
              15+ YEARS BUILDING PRODUCTION SYSTEMS
            </motion.div>

            {/* Title & Name */}
            <div className="space-y-3">
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-none"
              >
                Chinonso Uche <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Ugwonna</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="font-display text-lg sm:text-xl md:text-2xl font-medium text-slate-300"
              >
                {resumeData.title}
              </motion.p>
            </div>

            {/* Bio / Summary */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-slate-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto md:mx-0"
            >
              {resumeData.summary}
            </motion.p>

            {/* Quick stats grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-slate-900"
            >
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-display font-bold text-cyan-400">15+ Yrs</span>
                <span className="text-xs font-mono text-slate-500 uppercase">Experience</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-display font-bold text-cyan-400">Full-Stack</span>
                <span className="text-xs font-mono text-slate-500 uppercase">Engineering</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-display font-bold text-cyan-400">AI / ML</span>
                <span className="text-xs font-mono text-slate-500 uppercase">Specialization</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-display font-bold text-cyan-400">24/7</span>
                <span className="text-xs font-mono text-slate-500 uppercase">Autonomous Dev</span>
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
            >
              <button
                id="hero-chat-btn"
                onClick={onOpenChat}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-medium transition-all duration-200 shadow-lg shadow-cyan-950/20 hover:scale-[1.02] cursor-pointer"
              >
                <MessageSquare className="w-5 h-5" />
                Recruiter AI Agent
              </button>
              <button
                id="hero-explore-btn"
                onClick={onExploreResume}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-medium border border-slate-800 hover:border-slate-700 transition-all duration-200 hover:scale-[1.02] cursor-pointer"
              >
                Explore Experience
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </button>
            </motion.div>
          </div>

          {/* Graphical Blueprint Panel */}
          <div className="md:col-span-5 hidden md:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 relative overflow-hidden backdrop-blur-sm shadow-xl"
            >
              {/* Tech background elements */}
              <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-slate-600">
                SYS_STAT: OPERATIONAL
              </div>

              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-800">
                <div className="flex space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/30" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/30" />
                  <div className="w-3 h-3 rounded-full bg-green-500/30" />
                </div>
                <div className="text-xs font-mono text-slate-400 ml-4">
                  chinonso_ugwonna_v15.sh
                </div>
              </div>

              {/* Blueprint content items */}
              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/60 flex items-start gap-3">
                  <Radio className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">Audio Rights Cloud</h4>
                    <p className="text-xs text-slate-400 mt-1">Fingerprinting, Demucs source isolation, Qdrant vectors.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/60 flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-mono text-blue-400 font-bold uppercase tracking-wider">God Eye Maritime</h4>
                    <p className="text-xs text-slate-400 mt-1">CesiumJS 3D rendering, vessel tracking & YOLO CV.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/60 flex items-start gap-3">
                  <Coins className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">EscrowFada Fintech</h4>
                    <p className="text-xs text-slate-400 mt-1">B2B escrow, Web3 Stablecoin (USDC) and WhatsApp Bots.</p>
                  </div>
                </div>

                {/* Fun developer terminal line */}
                <div className="pt-2 font-mono text-xs text-slate-500">
                  <span className="text-cyan-400">$&nbsp;</span>
                  <span>grep --color -rI "architect" ./solutions</span>
                  <div className="text-slate-300 mt-1 bg-slate-950 p-2.5 rounded border border-slate-900 text-[11px] overflow-x-auto">
                    {"// Deployed systems: SongTella, EscrowFada, Onyoko OS"}
                    <br />
                    {"// Stack: FastAPI, Laravel, PyTorch, React, Flutter"}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
