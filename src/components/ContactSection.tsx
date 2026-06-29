import React, { useState } from "react";
import { Mail, MapPin, GraduationCap, ArrowUpRight, Github, MessageSquare, Send, CheckCircle } from "lucide-react";
import { resumeData } from "../data/resumeData";

interface ContactSectionProps {
  onOpenChat: () => void;
}

export default function ContactSection({ onOpenChat }: ContactSectionProps) {
  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormState({ name: "", email: "", subject: "", message: "" });
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center md:text-left mb-16 space-y-4">
          <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
            ENGAGEMENT
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Get In Touch
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Interested in hiring Chinonso? Reach out directly or use the interactive chatbot double for instant interview scheduling.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Details Panel (5/12 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 bg-slate-900/40 border border-slate-800/80 rounded-2xl backdrop-blur-sm space-y-8">
            
            <div className="space-y-6">
              <h3 className="font-display text-xl font-bold text-white tracking-wide uppercase">
                Direct Channels
              </h3>

              {/* Direct Info list */}
              <div className="space-y-4 font-mono text-sm">
                
                {/* Email */}
                <a
                  href={`mailto:${resumeData.contact.email}`}
                  className="flex items-center gap-4 p-3 rounded-xl bg-slate-950/60 border border-slate-900 hover:border-cyan-500/30 text-slate-300 hover:text-white transition-all group"
                >
                  <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-mono">Email Address</span>
                    <span className="text-xs sm:text-sm font-semibold">{resumeData.contact.email}</span>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-950/60 border border-slate-900 text-slate-300">
                  <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-mono">Work Location</span>
                    <span className="text-xs sm:text-sm font-semibold">{resumeData.contact.location}</span>
                  </div>
                </div>

                {/* Education */}
                <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-950/60 border border-slate-900 text-slate-300">
                  <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-mono">Education & Academia</span>
                    <span className="text-xs sm:text-sm font-semibold leading-tight block">{resumeData.contact.education}</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Opportunities section */}
            <div className="p-5 bg-slate-950/80 border border-slate-900 rounded-xl space-y-3">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest block">
                WHAT CHINONSO IS LOOKING FOR
              </span>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {resumeData.lookingFor}
              </p>
            </div>

            {/* AI Recruiter Call To Action */}
            <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-800/30 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <h4 className="text-xs font-mono font-bold text-white uppercase">Short on time?</h4>
                <p className="text-[11px] text-slate-400">Conduct a simulation interview with Chinonso's AI Double.</p>
              </div>
              <button
                onClick={onOpenChat}
                className="px-3 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-bold shrink-0 flex items-center gap-1 cursor-pointer select-none"
              >
                Launch AI
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

          {/* Right Contact Form Panel (7/12 cols) */}
          <div className="lg:col-span-7 bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 sm:p-8 backdrop-blur-sm flex flex-col justify-center">
            {submitted ? (
              <div className="text-center space-y-4 py-8 animate-in fade-in duration-300">
                <div className="inline-flex p-4 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <CheckCircle className="w-12 h-12" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  Message Dispatched Successfully!
                </h3>
                <p className="text-slate-400 max-w-sm mx-auto text-sm">
                  Thank you for reaching out. Chinonso is notified and will get back to you via {resumeData.contact.email} as soon as possible.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-300 text-xs font-mono border border-slate-800 select-none cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-display text-lg font-bold text-white tracking-wide uppercase mb-2">
                  Send Direct Message
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-slate-500 uppercase">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="e.g. Alice Smith"
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl text-xs sm:text-sm text-white focus:outline-none placeholder-slate-600 font-mono"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-slate-500 uppercase">Your Email *</label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="e.g. alice@company.com"
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl text-xs sm:text-sm text-white focus:outline-none placeholder-slate-600 font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-slate-500 uppercase">Subject</label>
                  <input
                    type="text"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    placeholder="e.g. Senior Software Engineer Position"
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl text-xs sm:text-sm text-white focus:outline-none placeholder-slate-600 font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-slate-500 uppercase">Your Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Write your role description, proposal, or prompt details here..."
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl text-xs sm:text-sm text-white focus:outline-none placeholder-slate-600 font-mono"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-cyan-950/20 select-none"
                >
                  <Send className="w-4 h-4" />
                  {isSubmitting ? "Dispatching..." : "Send Message"}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
