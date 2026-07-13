import React, { useState } from "react";
import { 
  ShieldAlert, 
  CheckCircle, 
  UserPlus, 
  FileSpreadsheet, 
  ArrowRight, 
  MessageSquare, 
  HelpCircle, 
  TrendingUp, 
  Calendar, 
  Filter, 
  CheckSquare, 
  FileDown, 
  Sparkles, 
  ChevronRight,
  UserCheck,
  Award
} from "lucide-react";
import { StudentIntervention, Student, Teacher } from "../types";

interface InterventionEngineProps {
  interventions: StudentIntervention[];
  students: Student[];
  teachers: Teacher[];
  schoolId: string;
  currentRole: string;
  onUpdateIntervention: (id: string, updates: Partial<StudentIntervention>) => void;
  onAddInterventionOutcome: (interventionId: string, outcome: { date: string; notes: string; status: any; recordedBy: string }) => void;
}

export const InterventionEngine: React.FC<InterventionEngineProps> = ({
  interventions,
  students,
  teachers,
  schoolId,
  currentRole,
  onUpdateIntervention,
  onAddInterventionOutcome
}) => {
  const [filterClass, setFilterClass] = useState<string>("All");
  const [filterRisk, setFilterRisk] = useState<string>("All");
  const [selectedIntId, setSelectedIntId] = useState<string | null>(interventions[0]?.id || null);

  // Form states for outcome entry
  const [newOutcomeNotes, setNewOutcomeNotes] = useState("");
  const [newOutcomeStatus, setNewOutcomeStatus] = useState<"Improving" | "Unchanged" | "Declining" | "Escalated">("Improving");

  // Form states for registrar assistance request
  const [assistanceNotes, setAssistanceNotes] = useState("");
  const [isAssistanceOpen, setIsAssistanceOpen] = useState(false);

  const selectedInt = interventions.find(i => i.id === selectedIntId);

  // Filter students based on risk & classes
  const filteredInterventions = interventions.filter(item => {
    if (item.schoolId !== schoolId) return false;
    if (filterClass !== "All" && item.grade !== filterClass) return false;
    if (filterRisk !== "All" && item.riskLevel !== filterRisk) return false;
    return true;
  });

  const handleAddOutcome = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedIntId || !newOutcomeNotes) return;

    const recordedBy = currentRole === "teacher" ? "Mr. Emmanuel Mensah" : "School Administrator";
    onAddInterventionOutcome(selectedIntId, {
      date: new Date().toISOString().split("T")[0],
      notes: newOutcomeNotes,
      status: newOutcomeStatus,
      recordedBy
    });

    // Update the main status of intervention based on outcome
    const targetInt = interventions.find(i => i.id === selectedIntId);
    if (targetInt) {
      const isFailed = newOutcomeStatus === "Escalated";
      onUpdateIntervention(selectedIntId, {
        status: isFailed ? "Failed-Escalated" : "Active"
      });
    }

    setNewOutcomeNotes("");
  };

  const handleRequestAssistance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedIntId || !assistanceNotes) return;

    onUpdateIntervention(selectedIntId, {
      administratorAssistanceRequested: true,
      assistanceRequestNotes: assistanceNotes
    });

    setAssistanceNotes("");
    setIsAssistanceOpen(false);
  };

  const handlePrintReport = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-6 text-xs" id="intervention-engine">
      <div className="flex justify-between items-center border-b border-slate-150 pb-3 flex-wrap gap-3">
        <div>
          <h3 className="font-display font-bold text-slate-900 text-base flex items-center gap-1.5">
            <Sparkles className="text-emerald-800" size={18} />
            AI continuous academic risk analysis & Intervention Suite
          </h3>
          <p className="text-slate-500 text-[11px]">Empowering educators with predictive BECE metrics, weak-area isolation, progress diagnostic timelines, and live outcome tracking logs.</p>
        </div>

        <button
          onClick={handlePrintReport}
          className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-1.5 px-3.5 rounded-lg flex items-center gap-1.5 shadow-sm cursor-pointer transition text-[11px]"
        >
          <FileDown size={14} />
          Export Continuous Diagnostic Report
        </button>
      </div>

      {/* FILTER CONTROLS */}
      <div className="bg-slate-50 border border-slate-150 rounded-xl p-3 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-1.5">
          <Filter size={14} className="text-slate-400" />
          <span className="font-bold text-slate-700 uppercase font-mono tracking-wider text-[10px]">Intervention Filter:</span>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 font-bold">Grade Level:</span>
            <select
              value={filterClass}
              onChange={e => setFilterClass(e.target.value)}
              className="bg-white border border-slate-200 rounded p-1"
            >
              <option value="All">All JHS Grades</option>
              <option value="JHS 1">JHS 1</option>
              <option value="JHS 2">JHS 2</option>
              <option value="JHS 3">JHS 3</option>
            </select>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 font-bold">Predicted Risk Level:</span>
            <select
              value={filterRisk}
              onChange={e => setFilterRisk(e.target.value)}
              className="bg-white border border-slate-200 rounded p-1"
            >
              <option value="All">All Risk Groups</option>
              <option value="Low">Low Risk Group</option>
              <option value="Medium">Medium Risk Group</option>
              <option value="High">High Risk Group</option>
              <option value="Critical">Critical Risk Group</option>
            </select>
          </div>
        </div>
      </div>

      {/* TWO-COLUMN DASHBOARD */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: AT-RISK STUDENTS FEED */}
        <div className="lg:col-span-4 border border-slate-200 rounded-xl overflow-hidden h-[540px] flex flex-col bg-white">
          <div className="bg-slate-50 px-4 py-3 border-b border-slate-200">
            <span className="font-bold font-mono text-[10px] text-slate-500 uppercase tracking-wider block">Risk Identification Roster</span>
          </div>

          <div className="divide-y divide-slate-150 overflow-y-auto flex-1">
            {filteredInterventions.length === 0 ? (
              <div className="p-8 text-center text-slate-400 font-medium">No continuous academic risk profiles identified under filters.</div>
            ) : (
              filteredInterventions.map(item => {
                const isSelected = item.id === selectedIntId;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedIntId(item.id);
                      setIsAssistanceOpen(false);
                    }}
                    className={`w-full text-left p-3.5 transition-all cursor-pointer block border-l-4 ${
                      isSelected 
                        ? "bg-emerald-50/70 border-emerald-800" 
                        : "border-transparent hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-bold text-slate-900 text-[11.5px] truncate max-w-[150px]">{item.studentName}</span>
                      <span className={`px-1.5 py-0.2 rounded font-mono font-bold text-[8.5px] uppercase tracking-wider ${
                        item.riskLevel === "High" ? "bg-rose-100 text-rose-800" :
                        item.riskLevel === "Medium" ? "bg-amber-100 text-amber-800" :
                        "bg-slate-100 text-slate-700"
                      }`}>
                        {item.riskLevel}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-slate-500 text-[9.5px]">
                      <span>Grade: <strong className="text-slate-700">{item.grade}</strong></span>
                      <span className="font-mono">BECE Prediction: <strong className="text-emerald-800 font-bold">Aggregate {item.predictedBECEAggregate}</strong></span>
                    </div>

                    {item.administratorAssistanceRequested && (
                      <span className="mt-1.5 inline-block bg-amber-50 text-amber-800 text-[8.5px] border border-amber-150 px-1.5 py-0.2 rounded font-bold">
                        ⚠️ Assistance Escalated to Head
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE DIAGNOSTIC SHEET */}
        <div className="lg:col-span-8 space-y-5">
          {selectedInt ? (
            <div className="border border-slate-200 rounded-xl p-5 space-y-5 shadow-3xs bg-white">
              
              {/* Header card info */}
              <div className="flex justify-between items-start border-b border-slate-100 pb-3 flex-wrap gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-display font-bold text-slate-900 text-sm">{selectedInt.studentName}</h4>
                    <span className="bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded font-bold text-[9px] font-mono">{selectedInt.grade} Profile</span>
                  </div>
                  <p className="text-slate-400 text-[10px] mt-0.5">Confidence rating of academic predictions: <strong className="text-slate-600 font-mono">{selectedInt.confidenceScore}% (Neural Match)</strong></p>
                </div>

                <div className="bg-emerald-50 text-emerald-900 font-bold p-2.5 rounded-lg border border-emerald-150 flex items-center gap-1.5 shadow-3xs">
                  <TrendingUp size={16} />
                  <div className="leading-tight">
                    <span className="text-[9px] text-emerald-800 uppercase font-mono block">Predicted BECE standing</span>
                    <span className="text-[11.5px] font-extrabold font-mono text-emerald-950">Aggregate {selectedInt.predictedBECEAggregate} (Good)</span>
                  </div>
                </div>
              </div>

              {/* Diagnosis Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1 bg-rose-50/50 border border-rose-100 p-3 rounded-xl">
                  <span className="font-bold text-rose-800 uppercase tracking-wide text-[9px] font-mono flex items-center gap-1">
                    ❌ Isolated Weak Areas (Continuous Assessments)
                  </span>
                  <div className="flex flex-wrap gap-1 pt-1.5">
                    {selectedInt.weakestSubjects.map(sub => (
                      <span key={sub} className="bg-rose-100 text-rose-800 font-bold px-2 py-0.5 rounded text-[10.5px]">
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1 bg-emerald-50/50 border border-emerald-100 p-3 rounded-xl">
                  <span className="font-bold text-emerald-800 uppercase tracking-wide text-[9px] font-mono flex items-center gap-1">
                    🌟 Isolated Strong Areas (WAEC Strengths)
                  </span>
                  <div className="flex flex-wrap gap-1 pt-1.5">
                    {selectedInt.strongestSubjects.map(sub => (
                      <span key={sub} className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded text-[10.5px]">
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Learning pattern description */}
              <div className="space-y-1 bg-slate-50 border border-slate-150 p-3 rounded-xl">
                <span className="font-bold text-slate-700 uppercase tracking-wide text-[9px] font-mono">Cognitive Learning Blueprint</span>
                <p className="text-slate-600 text-[10.5px] leading-relaxed pt-1 font-medium">{selectedInt.learningPattern}</p>
              </div>

              {/* Actions recommendations */}
              <div className="space-y-2">
                <span className="font-bold text-slate-800 uppercase tracking-wide text-[9.5px] font-mono flex items-center gap-1">
                  💡 Actionable AI Recommendations (Continuous Syllabus Recovery)
                </span>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {selectedInt.recommendedActions.map((act, index) => (
                    <li key={index} className="flex items-start gap-1.5 bg-slate-50/40 p-2 border border-slate-150 rounded-lg">
                      <ChevronRight size={13} className="text-emerald-800 shrink-0 mt-0.5" />
                      <span className="text-slate-600 font-medium leading-tight">{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* TIMELINE PREVIEW */}
              <div className="space-y-2 border-t border-slate-100 pt-3">
                <span className="font-bold text-slate-800 uppercase tracking-wide text-[9.5px] font-mono flex items-center gap-1">
                  📅 Structured 30-Day Recovery Timeline
                </span>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                  <div className="bg-slate-50 border border-slate-150 rounded-lg p-2.5">
                    <span className="font-bold text-slate-700 block">Weeks 1-2</span>
                    <p className="text-[9px] text-slate-500 leading-snug mt-1">{selectedInt.timeline.week1}</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-150 rounded-lg p-2.5">
                    <span className="font-bold text-slate-700 block">Week 3</span>
                    <p className="text-[9px] text-slate-500 leading-snug mt-1">{selectedInt.timeline.week2}</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-150 rounded-lg p-2.5">
                    <span className="font-bold text-slate-700 block">Week 4</span>
                    <p className="text-[9px] text-slate-500 leading-snug mt-1">{selectedInt.timeline.week3}</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-150 rounded-lg p-2.5">
                    <span className="font-bold text-slate-700 block">Check-In</span>
                    <p className="text-[9px] text-slate-500 leading-snug mt-1">{selectedInt.timeline.week4}</p>
                  </div>
                </div>
                <p className="text-emerald-800 text-[9.5px] font-bold bg-emerald-50 px-2.5 py-1.5 rounded-lg border border-emerald-150">
                  📈 Expected outcome: {selectedInt.timeline.expectedImprovement}
                </p>
              </div>

              {/* OUTCOMES LOGGING SYSTEM */}
              <div className="space-y-3 border-t border-slate-100 pt-3">
                <span className="font-bold text-slate-800 uppercase tracking-wide text-[9.5px] font-mono flex items-center gap-1">
                  📝 Continuous Intervention Outcome History logs
                </span>
                <div className="space-y-2 max-h-[140px] overflow-y-auto">
                  {selectedInt.outcomesHistory.map((oth, index) => (
                    <div key={oth.id || index} className="p-2.5 bg-slate-55 border border-slate-200 rounded-lg space-y-1 text-[10px]">
                      <div className="flex justify-between font-bold text-slate-700">
                        <span>Recorded by: <span className="text-emerald-800 font-extrabold">{oth.recordedBy}</span></span>
                        <span className="font-mono text-slate-400">{oth.date}</span>
                      </div>
                      <p className="text-slate-600 font-medium">{oth.notes}</p>
                      <div className="flex justify-between items-center text-[9px] pt-1 border-t border-slate-100">
                        <span className="font-bold uppercase tracking-wider text-[8px] font-mono">Outbound status:</span>
                        <span className={`px-1.5 rounded-full font-bold ${
                          oth.status === "Improving" ? "bg-emerald-50 text-emerald-700" :
                          oth.status === "Escalated" ? "bg-rose-100 text-rose-800" :
                          "bg-amber-100 text-amber-800"
                        }`}>
                          {oth.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Outcome Form */}
                <form onSubmit={handleAddOutcome} className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-3.5">
                  <div className="flex gap-4">
                    <div className="flex-1 space-y-1">
                      <label className="block font-bold text-slate-700">Educator Intervention Notes</label>
                      <input
                        type="text"
                        value={newOutcomeNotes}
                        onChange={e => setNewOutcomeNotes(e.target.value)}
                        placeholder="e.g. Kwame completed Algebra diagnostic quiz with +15% points growth."
                        className="w-full bg-white border border-slate-200 rounded p-1.5 focus:outline-none"
                        required
                      />
                    </div>
                    <div className="space-y-1 w-40">
                      <label className="block font-bold text-slate-700">Subsequent Status</label>
                      <select
                        value={newOutcomeStatus}
                        onChange={e => setNewOutcomeStatus(e.target.value as any)}
                        className="w-full bg-white border border-slate-200 rounded p-1.5"
                      >
                        <option value="Improving">Improving</option>
                        <option value="Unchanged">Unchanged</option>
                        <option value="Declining">Declining</option>
                        <option value="Escalated">Escalated</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="bg-emerald-800 hover:bg-emerald-950 text-white font-bold py-1 px-3.5 rounded cursor-pointer"
                    >
                      Record Progress Log
                    </button>
                  </div>
                </form>
              </div>

              {/* COUNCELOR ASSISTANCE REQUEST */}
              <div className="border-t border-slate-100 pt-3 flex justify-between items-center">
                <div className="space-y-0.5">
                  <span className="font-bold text-slate-800 block text-[10.5px]">Request Counselor or Administrator Assistance</span>
                  <p className="text-slate-400 text-[9.5px]">Escalate difficult home alignment or extreme lack of resources cases to the school management.</p>
                </div>

                {selectedInt.administratorAssistanceRequested ? (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-2 text-amber-800 max-w-xs text-right">
                    <span className="font-extrabold block text-[9.5px]">⚠️ ASSISTANCE REQUEST LIVE</span>
                    <span className="text-[8.5px] italic">"{selectedInt.assistanceRequestNotes || "Registrar support requested."}"</span>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsAssistanceOpen(!isAssistanceOpen)}
                    className="bg-rose-50 text-rose-800 font-extrabold hover:bg-rose-100 py-1.5 px-3 rounded border border-rose-200 cursor-pointer text-[10px]"
                  >
                    Escalate Assistance Case
                  </button>
                )}
              </div>

              {isAssistanceOpen && (
                <form onSubmit={handleRequestAssistance} className="bg-rose-50/30 border border-rose-200 rounded-lg p-3 space-y-2.5 animate-fade-in">
                  <div className="space-y-1">
                    <label className="block font-bold text-rose-800">Assistance Request Context Notes</label>
                    <textarea
                      value={assistanceNotes}
                      onChange={e => setAssistanceNotes(e.target.value)}
                      placeholder="Specify reasons for physical intervention: e.g. parent skipped scheduled Friday physical diagnostic alignment; requires phone follow-up by School Registrar."
                      className="w-full bg-white border border-rose-200 rounded p-2 text-slate-700 focus:outline-none"
                      rows={2}
                      required
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsAssistanceOpen(false)}
                      className="bg-white border border-slate-200 text-slate-600 font-bold py-1 px-2.5 rounded cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-rose-700 hover:bg-rose-800 text-white font-bold py-1 px-3.5 rounded cursor-pointer"
                    >
                      Confirm Escalation
                    </button>
                  </div>
                </form>
              )}

            </div>
          ) : (
            <div className="text-center p-12 text-slate-400 border border-slate-200 rounded-xl h-full flex flex-col justify-center bg-white">
              <ShieldAlert className="text-slate-300 mx-auto mb-2" size={32} />
              <p className="font-medium">Please select a student from the continuous risk feed to analyze their diagnostic intervention plan.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
