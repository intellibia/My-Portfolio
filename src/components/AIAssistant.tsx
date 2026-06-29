import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Sparkles, User, Brain, AlertTriangle, ArrowRight } from "lucide-react";

interface Message {
  role: "user" | "model";
  content: string;
}

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AIAssistant({ isOpen, onClose }: AIAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content: "Hello! I am Chinonso's AI Double, trained on his official resume and architectural designs. Feel free to ask me anything about his technical projects, full-stack experience, or availability!"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  if (!isOpen) return null;

  const quickPrompts = [
    { label: "What is Chinonso's tech stack?", text: "What is Chinonso's main tech stack and languages?" },
    { label: "Tell me about Rights Cloud.", text: "Can you explain the architecture and tech behind Rights Cloud?" },
    { label: "Is he open to remote roles?", text: "What type of senior roles is Chinonso looking for and is he available?" },
    { label: "Show fintech experience.", text: "Does Chinonso have payment or fintech experience? Detail EscrowFada." }
  ];

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setError(null);
    const userMessage: Message = { role: "user", content: textToSend };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: [...messages, userMessage]
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to communicate with AI Assistant.");
      }

      setMessages(prev => [...prev, { role: "model", content: data.reply }]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Simple formatter to convert markdown lists and bold text into neat JSX elements
  const formatMessageText = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, lineIdx) => {
      let content: React.ReactNode = line;

      // Handle bullet lists
      const bulletMatch = line.match(/^(\s*[-*+]\s+)(.*)/);
      const isBullet = !!bulletMatch;
      let textToProcess = isBullet ? bulletMatch[2] : line;

      // Format bold text (**text**)
      const boldRegex = /\*\*(.*?)\*\*/g;
      const parts = [];
      let lastIndex = 0;
      let match;

      while ((match = boldRegex.exec(textToProcess)) !== null) {
        const matchIndex = match.index;
        if (matchIndex > lastIndex) {
          parts.push(textToProcess.substring(lastIndex, matchIndex));
        }
        parts.push(
          <strong key={matchIndex} className="font-bold text-cyan-200">
            {match[1]}
          </strong>
        );
        lastIndex = boldRegex.lastIndex;
      }

      if (lastIndex < textToProcess.length) {
        parts.push(textToProcess.substring(lastIndex));
      }

      content = parts.length > 0 ? parts : textToProcess;

      if (isBullet) {
        return (
          <div key={lineIdx} className="flex items-start gap-2 pl-3 my-1">
            <span className="text-cyan-400 mt-1 select-none">•</span>
            <span className="text-xs sm:text-sm leading-relaxed text-slate-300">{content}</span>
          </div>
        );
      }

      return (
        <p key={lineIdx} className="text-xs sm:text-sm leading-relaxed text-slate-300 min-h-[1.2rem]">
          {content}
        </p>
      );
    });
  };

  return (
    <div
      id="ai-assistant-drawer"
      className="fixed inset-y-0 right-0 z-50 w-full sm:w-[480px] bg-slate-950 border-l border-slate-900 shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300"
    >
      {/* Header */}
      <div className="px-5 py-4 bg-slate-900/60 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-cyan-600 rounded-lg text-white">
            <Brain className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display text-sm font-bold tracking-wide text-white uppercase flex items-center gap-1.5">
              Chinonso's AI Double
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            </h3>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">
              Recruiter & Career Agent
            </span>
          </div>
        </div>
        <button
          id="ai-assistant-close-btn"
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages area */}
      <div className="flex-grow overflow-y-auto p-5 space-y-5 bg-gradient-to-b from-slate-950 to-slate-900/40">
        
        {messages.map((msg, idx) => {
          const isUser = msg.role === "user";
          return (
            <div
              key={idx}
              id={`chat-msg-${idx}`}
              className={`flex items-start gap-3 max-w-[88%] ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"}`}
            >
              {/* Avatar */}
              <div className={`p-2 rounded-lg shrink-0 ${isUser ? "bg-cyan-500/10 text-cyan-400" : "bg-slate-900 border border-slate-800 text-slate-400"}`}>
                {isUser ? <User className="w-4 h-4" /> : <Brain className="w-4 h-4" />}
              </div>

              {/* Bubble Body */}
              <div className={`p-3.5 rounded-xl space-y-1.5 ${
                isUser 
                  ? "bg-cyan-950/40 border border-cyan-800/40 text-slate-100" 
                  : "bg-slate-900/80 border border-slate-850 text-slate-300"
              }`}>
                {formatMessageText(msg.content)}
              </div>
            </div>
          );
        })}

        {/* Loading Spinner */}
        {isLoading && (
          <div className="flex items-start gap-3 max-w-[85%] mr-auto">
            <div className="p-2 rounded-lg shrink-0 bg-slate-900 border border-slate-800 text-slate-400">
              <Brain className="w-4 h-4 animate-bounce" />
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-850 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></span>
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse delay-75"></span>
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse delay-150"></span>
            </div>
          </div>
        )}

        {/* Error Flag */}
        {error && (
          <div className="p-3.5 rounded-xl bg-red-950/20 border border-red-900/40 text-red-300 text-xs flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
            <div>
              <p className="font-bold">Execution Interrupted</p>
              <p className="mt-1 text-slate-400">{error}</p>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick suggestions block (Only shown when not loading & chat history is short) */}
      {messages.length <= 2 && !isLoading && (
        <div className="px-5 py-3 bg-slate-950 border-t border-slate-900/80 space-y-2">
          <span className="text-[9px] font-mono tracking-widest text-slate-500 uppercase block">
            Suggested Recruit Queries
          </span>
          <div className="flex flex-wrap gap-1.5">
            {quickPrompts.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(chip.text)}
                className="text-left px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-800 text-[11px] text-slate-300 hover:text-cyan-300 font-mono transition-all select-none cursor-pointer"
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Form Footer */}
      <div className="p-4 bg-slate-900/50 border-t border-slate-900">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            placeholder="Ask about skills, work history, availability..."
            className="flex-grow px-3.5 py-2.5 bg-slate-950 border border-slate-800 focus:border-cyan-500/50 rounded-xl text-xs sm:text-sm text-white focus:outline-none placeholder-slate-500 disabled:opacity-50 font-mono"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="p-2.5 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white rounded-xl transition-all cursor-pointer"
          >
            <Send className="w-4.5 h-4.5" />
          </button>
        </form>
        <div className="mt-2 text-center text-[10px] text-slate-500 font-mono flex items-center justify-center gap-1">
          <span>Powered by Gemini 3.5 Flash</span>
          <span>•</span>
          <a href="mailto:chinonsougwonna@gmail.com" className="text-cyan-400 hover:underline">chinonsougwonna@gmail.com</a>
        </div>
      </div>
    </div>
  );
}
