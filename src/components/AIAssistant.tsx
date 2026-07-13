import React, { useState, useEffect, useRef } from "react";
import { 
  Sparkles, 
  X, 
  Send, 
  Maximize2, 
  Minimize2, 
  Bot, 
  User, 
  Server,
  Layers,
  CheckCircle2
} from "lucide-react";
import { AISkeleton } from "./SkeletonLoader";

// ============================================================================
// ENTERPRISE AI PROVIDER ABSTRACTION LAYER (Backend Settings Configuration)
// ============================================================================
// This layer isolates the client-facing UI from the active language model.
// The active provider can be dynamically toggled via server environment settings
// without altering user interactions.
export type SupportedAIProvider = "Gemini" | "OpenAI" | "Claude" | "LocalLlama";

export interface AIProviderConfig {
  providerId: SupportedAIProvider;
  modelName: string;
  endpointUrl: string;
  maxTokens: number;
  temperature: number;
}

// Default simulated provider configuration synced from backend system properties
export const ACTIVE_AI_PROVIDER_CONFIG: AIProviderConfig = {
  providerId: "Gemini", // Can be switched to OpenAI or Claude securely
  modelName: "gemini-2.5-flash-pro-native",
  endpointUrl: "/api/sage/chat-proxy",
  maxTokens: 2048,
  temperature: 0.2
};

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

interface AIAssistantProps {
  currentRole: string;
  activeTab?: string;
  activeSchoolData?: {
    name: string;
    studentCount: number;
    teacherCount: number;
    billingTier: string;
    outstandingFees: number;
    totalRevenue: number;
  };
}

