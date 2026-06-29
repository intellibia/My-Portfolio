import React, { useState, useEffect } from "react";
import { 
  Music, Shield, Landmark, FileJson, 
  Layers, Database, Map, Play, Pause, 
  Compass, Radio, Smartphone, Check, Send, 
  FileText, Search, Code, Cpu 
} from "lucide-react";
import { resumeData } from "../data/resumeData";

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<string>("Rights Cloud");

  // Mock states for interactive dashboards
  // Rights Cloud states
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeStem, setActiveStem] = useState<string>("Full Mix");
  const [matchingProgress, setMatchingProgress] = useState(0);
  const [isMatching, setIsMatching] = useState(false);

  // Onyoko OS radar states
  const [radarDegrees, setRadarDegrees] = useState(0);
  const [vesselAlert, setVesselAlert] = useState(true);

  // EscrowFada states
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: "Welcome to EscrowFada bot! Reply with 1 to setup escrow, 2 to check deposit status, or 3 for settlement rails." },
    { sender: 'user', text: "1" },
    { sender: 'bot', text: "Create Escrow Contract: Enter amount in USDC." },
    { sender: 'user', text: "2500" },
    { sender: 'bot', text: "🔒 Contract locked: 2,500 USDC. Yellow Card Settlement Rail: Ready (T+0). Awaiting counterparty verification." }
  ]);
  const [newMessage, setNewMessage] = useState("");

  // Document extraction states
  const [docFileSelected, setDocFileSelected] = useState("bill_of_lading_99.pdf");
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractedJson, setExtractedJson] = useState({
    document_type: "Bill of Lading",
    carrier_name: "Gulf of Guinea Shipping Corp",
    shipper: "Lagos Trade Hub Ltd",
    consignee: "Accra Commercial Ventures",
    ports: {
      loading: "Port of Apapa, Nigeria",
      discharge: "Port of Tema, Ghana"
    },
    cargo: [
      { description: "Cocoa Beans Grade A", weight_kg: 24000, container_qty: 1 }
    ],
    verified_compliance: true
  });

  // Radar sweep animation hook
  useEffect(() => {
    let interval: any;
    if (activeProject === "Onyoko OS / God Eye") {
      interval = setInterval(() => {
        setRadarDegrees(prev => (prev + 3) % 360);
      }, 30);
    }
    return () => clearInterval(interval);
  }, [activeProject]);

  // Fingerprint matching simulator
  const startFingerprintMatch = () => {
    setIsMatching(true);
    setMatchingProgress(0);
    const interval = setInterval(() => {
      setMatchingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsMatching(false);
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

  // WhatsApp reply handler
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const userMsg = { sender: 'user', text: newMessage };
    setChatMessages(prev => [...prev, userMsg]);
    setNewMessage("");

    setTimeout(() => {
      let botReply = "";
      if (newMessage.toLowerCase().includes("pay") || newMessage.includes("deposit")) {
        botReply = "💳 Paystack & Flutterwave abstraction active. Auto-routing to fastest channel. Please click checkout link: [link_to_sandbox_pay]";
      } else if (newMessage.toLowerCase().includes("settle") || newMessage.toLowerCase().includes("usdc")) {
        botReply = "⚡ Yellow Card settlement routing USDCs directly via Stellar Network. Processing time: < 30 seconds.";
      } else {
        botReply = "🤖 EscrowFada Auto-Bot: Your transaction status is monitored and fully collateralized in escrow. Query received.";
      }
      setChatMessages(prev => [...prev, { sender: 'bot', text: botReply }]);
    }, 800);
  };

  // Document extract simulator
  const triggerDocumentExtract = (docType: string) => {
    setIsExtracting(true);
    setDocFileSelected(docType);
    setTimeout(() => {
      setIsExtracting(false);
      if (docType === "bill_of_lading_99.pdf") {
        setExtractedJson({
          document_type: "Bill of Lading",
          carrier_name: "Gulf of Guinea Shipping Corp",
          shipper: "Lagos Trade Hub Ltd",
          consignee: "Accra Commercial Ventures",
          ports: {
            loading: "Port of Apapa, Nigeria",
            discharge: "Port of Tema, Ghana"
          },
          cargo: [
            { description: "Cocoa Beans Grade A", weight_kg: 24000, container_qty: 1 }
          ],
          verified_compliance: true
        });
      } else {
        setExtractedJson({
          document_type: "Commercial Invoice",
          carrier_name: "West African Logistics Group",
          shipper: "NairaFintech Supplier Corp",
          consignee: "Escrow Trade West",
          ports: {
            loading: "Port of Cotonou, Benin",
            discharge: "Port of Lagos, Nigeria"
          },
          cargo: [
            { description: "Raw Spices & Dry Seeds", weight_kg: 8500, container_qty: 1 }
          ],
          verified_compliance: true
        });
      }
    }, 1200);
  };

  return (
    <section id="projects" className="py-24 bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title block */}
        <div className="text-center md:text-left mb-16 space-y-4">
          <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
            ARCHITECTURES
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Notable Systems & Live Prototypes
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Click any project to inspect its active architectural details, visual flow charts, and live interactive prototypes simulating their Core logic.
          </p>
        </div>

        {/* Project Selector tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {resumeData.projects.map((proj) => {
            const isActive = activeProject === proj.name;
            return (
              <button
                key={proj.name}
                id={`project-tab-${proj.name.replace(/[^a-zA-Z]/g, '')}`}
                onClick={() => setActiveProject(proj.name)}
                className={`p-4 rounded-xl text-center border font-display text-sm font-semibold tracking-wide transition-all duration-200 select-none cursor-pointer ${
                  isActive
                    ? "bg-slate-900 border-cyan-500/30 text-white shadow-lg shadow-cyan-950/15"
                    : "border-slate-800/60 bg-slate-900/10 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                }`}
              >
                {proj.name}
              </button>
            );
          })}
        </div>

        {/* Dashboard layout */}
        {resumeData.projects.map((proj) => {
          if (proj.name !== activeProject) return null;

          return (
            <div
              key={proj.name}
              id={`project-panel-${proj.name.replace(/[^a-zA-Z]/g, '')}`}
              className="grid lg:grid-cols-12 gap-8 items-stretch"
            >
              
              {/* Technical Description panel (5/12 cols) */}
              <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 bg-slate-900/40 border border-slate-800/80 rounded-2xl backdrop-blur-sm">
                <div className="space-y-6">
                  {/* Title & Badge */}
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      {proj.visualType === 'audio' && <Music className="w-5 h-5" />}
                      {proj.visualType === 'maritime' && <Shield className="w-5 h-5" />}
                      {proj.visualType === 'escrow' && <Landmark className="w-5 h-5" />}
                      {proj.visualType === 'document' && <FileJson className="w-5 h-5" />}
                    </div>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-none">
                        {proj.name}
                      </h3>
                      <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase mt-1 block">
                        PRODUCTION SYSTEM SCALING
                      </span>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {proj.description}
                  </p>

                  {/* Built stack tags */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-mono text-slate-500 uppercase tracking-widest">
                      SYSTEM STACK
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.stack.map(tech => (
                        <span key={tech} className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-900 text-xs font-mono text-cyan-400">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Architectural Highlights list */}
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-mono text-slate-500 uppercase tracking-widest">
                      ARCHITECTURAL ACHIEVEMENTS
                    </h4>
                    <ul className="space-y-2.5">
                      {proj.details?.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-slate-400 text-xs sm:text-sm">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footnote */}
                <div className="pt-6 border-t border-slate-800/40 mt-6 text-[10px] font-mono text-slate-500 uppercase flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" />
                  Real architectural model • Full PRD drafted
                </div>
              </div>

              {/* High-Fidelity Interactive Playground panel (7/12 cols) */}
              <div className="lg:col-span-7 bg-slate-950 border border-slate-900 rounded-2xl flex flex-col overflow-hidden relative group">
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-950/5 via-transparent to-transparent opacity-50" />
                
                {/* Header bar of mock panel */}
                <div className="bg-slate-900/50 px-5 py-4 border-b border-slate-900 flex items-center justify-between z-10">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                      Interactive Prototype Sandbox
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-600 bg-slate-950 px-2 py-0.5 rounded border border-slate-900">
                    PORT: 3000 // RUNNING
                  </span>
                </div>

                {/* Body Content based on project type */}
                <div className="p-6 flex-grow flex flex-col justify-center items-stretch z-10 min-h-[350px]">
                  
                  {/* Audio Project: Rights Cloud Fingerprinting and Demucs Isolation */}
                  {proj.visualType === 'audio' && (
                    <div className="space-y-6">
                      <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Layers className="w-4 h-4 text-cyan-400" />
                            <span className="text-xs font-mono text-white">Demucs Source Separation Stems</span>
                          </div>
                          <span className="text-[11px] font-mono text-cyan-400">4-Layer Stack</span>
                        </div>

                        {/* Stems list */}
                        <div className="grid grid-cols-2 gap-2">
                          {["Full Mix", "Vocals Stem", "Drums Stem", "Bass Stem"].map(stem => (
                            <button
                              key={stem}
                              onClick={() => setActiveStem(stem)}
                              className={`p-2.5 rounded-lg border text-xs font-mono flex items-center justify-between transition-all select-none cursor-pointer ${
                                activeStem === stem
                                  ? "bg-cyan-600 border-cyan-400 text-white shadow-md shadow-cyan-950/20"
                                  : "bg-slate-950 border-slate-800/60 text-slate-400 hover:text-slate-200"
                              }`}
                            >
                              <span>{stem}</span>
                              {activeStem === stem && <Play className="w-3 h-3 fill-white" />}
                            </button>
                          ))}
                        </div>

                        {/* Audio Waveform visualization bar */}
                        <div className="bg-slate-950 p-4 rounded-lg border border-slate-900 space-y-2">
                          <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                            <span>Waveform Frequency Amplitude</span>
                            <span>Target: inf_detect_99</span>
                          </div>
                          <div className="h-10 flex items-center gap-[3px] px-1 overflow-hidden">
                            {[2,4,7,3,8,9,4,11,15,6,3,7,12,18,14,8,3,5,9,14,20,13,8,4,6,11,16,10,5,2,4,7,12,14,9,4,3,6,10,13,8,3].map((val, i) => (
                              <div
                                key={i}
                                className={`flex-grow rounded-full transition-all duration-300 ${
                                  activeStem === "Full Mix" ? "bg-cyan-500" :
                                  activeStem === "Vocals Stem" ? "bg-purple-500" :
                                  activeStem === "Drums Stem" ? "bg-orange-500" : "bg-emerald-500"
                                }`}
                                style={{
                                  height: `${isMatching ? (val * Math.random() * 5 + 10) : (val * 2)}%`,
                                  opacity: isPlayingAudio ? 1 : 0.4
                                }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Fingerprint similarity search simulator */}
                      <div className="flex flex-col sm:flex-row items-center gap-4">
                        <button
                          onClick={startFingerprintMatch}
                          disabled={isMatching}
                          className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-mono text-xs font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2 select-none cursor-pointer"
                        >
                          <Search className="w-4 h-4" />
                          {isMatching ? "Matching..." : "Trigger Chromaprint Match"}
                        </button>

                        <div className="flex-grow w-full space-y-1">
                          <div className="flex justify-between text-[11px] font-mono text-slate-400">
                            <span>Qdrant DB Similarity Score</span>
                            <span className="text-cyan-400 font-bold">{matchingProgress}%</span>
                          </div>
                          <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                            <div
                              className="bg-cyan-400 h-full transition-all duration-200"
                              style={{ width: `${matchingProgress}%` }}
                            />
                          </div>
                          {matchingProgress === 100 && (
                            <span className="text-[10px] font-mono text-emerald-400 block animate-pulse">
                              ✓ 100% Match Identified: Infringement in Lagos Territory. PostGIS Gated.
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Maritime Defense Project: Onyoko OS Situational Awareness Radar map */}
                  {proj.visualType === 'maritime' && (
                    <div className="grid sm:grid-cols-12 gap-4 items-center">
                      {/* Radar visual panel (7 cols) */}
                      <div className="sm:col-span-7 flex justify-center">
                        <div className="relative w-48 h-48 sm:w-56 sm:h-56 bg-slate-950 border border-slate-800 rounded-full overflow-hidden flex items-center justify-center">
                          {/* Radial circles */}
                          <div className="absolute inset-2 border border-slate-900/60 rounded-full" />
                          <div className="absolute inset-10 border border-slate-900/40 rounded-full" />
                          <div className="absolute inset-20 border border-slate-900/20 rounded-full" />
                          
                          {/* Radial Axes */}
                          <div className="absolute inset-0 bg-slate-900/5 w-[1px] left-1/2 -translate-x-1/2" />
                          <div className="absolute inset-0 bg-slate-900/5 h-[1px] top-1/2 -translate-y-1/2" />

                          {/* Radar scanning line */}
                          <div
                            className="absolute inset-0 origin-center transition-transform"
                            style={{
                              transform: `rotate(${radarDegrees}deg)`,
                              background: "linear-gradient(90deg, rgba(6,182,212,0.15) 0%, rgba(6,182,212,0) 50%)"
                            }}
                          />

                          {/* Static Vessels */}
                          <div className="absolute top-1/4 left-1/3 w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-md shadow-cyan-400/50" title="Cargo Vessel" />
                          <div className="absolute bottom-1/3 right-1/4 w-2 h-2 rounded-full bg-slate-500 opacity-60" title="Fishing Boat" />
                          
                          {/* Threat Vessel Alert */}
                          {vesselAlert && (
                            <div className="absolute top-1/2 right-1/3 w-3.5 h-3.5 rounded-full bg-red-500 animate-ping" />
                          )}
                          <div className="absolute top-1/2 right-1/3 w-2 h-2 rounded-full bg-red-400" title="Threat Alert: Geofence Triggered!" />
                        </div>
                      </div>

                      {/* Vessel statistics readout (5 cols) */}
                      <div className="sm:col-span-5 space-y-4 font-mono text-xs">
                        <div className="p-3 bg-slate-900/80 border border-slate-800/80 rounded-xl space-y-2.5">
                          <div className="flex items-center gap-1.5 text-cyan-400 font-bold uppercase tracking-wider">
                            <Compass className="w-4 h-4 animate-spin text-[20s]" />
                            <span>Vessel Telemetry</span>
                          </div>
                          <div className="space-y-1 text-slate-400 text-[11px]">
                            <div>VESSEL: <span className="text-white">MV Niger-Delta</span></div>
                            <div>HEADING: <span className="text-white">143° SE</span></div>
                            <div>SPEED: <span className="text-white">18.4 Knots</span></div>
                            <div>GEOFENCE: <span className="text-red-400 font-bold">VIOLATION</span></div>
                          </div>
                        </div>

                        <div className="p-3 bg-slate-900/40 border border-slate-800/50 rounded-xl">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-slate-400 font-bold text-[10px]">YOLO RECOGNITION FEED</span>
                            <span className="text-cyan-400 font-bold text-[9px]">98% CONF</span>
                          </div>
                          <div className="bg-slate-950 h-16 border border-slate-900 rounded flex items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-t from-red-950/20 to-transparent" />
                            <span className="text-[10px] text-red-400 font-bold animate-pulse flex items-center gap-1">
                              <Radio className="w-3.5 h-3.5" />
                              VESSEL_BOX_CONFIRMED
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Escrow Project: EscrowFada WhatsApp Integration */}
                  {proj.visualType === 'escrow' && (
                    <div className="space-y-4">
                      {/* Interactive Mobile Chat frame */}
                      <div className="bg-slate-950 border border-slate-900 rounded-xl overflow-hidden flex flex-col h-60">
                        {/* WhatsApp Group title header */}
                        <div className="bg-[#075e54] px-4 py-2.5 flex items-center justify-between text-white">
                          <div className="flex items-center gap-2">
                            <Smartphone className="w-4 h-4 text-slate-100" />
                            <div>
                              <div className="text-xs font-bold font-display">EscrowFada Paybot</div>
                              <span className="text-[9px] text-emerald-300 font-mono">active escrow rail</span>
                            </div>
                          </div>
                          <span className="text-[10px] font-mono text-emerald-100">Yellow Card Partner</span>
                        </div>

                        {/* Message list area */}
                        <div className="p-3 flex-grow overflow-y-auto space-y-2 flex flex-col justify-end">
                          {chatMessages.slice(-4).map((msg, idx) => (
                            <div
                              key={idx}
                              className={`max-w-[85%] rounded-lg p-2 text-xs font-sans leading-relaxed ${
                                msg.sender === 'bot'
                                  ? "bg-slate-900 border border-slate-800 text-slate-200 self-start"
                                  : "bg-[#056162] text-white self-end text-right"
                              }`}
                            >
                              {msg.text}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* WhatsApp manual chat entry form */}
                      <form onSubmit={handleSendMessage} className="flex gap-2">
                        <input
                          type="text"
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          placeholder="Type 'pay', 'usdc', or status choice..."
                          className="flex-grow px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-cyan-500"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 select-none cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" />
                          Send
                        </button>
                      </form>
                    </div>
                  )}

                  {/* Document Intelligence Project: OCR JSON Extraction mapping schema */}
                  {proj.visualType === 'document' && (
                    <div className="space-y-4">
                      {/* Document file selections */}
                      <div className="flex gap-2 justify-start items-center">
                        <span className="text-xs font-mono text-slate-500">SELECT PDF DOC:</span>
                        {["bill_of_lading_99.pdf", "trade_invoice_ Lagos.pdf"].map(doc => (
                          <button
                            key={doc}
                            onClick={() => triggerDocumentExtract(doc)}
                            className={`px-3 py-1.5 rounded border text-[10px] font-mono transition-all select-none cursor-pointer ${
                              docFileSelected === doc
                                ? "bg-cyan-600 border-cyan-400 text-white"
                                : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            {doc}
                          </button>
                        ))}
                      </div>

                      {/* JSON Schema visualizer */}
                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 font-mono text-xs grid sm:grid-cols-12 gap-4 items-stretch">
                        
                        {/* Visual PDF document mockup (4 cols) */}
                        <div className="sm:col-span-4 bg-slate-900/60 p-3 rounded border border-slate-800 flex flex-col justify-between text-slate-500">
                          <div className="space-y-2">
                            <FileText className="w-8 h-8 text-cyan-500/80 mx-auto" />
                            <div className="text-[9px] text-center font-bold text-slate-400">{docFileSelected}</div>
                          </div>
                          {isExtracting ? (
                            <div className="text-[9px] text-center text-cyan-400 animate-pulse uppercase tracking-wider">
                              Analyzing Stems...
                            </div>
                          ) : (
                            <div className="text-[8px] text-slate-600 leading-snug">
                              --- OCR PARSING ---<br />
                              Invoice: 24,000kg cocoa beans. Trade Finance Route: Lagos to Accra.
                            </div>
                          )}
                        </div>

                        {/* Extracted JSON schema result (8 cols) */}
                        <div className="sm:col-span-8 bg-slate-900/40 p-3 rounded border border-slate-800/80 relative">
                          <span className="absolute top-2 right-2 text-[9px] text-emerald-400 font-bold bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-900">
                            Pydantic Validated
                          </span>
                          <div className="text-[10px] text-slate-400 overflow-y-auto max-h-36 scrollbar-thin">
                            {isExtracting ? (
                              <div className="flex flex-col space-y-2 py-4">
                                <div className="h-2 bg-slate-800 rounded animate-pulse w-3/4"></div>
                                <div className="h-2 bg-slate-800 rounded animate-pulse w-1/2"></div>
                                <div className="h-2 bg-slate-800 rounded animate-pulse w-5/6"></div>
                              </div>
                            ) : (
                              <pre className="text-cyan-300">
                                {JSON.stringify(extractedJson, null, 2)}
                              </pre>
                            )}
                          </div>
                        </div>

                      </div>
                    </div>
                  )}

                </div>

                {/* Technical Footnote info about system architecture */}
                <div className="bg-slate-900/30 border-t border-slate-900 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-slate-500 z-10">
                  <div className="flex items-center gap-1">
                    <Code className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Model: {proj.stack[0]} + {proj.stack[2] || "Backend Services"}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Cpu className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                    <span>Validated In-Browser Simulator</span>
                  </div>
                </div>

              </div>

            </div>
          );
        })}

      </div>
    </section>
  );
}
