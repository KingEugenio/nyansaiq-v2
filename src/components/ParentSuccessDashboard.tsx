import React, { useState } from "react";
import { 
  Heart, 
  Sparkles, 
  BookOpen, 
  Calendar, 
  MessageCircle, 
  Send, 
  Award, 
  TrendingUp, 
  Clock, 
  Activity, 
  FileDown,
  User,
  AlertTriangle,
  Lightbulb,
  CornerDownRight
} from "lucide-react";
import { Student, StudentIntervention } from "../types";

interface ParentSuccessDashboardProps {
  student: Student;
  intervention?: StudentIntervention;
}

export const ParentSuccessDashboard: React.FC<ParentSuccessDashboardProps> = ({
  student,
  intervention
}) => {
  const [messages, setMessages] = useState<{ sender: "parent" | "ai"; text: string; time: string }[]>([
    { 
      sender: "ai", 
      text: `Hello! I am NyansaiQ parent assistant. I can analyze ${student.name}'s continuous assessments and suggest custom home-study routines or answer study questions. (Please note: I do not manage billing or financial accounts). How can I assist you today?`, 
      time: "Just now" 
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const sampleQuestions = [
    `How can I help ${student.name.split(" ")[0]} improve in Mathematics?`,
    `What is a good evening home study routine?`,
    `Tell me about ${student.name.split(" ")[0]}'s overall academic trend.`
  ];

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const newMsg = {
      sender: "parent" as const,
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMsg]);
    setInputText("");
    setIsTyping(true);

    // AI customized responses mimicking an educational consultant
    setTimeout(() => {
      let replyText = "";
      const query = textToSend.toLowerCase();

      if (query.includes("mathematics") || query.includes("math")) {
        replyText = `Based on continuous diagnostic assessments, ${student.name.split(" ")[0]} shows moderate retention in geometry but struggles with fractions and algebraic ratios. \n\n**Actionable Suggested Home Routine:**\n1. Use physical models (such as division circles or ruler segments) during evening studies.\n2. Dedicate exactly 20 minutes on Tuesday and Thursday evenings specifically to timed fractions worksheets.\n3. Celebrate incremental completion (e.g., getting 3 correct in a row) to build confidence.`;
      } else if (query.includes("routine") || query.includes("study")) {
        replyText = `Here is a custom-crafted home study routine designed for ${student.name.split(" ")[0]}'s learning pattern:\n\n*   **15:30 - 16:30**: Active rest & healthy snack upon returning from school.\n*   **16:30 - 17:15**: Focused continuous assessment review. Start with the most difficult subject of the day (e.g. Mathematics or Integrated Science).\n*   **17:15 - 17:30**: Brief stretch/water break.\n*   **17:30 - 18:15**: Active Reading Challenge (Reading aloud, summarising key paragraphs in English or Social Studies).\n*   **18:15**: Homework sign-off and folder organisation for the next school day.`;
      } else if (query.includes("trend") || query.includes("overall") || query.includes("performance")) {
        replyText = `${student.name.split(" ")[0]} is on an upward academic trajectory! Over the past 30 days, continuous test participation has risen to 92%. The predicted WAEC BECE Aggregate is currently **Aggregate ${student.predictedAggregate || 14}**, representing a strong pass standing. To lock in this performance, we recommend sustaining the Saturday Science & Math Practical Clinic attendance.`;
      } else {
        replyText = `Thank you for your question about ${student.name.split(" ")[0]}'s academics! I recommend scheduling a specific review of the daily homework logs and dedicating 15 minutes of evening reading. For specific continuous syllabus adjustments, Mr. Emmanuel Mensah (Class Tutor) is available during Friday office hours.`;
      }

      setMessages(prev => [...prev, {
        sender: "ai",
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setIsTyping(false);
    }, 1200);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-6 text-xs" id="parent-success-dashboard">
      
      {/* Header Banner */}
      <div className="flex justify-between items-center border-b border-slate-100 pb-3 flex-wrap gap-3">
        <div>
          <h3 className="font-display font-bold text-slate-900 text-base flex items-center gap-1.5">
            <Heart className="text-rose-600 fill-rose-600 animate-pulse" size={18} />
            Ward Continuous Success Dashboard
          </h3>
          <p className="text-slate-500 text-[11px]">Real-time academic growth diagnostics, home routine alignment, and conversational tutoring assistance for guardians.</p>
        </div>

        <button
          onClick={handlePrint}
          className="bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 font-bold py-1.5 px-3.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition text-[11px]"
        >
          <FileDown size={14} />
          Print Ward Performance Folder
        </button>
      </div>

      {/* CORE STATS PANELS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        {/* Academic Growth */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1">
          <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider block">Academic Growth</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-slate-800 font-extrabold text-lg">+12.4%</span>
            <span className="text-emerald-700 font-bold text-[9px] bg-emerald-50 px-1 py-0.2 rounded">↑ Term gain</span>
          </div>
          <p className="text-[9px] text-slate-400 leading-tight">Average improvements on continuous classroom quiz metrics.</p>
        </div>

        {/* Attendance */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1">
          <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider block">Classroom Presence</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-slate-800 font-extrabold text-lg">{student.attendancePercentage}%</span>
            <span className="text-indigo-700 font-bold text-[9px] bg-indigo-50 px-1 py-0.2 rounded">Satisfactory</span>
          </div>
          <p className="text-[9px] text-slate-400 leading-tight">Ghana standard school attendance threshold target: 90%+</p>
        </div>

        {/* Homework Completion */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1">
          <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider block">Homework Turnaround</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-slate-800 font-extrabold text-lg">92%</span>
            <span className="text-emerald-700 font-bold text-[9px] bg-emerald-50 px-1 py-0.2 rounded">Excellent</span>
          </div>
          <p className="text-[9px] text-slate-400 leading-tight">Assignments submitted on time and approved by class tutors.</p>
        </div>

        {/* Behavior */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1">
          <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider block">Behavioral Rating</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-slate-800 font-extrabold text-lg">{student.behavioralRating}</span>
            <span className="text-amber-700 font-bold text-[9px] bg-amber-50 px-1 py-0.2 rounded">Counselor Sync</span>
          </div>
          <p className="text-[9px] text-slate-400 leading-tight">Continuous classroom discipline ratings by teachers.</p>
        </div>
      </div>

      {/* DETAILED RESULTS & PREDICTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* WAEC Predictions & Suggestions */}
        <div className="lg:col-span-1 border border-slate-200 rounded-xl p-4 space-y-4 bg-slate-50/40">
          <h4 className="font-bold text-slate-900 text-xs uppercase font-mono tracking-wider flex items-center gap-1.5 border-b border-slate-150 pb-2">
            <Award className="text-amber-500" size={14} />
            WAEC BECE Predictive Standings
          </h4>

          <div className="bg-gradient-to-br from-emerald-800 to-emerald-950 text-white rounded-xl p-4 text-center space-y-1.5 shadow-xs relative overflow-hidden">
            <div className="absolute right-0 top-0 translate-x-3 -translate-y-3 w-16 h-16 bg-white/5 rounded-full"></div>
            <span className="text-[9px] font-mono uppercase tracking-widest text-emerald-300 block">Forecasted WAEC standing</span>
            <p className="font-mono text-2xl font-black">Aggregate {student.predictedAggregate || 14}</p>
            <p className="text-[10px] text-emerald-200 leading-snug">Based on continuous assessments and diagnostic exams. Expected WAEC Pass status: <strong className="text-white">Very Strong</strong></p>
          </div>

          {/* Actionable Suggestions list */}
          <div className="space-y-2.5">
            <span className="font-bold text-slate-800 uppercase tracking-wide text-[9px] font-mono flex items-center gap-1">
              <Lightbulb size={13} className="text-amber-500" />
              Actionable Suggested Home Routine:
            </span>

            <div className="space-y-2">
              <div className="flex items-start gap-1.5 bg-white p-2.5 border border-slate-200 rounded-lg">
                <CornerDownRight size={12} className="text-emerald-800 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-bold text-slate-800 block">Deploy 1-Hour Evening Study Blocks</span>
                  <p className="text-[9.5px] text-slate-400 leading-relaxed">Establish a distraction-free homework block between 16:30 and 17:30 daily. Review difficult tasks first.</p>
                </div>
              </div>

              <div className="flex items-start gap-1.5 bg-white p-2.5 border border-slate-200 rounded-lg">
                <CornerDownRight size={12} className="text-emerald-800 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-bold text-slate-800 block">Participate in Weekend Reading Challenge</span>
                  <p className="text-[9.5px] text-slate-400 leading-relaxed">Encourage 15 minutes of read-aloud practice on Saturday mornings. Ask them to write a 3-sentence summary afterward.</p>
                </div>
              </div>

              <div className="flex items-start gap-1.5 bg-white p-2.5 border border-slate-200 rounded-lg">
                <CornerDownRight size={12} className="text-emerald-800 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-bold text-slate-800 block">Attend Regional Science Practical Clinic</span>
                  <p className="text-[9.5px] text-slate-400 leading-relaxed">The regional Saturday Integrated Science practical session is scheduled for June 28 at the school library lab.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Parent Conversational Assistant */}
        <div className="lg:col-span-2 border border-slate-200 rounded-xl p-4 flex flex-col h-[400px] bg-white">
          <h4 className="font-bold text-slate-900 text-xs uppercase font-mono tracking-wider flex items-center gap-1.5 border-b border-slate-150 pb-2">
            <MessageCircle className="text-emerald-800" size={14} />
            NyansaiQ Home Guidance Coach (Secure AI)
          </h4>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto space-y-2.5 my-3 pr-1">
            {messages.map((m, idx) => (
              <div 
                key={idx} 
                className={`max-w-[85%] rounded-lg p-2.5 text-[10.5px] leading-relaxed ${
                  m.sender === "ai" 
                    ? "bg-slate-50 text-slate-700 border border-slate-150 mr-auto" 
                    : "bg-emerald-800 text-white ml-auto"
                }`}
              >
                <p className="whitespace-pre-line font-medium">{m.text}</p>
                <span className={`block text-[8px] mt-1 text-right ${
                  m.sender === "ai" ? "text-slate-400" : "text-emerald-300"
                }`}>{m.time}</span>
              </div>
            ))}
            {isTyping && (
              <div className="bg-slate-50 text-slate-400 border border-slate-150 rounded-lg p-2 mr-auto text-[9.5px] animate-pulse max-w-sm">
                NyansaiQ coach is analyzing assessments...
              </div>
            )}
          </div>

          {/* Quick suggestions chips */}
          <div className="flex flex-wrap gap-1.5 mb-2.5">
            {sampleQuestions.map((q, index) => (
              <button
                key={index}
                onClick={() => handleSendMessage(q)}
                className="bg-slate-50 border border-slate-200 hover:border-slate-350 text-slate-600 font-semibold px-2 py-1 rounded-full text-[9px] transition cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Message Input Form */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputText);
            }} 
            className="flex gap-2 border-t border-slate-150 pt-2.5"
          >
            <input
              type="text"
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              placeholder="Ask about home study guides, algebraic worksheets..."
              className="flex-1 bg-slate-50 border border-slate-200 rounded px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-800"
            />
            <button
              type="submit"
              className="bg-emerald-800 hover:bg-emerald-950 text-white p-2.5 rounded-lg flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Send size={13} />
            </button>
          </form>
        </div>

      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start gap-2.5">
        <span className="text-amber-600 text-sm font-bold">⚠️</span>
        <div className="text-amber-800 text-[10px] leading-relaxed">
          <strong>Secure AI Compliance:</strong> Academic and behavioral recommendations are derived solely from anonymous grading trends and local diagnostic indicators. <strong>Under no circumstances</strong> will this conversational portal render or transmit school outstanding billing invoice details, school tuition fee records, or other transactional financial ledgers.
        </div>
      </div>

    </div>
  );
};