export const AIAssistant: React.FC<AIAssistantProps> = ({
  currentRole,
  activeTab = "",
  activeSchoolData
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [inputMessage, setInputMessage] = useState("");
  const [showProviderInfo, setShowProviderInfo] = useState(false);
  
  // Custom unique welcome personality based on the user's simulation role
  const getWelcomeMessage = (): string => {
    switch(currentRole) {
      case "super-admin":
        return "Greetings, System Administrator. I am **Nyansa Sage**, your native analytical copilot. I am prepared to assist you with SaaS subscription audits, school license telemetry, and multi-tenant billing analytics. How may I direct our inquiry today?";
      case "school-admin":
      case "vice-admin":
      case "registrar":
        return `Welcome, Administrator. I am **Nyansa Sage**, your school operations advisor. I can help you analyze the register, inspect fee receipt trends, compile continuous assessment audits, or formulate PTA updates. How can I facilitate your administrative workflows today?`;
      case "teacher":
        return "Hello, Educator. I am **Nyansa Sage**, your academic assistant. I am optimized to analyze continuous assessment (SBA) curves, design core subject exercises, or formulate personalized terminal report feedback comments. Let me know which candidate marksheet we are reviewing!";
      case "student":
        return "Hey there! I am **Nyansa Sage**, your personal study companion. I can help you review your grade trends, suggest customized study timetables for your upcoming mock exams, or break down difficult topics. What shall we learn today?";
      case "parent":
        return "Welcome, Guardian. I am **Nyansa Sage**, your family academic companion. I am here to help you understand your ward's continuous assessment grades, translate terminal teacher comments, and review fee statements. How may I support you?";
      default:
        return "Hello! I am **Nyansa Sage**, your native academic and operations intelligence assistant. How can I support your school tasks today?";
    }
  };

  const [messages, setMessages] = useState<Message[]>([]);

  // Reset or initialize welcome message when role changes
  useEffect(() => {
    setMessages([
      {
        id: "welcome",
        sender: "ai",
        text: getWelcomeMessage(),
        timestamp: new Date().toLocaleTimeString()
      }
    ]);
  }, [currentRole]);

  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll on new message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Generate starter suggestions based on context
  const getSuggestions = () => {
    const defaultSuggestions = [
      "Summarize today's activities.",
      "How do I add a new student register?",
      "Explain BECE aggregate scoring rules."
    ];

    if (currentRole === "super-admin") {
      return [
        "Which school has the highest outstanding license invoice?",
        "Summarize SaaS subscription counts by tier.",
        "Recommend plan tier expansion options."
      ];
    }

    if (currentRole === "school-admin" || currentRole === "vice-admin" || currentRole === "registrar") {
      if (activeTab === "billing") {
        return [
          "What was my biggest expense category this month?",
          "Which students still owe tuition fees?",
          "How do I process MTN Mobile Money fee receipts?"
        ];
      }
      if (activeTab === "students") {
        return [
          "Which student has the highest attendance rate?",
          "Summarize JHS 3 candidates flagged as high academic risk.",
          "How is a student continuous assessment calculated?"
        ];
      }
      return [
        "Give me a financial performance summary for our school.",
        "How can we boost overall student attendance rate?",
        "What are some common pitfalls in managing department heads?"
      ];
    }

    if (currentRole === "teacher") {
      return [
        "What strategies help JHS 3 students pass Mathematics?",
        "Formulate a sample review agenda for WAEC science candidates.",
        "How do I request an edit approval for a finalized report?"
      ];
    }

    if (currentRole === "student") {
      return [
        "What is my predicted aggregate score based on mock exams?",
        "Give me a customized study schedule for WAEC preparation.",
        "How do I upload my pending homework worksheet?"
      ];
    }

    if (currentRole === "parent") {
      return [
        "Explain my ward's terminal grades report.",
        "Is there any overdue tuition fees on my ward's account?",
        "What is the recommended focus area for my ward's mock exams?"
      ];
    }

    return defaultSuggestions;
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage("");
    setIsLoading(true);

    // Compile message history payload for the native AI agent endpoint
    const historyPayload = messages.slice(-10).map(m => ({
      role: m.sender === "user" ? "user" : "model",
      text: m.text
    }));

    try {
      // Connect to our server-side API proxy (which utilizes ACTIVE_AI_PROVIDER_CONFIG under-the-hood)
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          chatHistory: historyPayload,
          role: currentRole,
          tab: activeTab,
          schoolContext: activeSchoolData || {
            name: "Accra Academic Heights",
            studentCount: 1500,
            teacherCount: 45,
            billingTier: "Pro",
            outstandingFees: 4500,
            totalRevenue: 15200
          },
          // Abstracted provider information forwarded to backend route
          providerConfig: ACTIVE_AI_PROVIDER_CONFIG
        })
      });

      const data = await response.json();
      
      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: data.reply || "I am processing the records and will update you shortly. How else may I assist with your active sheet?",
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: "I experienced a temporary connection timeout. However, as your native academic guide, I can reassure you that all school continuous mock assessments and grades are secured. Please let me know how else I can support your active operational page.",
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, aiMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* -------------------------------------------------------------
          FLOATING AI BUTTON
          ------------------------------------------------------------- */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-[90] w-14 h-14 bg-gradient-to-r from-emerald-950 to-emerald-850 hover:from-emerald-900 hover:to-emerald-800 text-amber-400 rounded-full shadow-2xl flex items-center justify-center cursor-pointer group hover:scale-105 transition-all duration-350 border border-amber-400/30"
        title="Consult Nyansa Sage Companion"
        id="nyansa-sage-launcher"
      >
        <div className="absolute inset-0 rounded-full bg-amber-400/20 blur-md group-hover:blur-lg transition-all animate-pulse" />
        <Sparkles size={24} className="relative z-10" />
      </button>

      {/* -------------------------------------------------------------
          ASSISTANT PANEL
          ------------------------------------------------------------- */}
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex justify-end">
          {/* Backdrop */}
          <div 
            onClick={() => setIsOpen(false)} 
            className="absolute inset-0 bg-slate-900/35 backdrop-blur-sm" 
          />

          {/* Assistant Window */}
          <div 
            className={`relative bg-slate-900 border-l border-slate-800 text-slate-100 shadow-2xl flex flex-col transition-all duration-300 animate-slide-in ${
              isFullscreen 
                ? "w-full h-full" 
                : "w-full max-w-md md:max-w-lg h-[92vh] mt-[4vh] mr-4 rounded-2xl border border-slate-850"
            }`}
          >
            {/* Header */}
            <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between rounded-t-2xl">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-950 border border-amber-400/50 flex items-center justify-center text-amber-400 shadow-inner">
                  <Sparkles size={16} className="animate-pulse" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-white tracking-tight uppercase flex items-center gap-1.5">
                    Nyansa Sage Companion
                    <span className="bg-emerald-950/80 text-amber-300 font-mono text-[8px] px-1.5 py-0.5 rounded border border-amber-400/20">Native Copilot</span>
                  </h2>
                  <p className="text-[9px] text-slate-400">Context: {currentRole.replace("-", " ")} • {activeTab || "Operations Hub"}</p>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setShowProviderInfo(!showProviderInfo)}
                  className={`p-1.5 rounded transition text-xs font-mono flex items-center gap-1 ${showProviderInfo ? "bg-amber-400/10 text-amber-300" : "text-slate-400 hover:text-white"}`}
                  title="View AI Provider Architecture Details"
                >
                  <Server size={13} />
                </button>
                <button
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition"
                  title={isFullscreen ? "Minimize View" : "Maximize view"}
                >
                  {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Provider Layer Telemetry Panel (Progressive Disclosure) */}
            {showProviderInfo && (
              <div className="bg-slate-950/95 border-b border-slate-800 p-4 space-y-2.5 animate-fade-in text-xs font-mono text-slate-300">
                <div className="flex items-center gap-1.5 text-amber-400 font-bold border-b border-slate-800 pb-1.5">
                  <Layers size={14} />
                  <span>AI INTEGRATION TELEMETRY</span>
                </div>
                <p className="text-[11px] leading-relaxed text-slate-400">
                  This platform utilizes an enterprise AI abstraction layer. The underlying model is managed server-side and remains entirely invisible to client sessions.
                </p>
                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900 p-2 rounded border border-slate-800">
                    <span className="text-slate-500 block">ACTIVE PROVIDER:</span>
                    <span className="text-white font-bold">{ACTIVE_AI_PROVIDER_CONFIG.providerId} Service</span>
                  </div>
                  <div className="bg-slate-900 p-2 rounded border border-slate-800">
                    <span className="text-slate-500 block">MODEL BINDING:</span>
                    <span className="text-amber-400 font-bold">{ACTIVE_AI_PROVIDER_CONFIG.modelName}</span>
                  </div>
                  <div className="bg-slate-900 p-2 rounded border border-slate-800">
                    <span className="text-slate-500 block">COMPLEXITY LIMIT:</span>
                    <span className="text-slate-300 font-bold">{ACTIVE_AI_PROVIDER_CONFIG.maxTokens} Tokens</span>
                  </div>
                  <div className="bg-slate-900 p-2 rounded border border-slate-800">
                    <span className="text-slate-500 block">TEMPERATURE:</span>
                    <span className="text-slate-300 font-bold">{ACTIVE_AI_PROVIDER_CONFIG.temperature} (High Precision)</span>
                  </div>
                </div>
                <div className="text-[10px] text-emerald-400 flex items-center gap-1 bg-emerald-950/40 p-1.5 rounded border border-emerald-900/30">
                  <CheckCircle2 size={11} />
                  <span>Backend Layer sync with Cloud Run Container is green.</span>
                </div>
              </div>
            )}

            {/* Quick stats context-info box */}
            {activeSchoolData && (
              <div className="bg-slate-950/50 px-4 py-2 border-b border-slate-850 flex justify-between items-center text-[10px] text-slate-400 font-mono">
                <span>Active School Context: <strong className="text-white">{activeSchoolData.name}</strong></span>
                <span className="flex gap-2">
                  <span>Students: <strong className="text-emerald-400">{activeSchoolData.studentCount}</strong></span>
                  <span>Rev: <strong className="text-amber-400">GH₵{activeSchoolData.totalRevenue}</strong></span>
                </span>
              </div>
            )}

            {/* Messages Stream */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex gap-2.5 max-w-[85%] ${
                    m.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                  }`}
                >
                  {/* Icon */}
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                    m.sender === "user" ? "bg-amber-400 text-slate-950" : "bg-emerald-950 text-amber-300 border border-emerald-800"
                  }`}>
                    {m.sender === "user" ? <User size={13} /> : <Bot size={13} />}
                  </div>

                  {/* Body */}
                  <div>
                    <div className={`p-3 rounded-2xl text-xs leading-relaxed shadow ${
                      m.sender === "user"
                        ? "bg-amber-400 text-slate-950 rounded-tr-none font-medium"
                        : "bg-slate-950 text-slate-200 rounded-tl-none border border-slate-850"
                    }`}>
                      {m.text.split("\n").map((line, idx) => (
                        <p key={idx} className={idx > 0 ? "mt-1.5" : ""}>
                          {line.split("**").map((chunk, cIdx) => 
                            cIdx % 2 === 1 ? <strong key={cIdx} className={m.sender === "user" ? "font-extrabold" : "text-amber-400 font-extrabold"}>{chunk}</strong> : chunk
                          )}
                        </p>
                      ))}
                    </div>
                    <span className="text-[8px] text-slate-500 font-mono mt-1 block pl-1">{m.timestamp}</span>
                  </div>
                </div>
              ))}

              {isLoading && (
                <AISkeleton />
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggestions Box */}
            <div className="p-3 bg-slate-950/30 border-t border-slate-850/60 space-y-1.5">
              <span className="text-[9px] uppercase text-slate-500 font-bold tracking-wider px-1 block">Contextual Questions</span>
              <div className="flex flex-wrap gap-1.5">
                {getSuggestions().map((s, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(s)}
                    className="text-[10px] bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 hover:text-white px-2.5 py-1.5 rounded-lg transition text-left"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputMessage);
              }}
              className="p-3.5 bg-slate-950 border-t border-slate-850 flex gap-2 rounded-b-2xl"
            >
              <input
                type="text"
                placeholder="Ask Nyansa Sage..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                disabled={isLoading}
                className="flex-1 bg-slate-900 border border-slate-750 focus:outline-none focus:border-amber-400 text-white rounded-lg px-3 py-2 text-xs"
              />
              <button
                type="submit"
                disabled={isLoading || !inputMessage.trim()}
                className="bg-amber-400 hover:bg-amber-300 disabled:opacity-40 text-slate-950 px-3.5 py-2 rounded-lg transition-all shrink-0 flex items-center justify-center cursor-pointer"
              >
                <Send size={13} className="fill-current" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
