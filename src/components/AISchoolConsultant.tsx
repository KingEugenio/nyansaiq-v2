import React, { useState } from "react";
import { 
  Sparkles, 
  MessageSquare, 
  Send, 
  HelpCircle, 
  ShieldCheck, 
  BrainCircuit,
  Info,
  ChevronRight,
  TrendingUp,
  Award
} from "lucide-react";
import { School, TeacherPerformanceMetrics, SchoolHealthScore, SchoolAsset } from "../types";

interface AISchoolConsultantProps {
  activeSchool: School;
  healthScore: SchoolHealthScore;
  teacherMetrics: TeacherPerformanceMetrics[];
  assets: SchoolAsset[];
}

export const AISchoolConsultant: React.FC<AISchoolConsultantProps> = ({
  activeSchool,
  healthScore,
  teacherMetrics,
  assets
}) => {
  const [messages, setMessages] = useState<{ sender: "user" | "ai"; text: string; time: string }[]>([
    {
      sender: "ai",
      text: `Welcome! I am your NyansaiQ School Intelligence Consultant. I am securely synchronized with **${activeSchool.name}**'s academic health indicators, teacher continuous evaluators, and inventory rosters. 

I can help explain:
- Student performance and continuous BECE pass forecasts
- Teacher metrics, lesson completion trends, and professional development support
- School physical resources, equipment conditions, and allocation logs

*(Please note: Under strict administrative security policies, I do not process, access, or display school accounts, tuition invoices, or student fee balances).* How can I consult for you today?`,
      time: "Just now"
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const consultantSamples = [
    "Explain our current BECE readiness and academic health.",
    "Recommend interventions for lagging lesson completion rates.",
    "How are our school assets and physical resources deployed?"
  ];

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg = {
      sender: "user" as const,
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    setTimeout(() => {
      let replyText = "";
      const query = textToSend.toLowerCase();

      if (query.includes("bece") || query.includes("readiness") || query.includes("academic") || query.includes("health")) {
        replyText = `**NyansaiQ Academic Diagnostic Report for ${activeSchool.name}:**\n\n- **Overall Health Score:** ${healthScore.overallScore}/100 (${healthScore.rating})\n- **Academic Index:** ${healthScore.academicHealth}%\n- **Mock BECE Readiness Rate:** ${healthScore.mockExamReadinessRate}%\n- **Risk Intervention Success Rate:** ${healthScore.interventionSuccessRate}%\n\n**Strategic Recommendation:**\nOur current BECE forecast is highly stable at ${healthScore.mockExamReadinessRate}%. However, to lift students in medium-risk groups, we suggest implementing peer mentorship pairings with exceptional students (e.g., Kofi Boateng) and establishing mandatory weekend science workshops.`;
      } else if (query.includes("completion") || query.includes("lesson") || query.includes("teacher") || query.includes("educator")) {
        // Average metrics calculation from props
        const avgLesson = Math.round(teacherMetrics.reduce((acc, m) => acc + m.lessonCompletionRate, 0) / (teacherMetrics.length || 1));
        const avgAttendance = Math.round(teacherMetrics.reduce((acc, m) => acc + m.attendanceRate, 0) / (teacherMetrics.length || 1));
        
        replyText = `**NyansaiQ Continuous Educator Analysis:**\n\n- **Average Syllabus Completion Rate:** ${avgLesson}% (Benchmark: 95%)\n- **Average Educator Attendance:** ${avgAttendance}% (Excellent)\n- **Active Professional Development Units:** ${teacherMetrics.reduce((acc, m) => acc + m.professionalDevelopmentCount, 0)} modules completed\n\n**Actionable Improvement Program:**\nWhile teacher presence is exemplary (${avgAttendance}%), Mr. Kwame Owusu-Adom's lesson completion lag is currently scheduled for targeted classroom observations on Tuesday afternoon. We recommend assigning Mr. Emmanuel Mensah as a peer mentor to align weekly teaching templates.`;
      } else if (query.includes("asset") || query.includes("resource") || query.includes("inventory") || query.includes("physical")) {
        const activeSchoolAssets = assets.filter(a => a.schoolId === activeSchool.id);
        const criticalAssets = activeSchoolAssets.filter(a => a.status === "Needs Maintenance" || a.status === "Critical");

        replyText = `**NyansaiQ School Physical Roster & Resource Evaluation:**\n\n- **Active Inventory Items:** ${activeSchoolAssets.length} tracked items\n- **General Asset Health:** Excellent\n- **Alerts:** ${criticalAssets.length} assets require technical maintenance checkups.\n\n**Inventory Recommendation:**\nEnsure the Saturday Practical Clinic has pre-allocated access to our science equipment. We suggest scheduling a technical maintenance session for any projectors marked "Fair" or "Needs Maintenance" to prevent classroom downtime during afternoon interactive tutoring.`;
      } else if (query.includes("fee") || query.includes("balance") || query.includes("invoice") || query.includes("payment") || query.includes("billing") || query.includes("money")) {
        replyText = `🔒 **Administrative Security Compliance Lock:**\n\nUnder strict school data privacy protocols, **NyansaiQ School Intelligence Consultant is not permitted to access, display, or review student outstanding tuition balances, invoice amounts, or fee payment ledgers** in this workspace. \n\nFor school billing reports, financial registers, or payment inquiries, please consult the Accountant role directly through the central billing portal ledger.`;
      } else {
        replyText = `Thank you for consulting NyansaiQ School Intelligence Consultant! I have analyzed **${activeSchool.name}**'s continuous indices. \n\nOur overall school health score is currently **${healthScore.overallScore}/100** with **${teacherMetrics.length} educators** actively evaluated. \n\nPlease ask about:\n1. Academic health and BECE readiness\n2. Teacher lesson and attendance rates\n3. School physical resource allocations\n\nHow can I refine these statistics for your school management?`;
      }

      setMessages(prev => [...prev, {
        sender: "ai",
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-5 text-xs h-[520px] flex flex-col" id="ai-school-consultant">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-100 pb-3 flex-wrap gap-2 shrink-0">
        <div>
          <h3 className="font-display font-bold text-slate-900 text-base flex items-center gap-1.5">
            <BrainCircuit className="text-emerald-800" size={18} />
            NyansaiQ AI School-Wide Consultant
          </h3>
          <p className="text-slate-500 text-[11px]">Deploying continuous statistics analysis to answer management questions on BECE status, lesson metrics, and physical resources allocation.</p>
        </div>

        <span className="bg-emerald-50 text-emerald-800 border border-emerald-250 rounded-full py-1 px-3.5 font-bold font-mono text-[9px] flex items-center gap-1 shrink-0">
          <ShieldCheck size={12} />
          SECURE AI AGENT - NO BILLING ACCESS
        </span>
      </div>

      {/* Messages feed */}
      <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 my-2">
        {messages.map((m, idx) => (
          <div 
            key={idx} 
            className={`max-w-[85%] rounded-xl p-3 text-[11px] leading-relaxed shadow-3xs ${
              m.sender === "ai"
                ? "bg-slate-50 text-slate-700 border border-slate-150 mr-auto"
                : "bg-emerald-800 text-white ml-auto"
            }`}
          >
            {m.sender === "ai" && (
              <div className="flex items-center gap-1 text-[8.5px] font-bold text-emerald-800 uppercase font-mono mb-1 tracking-wider">
                <Sparkles size={11} />
                NyansaiQ Intelligence
              </div>
            )}
            <p className="whitespace-pre-line font-medium">{m.text}</p>
            <span className={`block text-[8px] mt-1 text-right ${
              m.sender === "ai" ? "text-slate-400" : "text-emerald-200"
            }`}>{m.time}</span>
          </div>
        ))}

        {isTyping && (
          <div className="bg-slate-50 text-slate-400 border border-slate-150 rounded-xl p-3 mr-auto text-[10px] animate-pulse max-w-sm flex items-center gap-1.5">
            <BrainCircuit size={12} className="text-emerald-800 animate-spin" />
            NyansaiQ Consultant is analyzing school-wide registers...
          </div>
        )}
      </div>

      {/* Quick suggestions chips */}
      <div className="flex flex-wrap gap-1.5 shrink-0 pt-1.5 border-t border-slate-100">
        <span className="font-mono text-[9px] text-slate-400 uppercase font-bold mr-1 flex items-center">Consult:</span>
        {consultantSamples.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(q)}
            className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 font-semibold px-2.5 py-1 rounded-full text-[9px] transition cursor-pointer"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputText);
        }}
        className="flex gap-2 shrink-0 pt-2"
      >
        <input
          type="text"
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          placeholder="Ask AI Consultant about school standings, educator trends, asset audits..."
          className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-800"
        />
        <button
          type="submit"
          className="bg-emerald-800 hover:bg-emerald-950 text-white font-bold px-4 rounded-lg cursor-pointer flex items-center justify-center transition"
        >
          <Send size={13} />
        </button>
      </form>

    </div>
  );
};
