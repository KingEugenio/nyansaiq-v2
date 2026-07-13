import React, { useState, useRef } from "react";
import { 
  GraduationCap, 
  Sparkles, 
  Calendar, 
  BookMarked, 
  CheckCircle, 
  AlertTriangle, 
  Activity, 
  Upload, 
  FileText, 
  Clock, 
  Search,
  Download
} from "lucide-react";
import { Student, Assignment, LibraryBook } from "../types";
import { StudentScoresHistoryChart } from "./AnalyticsCharts";
import { ProfileSkeleton } from "./SkeletonLoader";

interface StudentViewProps {
  students: Student[];
  assignments: Assignment[];
  books: LibraryBook[];
  activeSchoolId: string;
  onTriggerBECEPrediction: (studentId: string) => Promise<{ summary: string; actionPlan: string[] }>;
  onUploadHomework: (assignmentId: string, studentId: string, fileName: string) => void;
}

export const StudentView: React.FC<StudentViewProps> = ({
  students,
  assignments,
  books,
  activeSchoolId,
  onTriggerBECEPrediction,
  onUploadHomework
}) => {
  const [selectedStudentId, setSelectedStudentId] = useState<string>(
    students.filter(s => s.schoolId === activeSchoolId)[0]?.id || ""
  );

  const [isStudentLoading, setIsStudentLoading] = useState(false);

  const handleStudentChange = (studentId: string) => {
    setIsStudentLoading(true);
    setSelectedStudentId(studentId);
    setAiSummary(null);
    setAiActionPlan(null);
    setTimeout(() => {
      setIsStudentLoading(false);
    }, 450);
  };

  // AI Prediction states
  const [beceLoading, setBeceLoading] = useState(false);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [aiActionPlan, setAiActionPlan] = useState<string[] | null>(null);

  // Homework Drag-and-Drop states
  const [dragOverAsgId, setDragOverAsgId] = useState<string | null>(null);
  const fileInputRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});

  const activeSchoolStudents = students.filter(s => s.schoolId === activeSchoolId);
  const currentStudent = activeSchoolStudents.find(s => s.id === selectedStudentId);

  const activeSchoolAssignments = assignments.filter(a => a.schoolId === activeSchoolId);
  const studentBooks = books.filter(b => b.schoolId === activeSchoolId && b.checkedOutTo === currentStudent?.name);

  const handlePredictBECE = async () => {
    if (!currentStudent) return;
    setBeceLoading(true);
    setAiSummary(null);
    setAiActionPlan(null);

    try {
      const response = await onTriggerBECEPrediction(currentStudent.id);
      setAiSummary(response.summary);
      setAiActionPlan(response.actionPlan);
    } catch (e) {
      console.error(e);
    } finally {
      setBeceLoading(false);
    }
  };

  // Homework Upload Logic
  const processFileUpload = (assignmentId: string, file: File) => {
    if (!currentStudent) return;
    onUploadHomework(assignmentId, currentStudent.id, file.name);
    alert(`File "${file.name}" uploaded successfully for assignment! Status is pending.`);
  };

  const handleDragOver = (e: React.DragEvent, asgId: string) => {
    e.preventDefault();
    setDragOverAsgId(asgId);
  };

  const handleDragLeave = () => {
    setDragOverAsgId(null);
  };

  const handleDrop = (e: React.DragEvent, asgId: string) => {
    e.preventDefault();
    setDragOverAsgId(null);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processFileUpload(asgId, files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, asgId: string) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFileUpload(asgId, files[0]);
    }
  };

  const triggerClickInput = (asgId: string) => {
    fileInputRefs.current[asgId]?.click();
  };

  return (
    <div className="space-y-6">
      
      {/* Ward/Profile selector */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] text-slate-400 font-bold uppercase font-mono tracking-wider">Viewing student portfolio profile</span>
          <div className="flex items-center gap-2 mt-1.5">
            <select
              value={selectedStudentId}
              onChange={(e) => handleStudentChange(e.target.value)}
              className="text-sm font-bold border border-slate-250 rounded p-1.5 focus:outline-none"
            >
              {activeSchoolStudents.map(st => (
                <option key={st.id} value={st.id}>{st.name} ({st.indexNumber})</option>
              ))}
            </select>
          </div>
        </div>

        {currentStudent && (
          <div className="flex gap-4 text-xs font-semibold text-slate-600 font-mono">
            <div>Grade: <span className="text-slate-900 font-bold">{currentStudent.grade} ({currentStudent.classGroup})</span></div>
            <div>Attendance: <span className="text-slate-900 font-bold">{currentStudent.attendancePercentage}%</span></div>
            <div>Fee Status: <span className={currentStudent.feeBalance > 0 ? "text-rose-600" : "text-emerald-700"}>
              {currentStudent.feeBalance > 0 ? `GH₵ ${currentStudent.feeBalance} dues` : "Settled"}
            </span></div>
          </div>
        )}
      </div>

      {isStudentLoading ? (
        <ProfileSkeleton />
      ) : currentStudent ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* AI Predictor Outcomes and strategic plan Column */}
          <div className="lg:col-span-2 space-y-6">
            
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-5">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3 flex-wrap gap-2">
                <span className="font-display font-bold text-slate-900 text-sm flex items-center gap-1.5">
                  <Sparkles className="text-amber-500 animate-pulse" size={16} />
                  AI early BECE Prediction outcomes
                </span>
                <button
                  onClick={handlePredictBECE}
                  disabled={beceLoading}
                  className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs py-1.5 px-3 rounded flex items-center gap-1.5 shadow cursor-pointer disabled:opacity-50"
                >
                  {beceLoading ? (
                    <>
                      <Clock size={12} className="animate-spin text-white" />
                      Consulting model...
                    </>
                  ) : (
                    <>
                      <Sparkles size={12} />
                      Generate early prediction outcomes
                    </>
                  )}
                </button>
              </div>

              {/* Subject Grade Forecast circles */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {Object.entries(currentStudent.scores).map(([subj, rawScores]) => {
                  const scores = rawScores as { f1: number; f2: number; f3Mock: number };
                  const aggregateScore = scores.f3Mock || scores.f2 || scores.f1;
                  // Map score to standard BECE Grade (1 to 9)
                  let beceGrade = 9;
                  if (aggregateScore >= 80) beceGrade = 1;
                  else if (aggregateScore >= 70) beceGrade = 2;
                  else if (aggregateScore >= 60) beceGrade = 3;
                  else if (aggregateScore >= 50) beceGrade = 4;
                  else if (aggregateScore >= 45) beceGrade = 5;
                  else if (aggregateScore >= 40) beceGrade = 6;
                  else if (aggregateScore >= 35) beceGrade = 7;
                  else if (aggregateScore >= 30) beceGrade = 8;
                  
                  return (
                    <div key={subj} className="bg-slate-50 border border-slate-150 p-3 rounded-lg text-center space-y-2">
                      <span className="text-[10px] font-bold text-slate-500 block truncate" title={subj}>
                        {subj.replace(/([A-Z])/g, " $1")}
                      </span>
                      <div className="inline-flex items-baseline gap-0.5">
                        <span className="text-2xl font-extrabold text-slate-900">{beceGrade}</span>
                        <span className="text-[10px] text-slate-400 font-bold font-mono">/9</span>
                      </div>
                      <span className="text-[9px] text-slate-400 block font-mono">Score Avg: {aggregateScore}%</span>
                    </div>
                  );
                })}
              </div>

              {/* Overall predictive output */}
              <div className="bg-slate-900 text-white rounded-xl p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="space-y-1 text-center sm:text-left">
                  <span className="text-amber-400 text-[10px] font-mono font-bold uppercase tracking-wider block">Predicted Aggregate Outcome</span>
                  <div className="flex justify-center sm:justify-start items-baseline gap-1">
                    <span className="text-3xl font-display font-extrabold text-white">
                      {currentStudent.predictedAggregate || "TBD"}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">Aggregate</span>
                  </div>
                </div>

                <div className="w-px h-10 bg-slate-800 hidden sm:block"></div>

                <div className="space-y-1 text-center sm:text-left">
                  <span className="text-slate-400 text-[10px] font-mono font-bold uppercase tracking-wider block">Risk Identification status</span>
                  <span className={`inline-flex items-center gap-1 text-xs font-bold ${
                    currentStudent.isAtRisk ? "text-rose-400 animate-pulse" : "text-emerald-400"
                  }`}>
                    {currentStudent.isAtRisk ? (
                      <>
                        <AlertTriangle size={13} />
                        High At-Risk Warning (Aggregate &gt; 25)
                      </>
                    ) : (
                      <>
                        <CheckCircle size={13} />
                        Low Risk (Optimal candidate tracker)
                      </>
                    )}
                  </span>
                </div>
              </div>

              {/* Generative Strategic plan block */}
              {aiSummary && (
                <div className="border border-slate-150 rounded-xl p-4 bg-emerald-50/20 space-y-4 text-xs leading-relaxed animate-fade-in">
                  <div className="flex items-center gap-1.5 border-b border-emerald-800/10 pb-2 text-emerald-950">
                    <Sparkles size={14} className="text-amber-500" />
                    <span className="font-bold font-display">NyansaIQ Early intervention Academic Action Plan</span>
                  </div>

                  <p className="text-slate-700 italic">{aiSummary}</p>

                  <div className="space-y-2">
                    <strong className="text-slate-800 block">Personalized Academic Interventions Required:</strong>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {aiActionPlan?.map((plan, i) => (
                        <div key={i} className="bg-white border border-slate-150 p-2.5 rounded-lg flex items-start gap-2">
                          <span className="w-4 h-4 rounded-full bg-emerald-800 text-white flex items-center justify-center font-bold text-[9px] flex-shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span className="text-slate-600 font-medium text-[11px]">{plan}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Academic continuous assessment scores history chart */}
            <StudentScoresHistoryChart 
              studentName={currentStudent.name} 
              scores={currentStudent.scores} 
            />

            {/* Timetable schedule & active homework downloads */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
              <span className="font-display font-bold text-slate-900 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-2.5">
                <Calendar className="text-emerald-700" size={16} />
                My Class academic schedule timetable
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
                {[
                  { day: "Mon", sub: "Mathematics", time: "8:00 AM" },
                  { day: "Tue", sub: "Integrated Science", time: "10:30 AM" },
                  { day: "Wed", sub: "English Language", time: "9:00 AM" },
                  { day: "Thu", sub: "Social Studies", time: "11:30 AM" },
                  { day: "Fri", sub: "ICT Laboratory", time: "1:00 PM" }
                ].map(t => (
                  <div key={t.day} className="bg-slate-50 border border-slate-150 rounded-lg p-3 text-center space-y-1">
                    <span className="font-bold text-emerald-800 block">{t.day}</span>
                    <span className="font-semibold text-slate-900 block">{t.sub}</span>
                    <span className="text-[10px] text-slate-400 font-mono block">{t.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Assignments Drag-and-Drop submission column */}
          <div className="space-y-6">
            
            {/* Assignments Homework Upload Box */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
              <span className="font-display font-bold text-slate-900 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-2.5">
                <FileText className="text-emerald-700" size={16} />
                Homework Assignment Submission
              </span>

              <div className="space-y-4 max-h-[480px] overflow-y-auto pr-1">
                {activeSchoolAssignments.map(asg => {
                  const stSub = asg.submissions.find(s => s.studentId === currentStudent.id);
                  const isDragActive = dragOverAsgId === asg.id;
                  
                  return (
                    <div 
                      key={asg.id} 
                      className={`p-3.5 border rounded-xl text-xs space-y-2.5 transition-all ${
                        isDragActive 
                          ? "border-emerald-600 bg-emerald-50/40" 
                          : "border-slate-150 bg-slate-50/50"
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <span className="text-[10px] text-slate-400 font-mono font-bold block">{asg.subject}</span>
                          <h4 className="font-bold text-slate-900">{asg.title}</h4>
                        </div>
                        <span className="text-[9px] text-slate-400 font-mono">Due: {new Date(asg.dueDate).toLocaleDateString()}</span>
                      </div>

                      <p className="text-slate-500 text-[11px] leading-relaxed">{asg.description}</p>

                      {stSub ? (
                        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-2.5 rounded-lg flex items-center justify-between text-[11px] font-semibold">
                          <span className="truncate">Uploaded: {stSub.fileName}</span>
                          <span className="bg-emerald-800 text-white font-mono text-[9px] px-1.5 py-0.25 rounded uppercase">
                            {stSub.status}
                          </span>
                        </div>
                      ) : (
                        <div 
                          onDragOver={(e) => handleDragOver(e, asg.id)}
                          onDragLeave={handleDragLeave}
                          onDrop={(e) => handleDrop(e, asg.id)}
                          onClick={() => triggerClickInput(asg.id)}
                          className="border border-dashed border-slate-300 hover:border-slate-400 p-4 rounded-lg text-center cursor-pointer bg-white transition-colors space-y-1"
                        >
                          <Upload className="mx-auto text-slate-400" size={16} />
                          <span className="text-[11px] font-bold text-slate-700 block">Drag & drop solutions or select</span>
                          <span className="text-[9px] text-slate-400 block font-mono">Accepts PDF, docx, JPG</span>
                          
                          <input 
                            type="file"
                            ref={(el) => { fileInputRefs.current[asg.id] = el; }}
                            className="hidden"
                            onChange={(e) => handleFileSelect(e, asg.id)}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Library books checked out */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
              <span className="font-display font-bold text-slate-900 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-2.5">
                <BookMarked className="text-emerald-700" size={16} />
                My Library Checked-out Books
              </span>

              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1 text-xs">
                {studentBooks.length > 0 ? (
                  studentBooks.map(bk => (
                    <div key={bk.id} className="p-2.5 border border-slate-150 rounded-lg bg-slate-50/50 flex justify-between items-center">
                      <div>
                        <h4 className="font-bold text-slate-900">{bk.title}</h4>
                        <span className="text-[10px] text-slate-500 font-mono block">By {bk.author}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono">Return Due: {new Date(bk.returnDate).toLocaleDateString()}</span>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-6 text-slate-400 text-xs italic">
                    No active school library books checked out to this profile.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-slate-400 text-xs italic">
          No active pupil candidates found.
        </div>
      )}
    </div>
  );
};
