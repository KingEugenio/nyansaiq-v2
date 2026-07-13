import React, { useState } from "react";
import { 
  Users, 
  Search, 
  Sparkles, 
  Clock, 
  Send, 
  Save, 
  Plus, 
  BookOpen, 
  MessageSquare, 
  CheckCircle, 
  AlertTriangle,
  Lock,
  Unlock,
  History,
  CheckCircle2,
  XCircle,
  FileText,
  AlertCircle
} from "lucide-react";
import { Student, Teacher, Assignment, BroadcastAnnouncement, ReportChangeRequest, ReportVersionHistory } from "../types";
import { 
  StudentRegistersSkeleton,
  SubjectsTimetableSkeleton,
  GradeCorrectionsSkeleton,
  ProfileSkeleton,
  TableSkeleton
} from "./SkeletonLoader";

interface TeacherViewProps {
  students: Student[];
  teachers: Teacher[];
  assignments: Assignment[];
  announcements: BroadcastAnnouncement[];
  activeSchoolId: string;
  reportChangeRequests: ReportChangeRequest[];
  reportVersionHistory: ReportVersionHistory[];
  finalizedReports: string[];
  onUpdateScores: (studentId: string, subject: "Mathematics" | "IntegratedScience" | "EnglishLanguage" | "SocialStudies", field: "f1" | "f2" | "f3Mock", score: number) => void;
  onGenerateAIComment: (studentId: string, subject: string, score: number, behavior: string, classPosition: string) => Promise<{ comment: string, reinforcement: string, recommendation: string }>;
  onAddAssignment: (title: string, description: string, subject: string, gradeLevel: "JHS 1" | "JHS 2" | "JHS 3") => void;
  onFinalizeReport: (studentId: string, subject: "Mathematics" | "IntegratedScience" | "EnglishLanguage" | "SocialStudies") => void;
  onAddReportChangeRequest: (requestData: Omit<ReportChangeRequest, "id" | "status" | "createdAt">) => void;
  onResubmitReport: (
    studentId: string,
    subject: "Mathematics" | "IntegratedScience" | "EnglishLanguage" | "SocialStudies",
    originalScores: { f1: number; f2: number; f3Mock: number },
    newScores: { f1: number; f2: number; f3Mock: number },
    teacherName: string,
    reason: string
  ) => void;
}

