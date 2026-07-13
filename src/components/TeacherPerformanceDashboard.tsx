import React, { useState } from "react";
import { 
  Users, 
  Award, 
  AlertCircle, 
  TrendingUp, 
  MessageSquare, 
  CheckSquare, 
  BookOpen, 
  Printer, 
  Download, 
  Calendar, 
  ChevronRight,
  Filter,
  Flame,
  ThumbsUp,
  Sliders,
  GraduationCap
} from "lucide-react";
import { TeacherPerformanceMetrics, Teacher } from "../types";

interface TeacherPerformanceDashboardProps {
  metrics: TeacherPerformanceMetrics[];
  teachers: Teacher[];
  schoolId: string;
  onUpdateMetrics: (id: string, updates: Partial<TeacherPerformanceMetrics>) => void;
}

export const TeacherPerformanceDashboard: React.FC<TeacherPerformanceDashboardProps> = ({
  metrics,
  teachers,
  schoolId,
  onUpdateMetrics
}) => {
  const [filterTerm, setFilterTerm] = useState<string>("Term 2");
  const [selectedTeacherId, setSelectedTeacherId] = useState<string>(metrics[0]?.teacherId || "");

  const activeMetrics = metrics.find(m => m.teacherId === selectedTeacherId && m.schoolId === schoolId);

  // Exceptional Teacher (e.g. improvement > 10% and attendance > 96%)
  const exceptionalTeachers = metrics.filter(m => m.schoolId === schoolId && m.averageStudentImprovement >= 10);
  
  // Teachers needing administrative support (e.g. lesson completion or assignment rates < 91%)
  const supportNeededTeachers = metrics.filter(m => m.schoolId === schoolId && (m.lessonCompletionRate < 92 || m.assignmentCompletionRate < 90));

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-6 text-xs" id="teacher-performance-dashboard">
      
      {/* HEADER PANELS */}
      <div className="flex justify-between items-center border-b border-slate-150 pb-3 flex-wrap gap-3">
        <div>
          <h3 className="font-display font-bold text-slate-900 text-base flex items-center gap-1.5">
            <Award className="text-emerald-800" size={18} />
            Teacher Analytics & Performance Matrix
          </h3>
          <p className="text-slate-500 text-[11px]">Real-time indicator tracker for attendance, syllabus completion, homework frequencies, and continuous professional development.</p>
        </div>

        <button
          onClick={handlePrint}
          className="bg-emerald-800 hover:bg-emerald-950 text-white font-bold py-1.5 px-3.5 rounded-lg flex items-center gap-1.5 shadow-sm cursor-pointer transition text-[11px]"
        >
          <Printer size={13} />
          Print Performance Audit
        </button>
      </div>

      {/* EXCEPTIONAL VS SUPPORT REQUIRED CALLOUTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Exceptional Educators Callout */}
        <div className="bg-emerald-50/50 border border-emerald-150 rounded-xl p-4 space-y-2.5">
          <div className="flex items-center gap-1.5 text-emerald-800 font-extrabold text-xs uppercase font-mono tracking-wider">
            <ThumbsUp size={14} />
            🌟 Exceptional Educators (High Academic Growth)
          </div>
          <div className="space-y-2">
            {exceptionalTeachers.map(m => (
              <div key={m.id} className="bg-white p-2.5 rounded-lg border border-emerald-150 flex justify-between items-center text-[10.5px]">
                <div>
                  <span className="font-bold text-slate-900">{m.teacherName}</span>
                  <p className="text-slate-400 text-[9px] mt-0.5">Student Academic Improvement: <strong className="text-emerald-800 font-bold">+{m.averageStudentImprovement}%</strong></p>
                </div>
                <span className="bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-full font-bold text-[9px]">Outstanding Rating</span>
              </div>
            ))}
          </div>
        </div>

        {/* Support Needed Callout */}
        <div className="bg-rose-50/50 border border-rose-150 rounded-xl p-4 space-y-2.5">
          <div className="flex items-center gap-1.5 text-rose-800 font-extrabold text-xs uppercase font-mono tracking-wider">
            <AlertCircle size={14} />
            ⚠️ Administrative Observations Recommended
          </div>
          <div className="space-y-2">
            {supportNeededTeachers.map(m => (
              <div key={m.id} className="bg-white p-2.5 rounded-lg border border-rose-150 flex justify-between items-center text-[10.5px]">
                <div>
                  <span className="font-bold text-slate-900">{m.teacherName}</span>
                  <p className="text-slate-400 text-[9px] mt-0.5">Syllabus Completion Lag: <strong className="text-rose-800 font-bold">{m.lessonCompletionRate}% Completed</strong></p>
                </div>
                <span className="bg-rose-50 text-rose-800 px-2 py-0.5 rounded-full font-bold text-[9px]">Observation Slotted</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* TWO COLUMN PERFORMANCE BREAKDOWN */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: EDUCATOR DIRECTORY SELECTOR */}
        <div className="lg:col-span-4 border border-slate-200 rounded-xl overflow-hidden h-[440px] flex flex-col bg-white">
          <div className="bg-slate-50 px-4 py-3 border-b border-slate-200">
            <span className="font-bold font-mono text-[10px] text-slate-500 uppercase tracking-wider block">Educator Directory Selector</span>
          </div>

          <div className="divide-y divide-slate-150 overflow-y-auto flex-1">
            {metrics.filter(m => m.schoolId === schoolId).map(item => {
              const isSelected = item.teacherId === selectedTeacherId;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedTeacherId(item.teacherId)}
                  className={`w-full text-left p-3.5 transition-all cursor-pointer block border-l-4 ${
                    isSelected 
                      ? "bg-emerald-50/70 border-emerald-800" 
                      : "border-transparent hover:bg-slate-50"
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-bold text-slate-900 text-[11.5px]">{item.teacherName}</span>
                    <span className="font-mono text-slate-500 font-bold text-[9px]">{item.term}</span>
                  </div>

                  <div className="flex items-center justify-between text-slate-500 text-[9.5px]">
                    <span>Attendance Rate: <strong className="text-slate-700">{item.attendanceRate}%</strong></span>
                    <span className="font-mono">Pass Rate Prediction: <strong className="text-emerald-800 font-bold">{item.predictedStudentPassRate}%</strong></span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: ANALYTICS SCORECARD */}
        <div className="lg:col-span-8 space-y-5">
          {activeMetrics ? (
            <div className="border border-slate-200 rounded-xl p-5 space-y-5 shadow-3xs bg-white">
              
              <div className="flex justify-between items-start border-b border-slate-100 pb-3 flex-wrap gap-2">
                <div>
                  <h4 className="font-display font-bold text-slate-900 text-sm">{activeMetrics.teacherName} Scorecard</h4>
                  <p className="text-slate-400 text-[10px] mt-0.5">Continuous Evaluation: <strong className="text-slate-600 font-mono">{activeMetrics.term} ({activeMetrics.academicYear})</strong></p>
                </div>

                <div className="flex gap-2">
                  <div className="bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-center font-mono">
                    <span className="text-[8.5px] text-slate-400 uppercase font-mono block">Pass Predictor</span>
                    <span className="text-xs font-black text-slate-800">{activeMetrics.predictedStudentPassRate}%</span>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-150 px-3 py-1.5 rounded-lg text-center font-mono">
                    <span className="text-[8.5px] text-emerald-800 uppercase font-mono block">Intervention success</span>
                    <span className="text-xs font-black text-emerald-950">{activeMetrics.interventionSuccessRate}%</span>
                  </div>
                </div>
              </div>

              {/* STATS MATRIX GRID */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                
                {/* Attendance Rate */}
                <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl space-y-1">
                  <span className="text-[9.5px] text-slate-400 font-mono font-bold block uppercase">Attendance Rate</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm font-extrabold text-slate-800">{activeMetrics.attendanceRate}%</span>
                    <span className="text-[9px] text-slate-400">Term avg</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${activeMetrics.attendanceRate}%` }}></div>
                  </div>
                </div>

                {/* Lesson Completion */}
                <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl space-y-1">
                  <span className="text-[9.5px] text-slate-400 font-mono font-bold block uppercase">Syllabus Completion</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm font-extrabold text-slate-800">{activeMetrics.lessonCompletionRate}%</span>
                    <span className="text-[9px] text-slate-400">Completed</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${activeMetrics.lessonCompletionRate}%` }}></div>
                  </div>
                </div>

                {/* Homework submission */}
                <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl space-y-1">
                  <span className="text-[9.5px] text-slate-400 font-mono font-bold block uppercase">Homework Submission</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm font-extrabold text-slate-800">{activeMetrics.homeworkSubmissionRate}%</span>
                    <span className="text-[9px] text-slate-400">Accepted</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${activeMetrics.homeworkSubmissionRate}%` }}></div>
                  </div>
                </div>

                {/* Student Engagement */}
                <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl space-y-1">
                  <span className="text-[9.5px] text-slate-400 font-mono font-bold block uppercase">Student Engagement</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm font-extrabold text-slate-800">{activeMetrics.studentEngagementRate}%</span>
                    <span className="text-[9px] text-slate-400">Score</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${activeMetrics.studentEngagementRate}%` }}></div>
                  </div>
                </div>

                {/* Parent Communication */}
                <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl space-y-1">
                  <span className="text-[9.5px] text-slate-400 font-mono font-bold block uppercase">Parent Outbox Sync</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm font-extrabold text-slate-800">{activeMetrics.parentCommunicationCount}</span>
                    <span className="text-[9px] text-slate-400">Dispatches</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-600 h-full rounded-full" style={{ width: `100%` }}></div>
                  </div>
                </div>

                {/* Professional Development */}
                <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl space-y-1">
                  <span className="text-[9.5px] text-slate-400 font-mono font-bold block uppercase">Professional Dev</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm font-extrabold text-slate-800">{activeMetrics.professionalDevelopmentCount} Courses</span>
                    <span className="text-[9px] text-slate-400">Total</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${(activeMetrics.professionalDevelopmentCount / 5) * 100}%` }}></div>
                  </div>
                </div>

              </div>

              {/* ACTIONABLE AI IMPROVEMENT RECOMMENDATIONS */}
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <span className="font-bold text-slate-800 uppercase tracking-wide text-[10px] font-mono flex items-center gap-1.5">
                  <Flame className="text-amber-500 fill-amber-500" size={14} />
                  Continuous Improvement & Support Plan (AI Generated)
                </span>
                <div className="space-y-2">
                  {activeMetrics.aiRecommendations.map((rec, idx) => (
                    <div key={idx} className="flex items-start gap-2 bg-slate-50/70 border border-slate-150 rounded-xl p-3">
                      <ChevronRight size={14} className="text-emerald-800 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <span className="font-bold text-slate-800 leading-tight block">{rec}</span>
                        {rec.includes("Schedules") || rec.includes("Observation") || rec.includes(" ऑब्जर्व") ? (
                          <span className="bg-rose-50 text-rose-800 border border-rose-150 rounded px-1.5 py-0.2 text-[8.5px] font-bold mt-1 inline-block">Support Intervention Assigned</span>
                        ) : (
                          <span className="bg-slate-100 text-slate-600 border border-slate-200 rounded px-1.5 py-0.2 text-[8.5px] font-bold mt-1 inline-block">Standard Continuous Check-In</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            <div className="text-center p-12 text-slate-400 border border-slate-200 rounded-xl">
              Select an educator to view diagnostic indicators.
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