export const TeacherView: React.FC<TeacherViewProps> = ({
  students,
  teachers,
  assignments,
  announcements,
  activeSchoolId,
  reportChangeRequests = [],
  reportVersionHistory = [],
  finalizedReports = [],
  onUpdateScores,
  onGenerateAIComment,
  onAddAssignment,
  onFinalizeReport,
  onAddReportChangeRequest,
  onResubmitReport
}) => {
  const [activeSubTab, setActiveSubTab] = useState<"marksheet" | "assignments" | "audit-history">("marksheet");
  
  const [isTabLoading, setIsTabLoading] = useState(false);
  const [loadingTab, setLoadingTab] = useState<string>("marksheet");

  const handleTabChange = (tabId: typeof activeSubTab) => {
    if (tabId === activeSubTab) return;
    setIsTabLoading(true);
    setLoadingTab(tabId);
    setTimeout(() => {
      setActiveSubTab(tabId);
      setIsTabLoading(false);
    }, 450);
  };

  const [isStudentLoading, setIsStudentLoading] = useState(false);
  const handleStudentSelect = (studentId: string) => {
    if (studentId === selectedStudentId) return;
    setIsStudentLoading(true);
    setSelectedStudentId(studentId);
    setGeneratedComment(null);
    setTimeout(() => {
      setIsStudentLoading(false);
    }, 350);
  };

  const renderTabSkeleton = (tabId: string) => {
    switch (tabId) {
      case "marksheet":
        return <StudentRegistersSkeleton />;
      case "assignments":
        return <SubjectsTimetableSkeleton />;
      case "audit-history":
        return <GradeCorrectionsSkeleton />;
      default:
        return <TableSkeleton />;
    }
  };
  
  // Marksheet states
  const [studentSearch, setStudentSearch] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState<string>(
    students.filter(s => s.schoolId === activeSchoolId)[0]?.id || ""
  );

  const [gradingSubject, setGradingSubject] = useState<"Mathematics" | "IntegratedScience" | "EnglishLanguage" | "SocialStudies">("Mathematics");
  const [form1Val, setForm1Val] = useState<string>("");
  const [form2Val, setForm2Val] = useState<string>("");
  const [form3MockVal, setForm3MockVal] = useState<string>("");

  // Correction request form state
  const [reqF1, setReqF1] = useState<string>("");
  const [reqF2, setReqF2] = useState<string>("");
  const [reqF3Mock, setReqF3Mock] = useState<string>("");
  const [reqReason, setReqReason] = useState<string>("");

  // AI Comment Generator state
  const [aiLoading, setAiLoading] = useState(false);
  const [generatedComment, setGeneratedComment] = useState<string | null>(null);
  const [generatedReinforcement, setGeneratedReinforcement] = useState<string | null>(null);
  const [generatedRec, setGeneratedRec] = useState<string | null>(null);

  // Assignment states
  const [asgTitle, setAsgTitle] = useState("");
  const [asgDesc, setAsgDesc] = useState("");
  const [asgSubject, setAsgSubject] = useState("Mathematics");
  const [asgGrade, setAsgGrade] = useState<"JHS 1" | "JHS 2" | "JHS 3">("JHS 3");

  const activeSchoolStudents = students.filter(s => s.schoolId === activeSchoolId);
  const activeSchoolAssignments = assignments.filter(a => a.schoolId === activeSchoolId);

  const filteredStudents = activeSchoolStudents.filter(s => 
    s.name.toLowerCase().includes(studentSearch.toLowerCase()) || 
    s.indexNumber.includes(studentSearch)
  );

  const selectedStudent = activeSchoolStudents.find(s => s.id === selectedStudentId);

  // Report status check
  const isFinalizedKey = selectedStudent ? `${selectedStudent.id}-${gradingSubject}` : "";
  const isFinalized = finalizedReports.includes(isFinalizedKey);

  // Current active correction request and history
  const activeRequest = selectedStudent 
    ? reportChangeRequests.find(r => r.studentId === selectedStudent.id && r.subject === gradingSubject && r.status !== "Resolved")
    : null;

  const currentStudentHistory = selectedStudent
    ? reportVersionHistory.filter(h => h.studentId === selectedStudent.id && h.subject === gradingSubject)
    : [];

  const activeTeacherName = "Madame Sarah Mensah"; // Simulated active teacher session

  // Marksheet updates
  const handleSaveMarks = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId || isFinalized) return;
    
    if (form1Val) onUpdateScores(selectedStudentId, gradingSubject, "f1", Number(form1Val));
    if (form2Val) onUpdateScores(selectedStudentId, gradingSubject, "f2", Number(form2Val));
    if (form3MockVal) onUpdateScores(selectedStudentId, gradingSubject, "f3Mock", Number(form3MockVal));
    
    setForm1Val("");
    setForm2Val("");
    setForm3MockVal("");
    alert(`Grades for ${selectedStudent?.name} in ${gradingSubject} saved successfully.`);
  };

  const handleFinalizeReportCard = () => {
    if (!selectedStudent) return;
    if (window.confirm(`Are you sure you want to finalize and lock the ${gradingSubject} report card for ${selectedStudent.name}? Once finalized, editing will be disabled to maintain academic integrity.`)) {
      onFinalizeReport(selectedStudent.id, gradingSubject);
      alert("Report card has been finalized and locked. Subsequent updates now require administrative correction approval.");
    }
  };

  const handleSubmitCorrectionRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent || !reqReason.trim()) return;

    const originalScores = selectedStudent.scores[gradingSubject];
    const newF1 = reqF1 ? Number(reqF1) : originalScores.f1;
    const newF2 = reqF2 ? Number(reqF2) : originalScores.f2;
    const newF3Mock = reqF3Mock ? Number(reqF3Mock) : originalScores.f3Mock;

    onAddReportChangeRequest({
      schoolId: activeSchoolId,
      studentId: selectedStudent.id,
      studentName: selectedStudent.name,
      subject: gradingSubject,
      requestedBy: "tch-1",
      teacherName: activeTeacherName,
      originalScores: {
        f1: originalScores.f1,
        f2: originalScores.f2,
        f3Mock: originalScores.f3Mock
      },
      requestedScores: {
        f1: newF1,
        f2: newF2,
        f3Mock: newF3Mock
      },
      reason: reqReason
    });

    setReqF1("");
    setReqF2("");
    setReqF3Mock("");
    setReqReason("");
    alert("Correction request submitted to school administration. You will be notified once reviewed.");
  };

  const handleApplyApprovedCorrection = () => {
    if (!selectedStudent || !activeRequest || activeRequest.status !== "Approved") return;

    if (window.confirm("Apply approved correction and relock report card?")) {
      onResubmitReport(
        selectedStudent.id,
        gradingSubject,
        activeRequest.originalScores,
        activeRequest.requestedScores,
        activeRequest.teacherName,
        activeRequest.reason
      );
      alert("Grade correction successfully applied. Report card has been relocked.");
    }
  };

  const handleTriggerAIComment = async () => {
    if (!selectedStudent) return;
    setAiLoading(true);
    setGeneratedComment(null);

    // Get score
    const scores = selectedStudent.scores[gradingSubject];
    const score = scores.f3Mock || scores.f2 || scores.f1;

    try {
      const result = await onGenerateAIComment(
        selectedStudent.id,
        gradingSubject,
        score,
        selectedStudent.behavioralRating,
        "Form 3 Candidate"
      );
      setGeneratedComment(result.comment);
      setGeneratedReinforcement(result.reinforcement);
      setGeneratedRec(result.recommendation);
    } catch (e) {
      console.error(e);
    } finally {
      setAiLoading(false);
    }
  };

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!asgTitle || !asgDesc) return;
    onAddAssignment(asgTitle, asgDesc, asgSubject, asgGrade);
    setAsgTitle("");
    setAsgDesc("");
    alert("Assignment successfully uploaded to student homework stream!");
  };

  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="bg-emerald-900 text-white rounded-xl p-5 shadow-md relative overflow-hidden border-b-4 border-amber-400">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-12 -translate-y-6">
          <BookOpen size={250} />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-amber-400 font-mono text-xs uppercase tracking-widest font-bold mb-1">
              <BookOpen size={13} />
              Academic Instructor Workstation
            </div>
            <h2 className="text-2xl font-display font-extrabold tracking-tight">NyansaIQ Educator Grading & Assessment Panel</h2>
            <p className="text-emerald-200 text-xs mt-0.5">Enter continuous assessment mock curves, invoke AI terminal comment generators, and dispatch student assignments.</p>
          </div>
          <span className="bg-amber-400 text-emerald-950 text-xs font-mono px-3.5 py-1.5 rounded-full font-bold uppercase tracking-wider shadow">
            Instructor session: {activeTeacherName}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 flex gap-2">
        {[
          { id: "marksheet", label: "Marksheet & AI Comments", icon: BookOpen },
          { id: "assignments", label: "Assignments Creator", icon: Plus },
          { id: "audit-history", label: "Correction Audit Logs", icon: History }
        ].map(t => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => handleTabChange(t.id as any)}
              className={`px-4 py-2 border-b-2 text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeSubTab === t.id
                  ? "border-emerald-850 text-emerald-850 bg-emerald-50/10"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              <Icon size={13} />
              {t.label}
            </button>
          );
        })}
      </div>

      {isTabLoading ? (
        <div className="animate-fade-in transition-all duration-300">
          {renderTabSkeleton(loadingTab)}
        </div>
      ) : (
        <>
          {/* SUB-TAB 1: Marksheet & AI Comments */}
          {activeSubTab === "marksheet" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Student Roster */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 className="font-display font-bold text-slate-900 text-sm">Class Pupil Roster</h3>
              <span className="text-[10px] bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded font-mono font-bold">Mock Candidates</span>
            </div>

            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 text-slate-400" size={13} />
              <input
                type="text"
                placeholder="Search pupils..."
                value={studentSearch}
                onChange={(e) => setStudentSearch(e.target.value)}
                className="w-full text-xs border border-slate-200 rounded pl-8 pr-3 py-2 focus:ring-1 focus:ring-emerald-800 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5 max-h-[350px] overflow-y-auto pr-1">
              {filteredStudents.map(st => {
                const reportLocked = finalizedReports.includes(`${st.id}-${gradingSubject}`);
                return (
                  <button
                    key={st.id}
                    onClick={() => {
                      handleStudentSelect(st.id);
                    }}
                    className={`w-full p-2.5 rounded-lg border text-left transition-all flex justify-between items-center ${
                      selectedStudentId === st.id
                        ? "bg-emerald-50/80 border-emerald-300 text-emerald-950 shadow-sm"
                        : "bg-white hover:bg-slate-50 border-slate-150"
                    }`}
                  >
                    <div>
                      <h4 className="font-display font-bold text-xs flex items-center gap-1">
                        {st.name}
                        {reportLocked && <Lock size={10} className="text-amber-500" title="Finalized & Locked" />}
                      </h4>
                      <span className="text-[10px] text-slate-400 font-mono block">Index: {st.indexNumber}</span>
                    </div>
                    {st.predictedAggregate ? (
                      <span className="bg-emerald-950 text-white text-[10px] font-mono px-1.5 py-0.5 rounded">
                        BECE: {st.predictedAggregate}
                      </span>
                    ) : (
                      <span className="text-[9px] text-slate-400 italic">No forecast</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Marksheet Form & AI Report Generation */}
          <div className="lg:col-span-2 space-y-6">
            {isStudentLoading ? (
              <ProfileSkeleton />
            ) : selectedStudent ? (
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-5">
                <div className="flex justify-between items-start gap-4 border-b border-slate-100 pb-3 flex-wrap">
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Grading Active Student</span>
                    <h3 className="font-display font-bold text-slate-900 text-base">{selectedStudent.name}</h3>
                  </div>
                  <div className="flex gap-2 text-xs font-semibold items-center">
                    {isFinalized ? (
                      <span className="bg-amber-100 text-amber-900 border border-amber-200 px-2.5 py-1 rounded-full font-mono text-[10px] font-bold flex items-center gap-1">
                        <Lock size={11} />
                        Report Finalized & Locked
                      </span>
                    ) : (
                      <span className="bg-emerald-100 text-emerald-900 px-2.5 py-1 rounded-full font-mono text-[10px] font-bold flex items-center gap-1">
                        <Unlock size={11} />
                        Open for Edits
                      </span>
                    )}
                    <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded font-mono text-[10px]">Index: {selectedStudent.indexNumber}</span>
                  </div>
                </div>

                {/* Score inputs form */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-slate-800">Edit Terminal Assessment Grades (out of 100)</span>
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] text-slate-500 font-bold uppercase">Active Subject:</span>
                      <select
                        value={gradingSubject}
                        onChange={(e) => {
                          setGradingSubject(e.target.value as any);
                          setGeneratedComment(null);
                        }}
                        className="text-xs border border-slate-200 rounded p-1 bg-slate-50 font-medium"
                      >
                        <option value="Mathematics">Mathematics</option>
                        <option value="IntegratedScience">Integrated Science</option>
                        <option value="EnglishLanguage">English Language</option>
                        <option value="SocialStudies">Social Studies</option>
                      </select>
                    </div>
                  </div>

                  {isFinalized && (
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2.5 text-xs text-amber-900">
                      <div className="flex items-center gap-1.5 font-bold">
                        <AlertTriangle size={15} className="text-amber-600 shrink-0" />
                        <span>Academic Integrity Protection Enforced</span>
                      </div>
                      <p className="leading-relaxed">
                        This report card for <strong>{selectedStudent.name}</strong> in <strong>{gradingSubject}</strong> has been finalized and locked. Editing fields directly is locked to maintain audit trace security.
                      </p>
                    </div>
                  )}

                  <form onSubmit={handleSaveMarks} className="space-y-4">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 items-end">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-1">Form 1 Average (%)</label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          disabled={isFinalized}
                          placeholder={`Current: ${selectedStudent.scores[gradingSubject].f1}%`}
                          value={form1Val}
                          onChange={(e) => setForm1Val(e.target.value)}
                          className="w-full text-xs border border-slate-200 rounded p-1.5 bg-slate-50/50 disabled:bg-slate-100 disabled:text-slate-500 font-mono focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-1">Form 2 Average (%)</label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          disabled={isFinalized}
                          placeholder={`Current: ${selectedStudent.scores[gradingSubject].f2}%`}
                          value={form2Val}
                          onChange={(e) => setForm2Val(e.target.value)}
                          className="w-full text-xs border border-slate-200 rounded p-1.5 bg-slate-50/50 disabled:bg-slate-100 disabled:text-slate-500 font-mono focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-1">Form 3 Mock (%)</label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          disabled={isFinalized}
                          placeholder={`Current: ${selectedStudent.scores[gradingSubject].f3Mock || "Not taken"}%`}
                          value={form3MockVal}
                          onChange={(e) => setForm3MockVal(e.target.value)}
                          className="w-full text-xs border border-slate-200 rounded p-1.5 bg-slate-50/50 disabled:bg-slate-100 disabled:text-slate-500 font-mono focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex gap-2 justify-end">
                      {!isFinalized && (
                        <>
                          <button
                            type="submit"
                            className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs px-4 py-2 rounded flex items-center gap-1 shadow cursor-pointer transition"
                          >
                            <Save size={13} />
                            Save Grade Entries
                          </button>
                          
                          <button
                            type="button"
                            onClick={handleFinalizeReportCard}
                            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-4 py-2 rounded flex items-center gap-1 shadow cursor-pointer transition animate-pulse"
                          >
                            <Lock size={13} />
                            Finalize & Lock Report
                          </button>
                        </>
                      )}

                      <button
                        type="button"
                        disabled={aiLoading}
                        onClick={handleTriggerAIComment}
                        className="bg-slate-900 hover:bg-slate-950 text-amber-400 font-bold text-xs px-4 py-2 rounded flex items-center gap-1 shadow cursor-pointer disabled:opacity-50 transition"
                      >
                        {aiLoading ? (
                          <>
                            <Clock size={12} className="animate-spin text-amber-400" />
                            Consulting Nyansa Sage...
                          </>
                        ) : (
                          <>
                            <Sparkles size={12} />
                            Generate AI Report Comment
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>

                {/* CORRECTION APPROVAL REQUESTS PANEL */}
                {isFinalized && (
                  <div className="border-t border-slate-150 pt-5 space-y-4">
                    <h4 className="font-display font-bold text-slate-900 text-xs flex items-center gap-1.5 uppercase tracking-wider text-amber-700">
                      <Unlock size={14} />
                      Academic Record Correction Desk
                    </h4>

                    {/* Active Request Status Tracking */}
                    {activeRequest ? (
                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                        <div className="flex justify-between items-center border-b border-slate-200 pb-2 flex-wrap gap-2">
                          <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">Active Correction Ticket</span>
                          <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border ${
                            activeRequest.status === "Pending" ? "bg-amber-50 text-amber-800 border-amber-200 animate-pulse" :
                            activeRequest.status === "Approved" ? "bg-emerald-50 text-emerald-800 border-emerald-200" :
                            "bg-rose-50 text-rose-800 border-rose-200"
                          }`}>
                            Status: {activeRequest.status.toUpperCase()}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3 text-xs leading-relaxed text-slate-600">
                          <div>
                            <span className="text-slate-400 block text-[9px] uppercase font-mono">Original Values:</span>
                            <span className="font-mono bg-white px-2 py-0.5 rounded border">F1: {activeRequest.originalScores.f1}% / F2: {activeRequest.originalScores.f2}% / Mock: {activeRequest.originalScores.f3Mock}%</span>
                          </div>
                          <div>
                            <span className="text-slate-400 block text-[9px] uppercase font-mono">Proposed Corrections:</span>
                            <span className="font-mono bg-white px-2 py-0.5 rounded border text-emerald-700 font-bold">F1: {activeRequest.requestedScores.f1}% / F2: {activeRequest.requestedScores.f2}% / Mock: {activeRequest.requestedScores.f3Mock}%</span>
                          </div>
                        </div>

                        <div className="text-xs text-slate-600 bg-white p-2.5 rounded border border-slate-150">
                          <span className="text-slate-400 block text-[9px] uppercase font-mono font-bold mb-0.5">Audit Reason Stated:</span>
                          <p className="italic font-medium">&ldquo;{activeRequest.reason}&rdquo;</p>
                        </div>

                        {activeRequest.adminComments && (
                          <div className="text-xs text-slate-600 bg-amber-50/40 p-2.5 rounded border border-amber-200/50">
                            <span className="text-amber-800 block text-[9px] uppercase font-mono font-bold mb-0.5">Administrator Decision Remarks:</span>
                            <p className="font-semibold">{activeRequest.adminComments}</p>
                          </div>
                        )}

                        {activeRequest.status === "Approved" && (
                          <button
                            onClick={handleApplyApprovedCorrection}
                            className="w-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold py-2 rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow"
                          >
                            <CheckCircle2 size={13} />
                            Apply Approved Correction & Relock
                          </button>
                        )}
                      </div>
                    ) : (
                      /* Form to submit a new correction request */
                      <form onSubmit={handleSubmitCorrectionRequest} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3.5">
                        <span className="text-xs font-bold text-slate-800 block border-b border-slate-200 pb-1.5">Propose Correction Values & Audit Trail Justification</span>
                        
                        <div className="grid grid-cols-3 gap-2.5">
                          <div>
                            <label className="block text-[9px] uppercase font-mono font-bold text-slate-500 mb-0.5">Corr. F1 (%)</label>
                            <input
                              type="number"
                              min="0"
                              max="100"
                              placeholder={`${selectedStudent.scores[gradingSubject].f1}%`}
                              value={reqF1}
                              onChange={(e) => setReqF1(e.target.value)}
                              className="w-full text-xs border border-slate-200 rounded p-1.5 bg-white font-mono focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] uppercase font-mono font-bold text-slate-500 mb-0.5">Corr. F2 (%)</label>
                            <input
                              type="number"
                              min="0"
                              max="100"
                              placeholder={`${selectedStudent.scores[gradingSubject].f2}%`}
                              value={reqF2}
                              onChange={(e) => setReqF2(e.target.value)}
                              className="w-full text-xs border border-slate-200 rounded p-1.5 bg-white font-mono focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] uppercase font-mono font-bold text-slate-500 mb-0.5">Corr. Mock (%)</label>
                            <input
                              type="number"
                              min="0"
                              max="100"
                              placeholder={`${selectedStudent.scores[gradingSubject].f3Mock || 0}%`}
                              value={reqF3Mock}
                              onChange={(e) => setReqF3Mock(e.target.value)}
                              className="w-full text-xs border border-slate-200 rounded p-1.5 bg-white font-mono focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Justification Reason for Record Edit</label>
                          <textarea
                            required
                            rows={2}
                            placeholder="State exact details (e.g., 'Correction due to arithmetic error in paper evaluation, student exam copy verified')..."
                            value={reqReason}
                            onChange={(e) => setReqReason(e.target.value)}
                            className="w-full text-xs border border-slate-200 rounded p-2 bg-white focus:outline-none"
                          ></textarea>
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs py-2 rounded-lg transition-colors flex items-center justify-center gap-1 shadow"
                        >
                          <Send size={11} />
                          Request Edit Approval from Admin
                        </button>
                      </form>
                    )}
                  </div>
                )}

                {/* AI report card output */}
                {generatedComment && (
                  <div className="border border-slate-100 rounded-xl p-4.5 bg-slate-50 space-y-3.5 animate-fade-in text-xs leading-relaxed">
                    <div className="flex items-center gap-1.5 border-b border-slate-200 pb-2">
                      <Sparkles size={14} className="text-amber-500" />
                      <span className="font-bold text-slate-900 font-display">AI Formative Report Card Commentary Output</span>
                    </div>

                    <div>
                      <strong className="text-slate-800 block mb-0.5">Teacher's Professional Comment:</strong>
                      <p className="text-slate-600 bg-white p-3 rounded-lg border border-slate-150 italic">{generatedComment}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <strong className="text-slate-800 block mb-0.5">Strengths & Positive Reinforcement:</strong>
                        <p className="text-slate-600 bg-white p-2 rounded border border-slate-150">{generatedReinforcement}</p>
                      </div>
                      <div>
                        <strong className="text-slate-800 block mb-0.5">Actionable Advice for Parent check-ins:</strong>
                        <p className="text-slate-600 bg-white p-2 rounded border border-slate-150">{generatedRec}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-400 text-xs italic">
                Please select a pupil candidate from the class roster column.
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: Assignments Creator */}
      {activeSubTab === "assignments" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          
          {/* Assignment Creation Form */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <span className="font-display font-bold text-slate-900 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-2.5">
              <Plus className="text-emerald-700" size={16} />
              Publish homework task
            </span>

            <form onSubmit={handleCreateAssignment} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Task Topic Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Simultaneous Algebraic Equations"
                  value={asgTitle}
                  onChange={(e) => setAsgTitle(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Subject Course</label>
                  <select
                    value={asgSubject}
                    onChange={(e) => setAsgSubject(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded p-1.5"
                  >
                    <option value="Mathematics">Mathematics</option>
                    <option value="Integrated Science">Integrated Science</option>
                    <option value="English Language">English Language</option>
                    <option value="Social Studies">Social Studies</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Target Class Grade</label>
                  <select
                    value={asgGrade}
                    onChange={(e) => setAsgGrade(e.target.value as any)}
                    className="w-full text-xs border border-slate-200 rounded p-1.5"
                  >
                    <option value="JHS 1">JHS Form 1</option>
                    <option value="JHS 2">JHS Form 2</option>
                    <option value="JHS 3">JHS Form 3</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Detailed instructions</label>
                <textarea
                  required
                  rows={4}
                  placeholder="State detailed steps, reference pages, and format expectations..."
                  value={asgDesc}
                  onChange={(e) => setAsgDesc(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded p-2 focus:outline-none focus:ring-1 focus:ring-emerald-800"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs py-2 rounded-lg transition-colors cursor-pointer"
              >
                Publish Assignment
              </button>
            </form>
          </div>

          {/* Active Homework Stream */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <span className="font-display font-bold text-slate-900 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-2.5">
              <BookOpen className="text-emerald-700" size={16} />
              Published Homework and Submissions tracker
            </span>

            <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
              {activeSchoolAssignments.map(asg => (
                <div key={asg.id} className="p-3.5 border border-slate-150 rounded-xl bg-slate-50/50 space-y-3 text-xs leading-relaxed">
                  <div className="flex justify-between items-start gap-3 flex-wrap">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-emerald-800 uppercase bg-emerald-100/50 px-2 py-0.5 rounded">
                        {asg.subject} • {asg.gradeLevel}
                      </span>
                      <h4 className="font-display font-bold text-slate-900 text-xs mt-1">{asg.title}</h4>
                    </div>
                    <span className="text-slate-400 font-mono text-[10px]">Due Date: {new Date(asg.dueDate).toLocaleDateString()}</span>
                  </div>

                  <p className="text-slate-600 text-[11px]">{asg.description}</p>

                  <div className="pt-2 border-t border-slate-200/60 text-[11px] text-slate-500">
                    <strong className="text-slate-700 block mb-1">Submissions (Kofi Boateng has submitted):</strong>
                    {asg.submissions.length > 0 ? (
                      <div className="space-y-1.5">
                        {asg.submissions.map(sub => (
                          <div key={sub.studentId} className="bg-white border border-slate-150 p-2 rounded flex justify-between items-center">
                            <div>
                                <span className="font-semibold text-slate-800">{sub.studentName}</span>
                                <span className="text-[10px] text-slate-400 block font-mono">Uploaded: {sub.fileName} ({new Date(sub.submittedAt).toLocaleDateString()})</span>
                            </div>
                            <span className="bg-emerald-100 text-emerald-800 font-mono font-bold text-[9px] px-1.5 py-0.5 rounded">
                              {sub.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span className="text-slate-400 italic">No submissions uploaded yet for this assignment task.</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: Immutable Audit Trail Version History */}
      {activeSubTab === "audit-history" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4 animate-fade-in">
          <div className="flex justify-between items-center border-b border-slate-100 pb-2.5">
            <div>
              <h3 className="font-display font-bold text-slate-900 text-sm flex items-center gap-1.5">
                <History className="text-emerald-800" size={16} />
                Immutable Grade Correction Version History (Audit Trail)
              </h3>
              <p className="text-slate-400 text-[10px]">Verifiable compliance record of approved academic report corrections across active terms.</p>
            </div>
            <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-1 rounded font-mono font-bold">
              Total logs: {currentStudentHistory.length}
            </span>
          </div>

          {selectedStudent ? (
            <div className="space-y-3.5">
              <div className="bg-slate-50 p-3 rounded-lg border text-xs text-slate-600 flex justify-between items-center">
                <span>Selected Student Profile: <strong className="text-slate-950">{selectedStudent.name}</strong></span>
                <span>Active Subject: <strong className="text-emerald-850">{gradingSubject}</strong></span>
              </div>

              {currentStudentHistory.length === 0 ? (
                <div className="p-8 border border-dashed rounded-xl text-center text-slate-400 text-xs italic">
                  No finalized report corrections have been logged to the audit trail for this subject yet.
                </div>
              ) : (
                <div className="space-y-3">
                  {currentStudentHistory.map((history) => (
                    <div key={history.id} className="border border-slate-150 rounded-xl p-4 bg-slate-50/30 text-xs space-y-3 leading-relaxed relative">
                      <div className="absolute right-3 top-3 text-[9px] font-mono text-slate-400">
                        {new Date(history.timestamp).toLocaleString()}
                      </div>
                      <div className="flex gap-2 items-center flex-wrap">
                        <span className="text-[9px] font-mono font-bold uppercase bg-emerald-950 text-emerald-100 px-2 py-0.5 rounded border border-emerald-900">
                          LOG ID: {history.id}
                        </span>
                        <span className="font-bold text-slate-800">{history.subject} Correction Verified</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-white p-2.5 rounded border border-slate-150">
                          <span className="text-slate-400 block text-[9px] uppercase font-mono mb-1">Previous Values:</span>
                          <span className="font-mono text-rose-700 font-medium">{history.originalValue}</span>
                        </div>
                        <div className="bg-white p-2.5 rounded border border-slate-150">
                          <span className="text-slate-400 block text-[9px] uppercase font-mono mb-1">Corrected Values:</span>
                          <span className="font-mono text-emerald-700 font-bold">{history.newValue}</span>
                        </div>
                      </div>

                      <div className="bg-white p-2.5 rounded border border-slate-150 space-y-1">
                        <span className="text-slate-400 block text-[9px] uppercase font-mono">Signatures:</span>
                        <div className="flex justify-between items-center text-[10px] text-slate-600 font-mono">
                          <span>Educator: <strong className="text-slate-800">{history.teacherName}</strong></span>
                          <span>Authorized Administrator: <strong className="text-slate-800">{history.adminName}</strong></span>
                        </div>
                      </div>

                      <div className="bg-slate-100 p-2.5 rounded border border-slate-200">
                        <span className="text-slate-500 block text-[9px] uppercase font-mono font-bold mb-0.5">Stated Justification:</span>
                        <p className="italic text-slate-700 font-medium">&ldquo;{history.reason}&rdquo;</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="p-6 text-center text-slate-400 text-xs italic">
              Select a pupil candidate from the class roster column to view active audit trails.
            </div>
          )}
        </div>
      )}
        </>
      )}
    </div>
  );
};
