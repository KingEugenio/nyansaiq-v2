import React, { useState, useEffect } from "react";
import { 
  Activity, 
  Sparkles, 
  Sliders, 
  TrendingUp, 
  Calendar, 
  BookOpen, 
  Printer, 
  ChevronRight,
  Info,
  Lightbulb,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";
import { SchoolHealthScore } from "../types";

interface SchoolHealthScoreEngineProps {
  initialScore: SchoolHealthScore;
  schoolId: string;
}

export const SchoolHealthScoreEngine: React.FC<SchoolHealthScoreEngineProps> = ({
  initialScore,
  schoolId
}) => {
  // Simulator State
  const [academicHealth, setAcademicHealth] = useState(initialScore.academicHealth);
  const [attendanceHealth, setAttendanceHealth] = useState(initialScore.attendanceHealth);
  const [teacherAttendance, setTeacherAttendance] = useState(initialScore.teacherAttendanceRate);
  const [assignmentCompletion, setAssignmentCompletion] = useState(initialScore.assignmentCompletionRate);
  const [lessonCompletion, setLessonCompletion] = useState(initialScore.lessonCompletionRate);
  const [behaviourHealth, setBehaviourHealth] = useState(initialScore.behaviourHealth);
  const [parentEngagement, setParentEngagement] = useState(initialScore.parentEngagementRate);
  const [curriculumCompletion, setCurriculumCompletion] = useState(initialScore.curriculumCompletionRate);
  const [mockReadiness, setMockReadiness] = useState(initialScore.mockExamReadinessRate);
  const [interventionSuccess, setInterventionSuccess] = useState(initialScore.interventionSuccessRate);

  // Derived overall score calculation
  const [computedOverallScore, setComputedOverallScore] = useState(initialScore.overallScore);

  useEffect(() => {
    // Interactive scenario simulator formula
    const weightedScore = Math.round(
      (academicHealth * 0.2) +
      (attendanceHealth * 0.15) +
      (teacherAttendance * 0.1) +
      (assignmentCompletion * 0.1) +
      (lessonCompletion * 0.1) +
      (behaviourHealth * 0.05) +
      (parentEngagement * 0.1) +
      (curriculumCompletion * 0.05) +
      (mockReadiness * 0.1) +
      (interventionSuccess * 0.05)
    );
    setComputedOverallScore(weightedScore);
  }, [
    academicHealth,
    attendanceHealth,
    teacherAttendance,
    assignmentCompletion,
    lessonCompletion,
    behaviourHealth,
    parentEngagement,
    curriculumCompletion,
    mockReadiness,
    interventionSuccess
  ]);

  const getRatingLabel = (score: number) => {
    if (score >= 85) return { text: "Excellent Health", color: "bg-emerald-50 text-emerald-800 border-emerald-250", fill: "bg-emerald-600" };
    if (score >= 70) return { text: "Good Standings", color: "bg-indigo-50 text-indigo-800 border-indigo-200", fill: "bg-indigo-600" };
    if (score >= 50) return { text: "Needs Minor Alignment", color: "bg-amber-50 text-amber-800 border-amber-200", fill: "bg-amber-600" };
    return { text: "Critical Alert Status", color: "bg-rose-50 text-rose-800 border-rose-200", fill: "bg-rose-600" };
  };

  const rating = getRatingLabel(computedOverallScore);

  const handleReset = () => {
    setAcademicHealth(initialScore.academicHealth);
    setAttendanceHealth(initialScore.attendanceHealth);
    setTeacherAttendance(initialScore.teacherAttendanceRate);
    setAssignmentCompletion(initialScore.assignmentCompletionRate);
    setLessonCompletion(initialScore.lessonCompletionRate);
    setBehaviourHealth(initialScore.behaviourHealth);
    setParentEngagement(initialScore.parentEngagementRate);
    setCurriculumCompletion(initialScore.curriculumCompletionRate);
    setMockReadiness(initialScore.mockExamReadinessRate);
    setInterventionSuccess(initialScore.interventionSuccessRate);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-6 text-xs" id="school-health-score-engine">
      
      {/* HEADER PANELS */}
      <div className="flex justify-between items-center border-b border-slate-150 pb-3 flex-wrap gap-3">
        <div>
          <h3 className="font-display font-bold text-slate-900 text-base flex items-center gap-1.5">
            <Activity className="text-emerald-800 animate-pulse" size={18} />
            School Health Diagnostic Scorecard
          </h3>
          <p className="text-slate-500 text-[11px]">Deploying continuous multidimensional assessments to measure school performance and model alignment scenarios.</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="bg-white border border-slate-200 text-slate-600 font-bold py-1.5 px-3 rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            Reset to Real Values
          </button>
          <button
            onClick={handlePrint}
            className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-1.5 px-3.5 rounded-lg flex items-center gap-1.5 shadow-sm cursor-pointer transition text-[11px]"
          >
            <Printer size={13} />
            Export Health Diagnostics
          </button>
        </div>
      </div>

      {/* OVERALL HEALTH SCORE & SCENARIO COMPARISON */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* BIG CIRCLE SCORE DISPLAY */}
        <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 opacity-5">
            <Activity size={120} />
          </div>

          <div className="space-y-1 z-10">
            <span className="font-bold text-slate-400 font-mono text-[10px] uppercase tracking-wider block">Computed Institutional Health</span>
            <div className="flex items-center justify-center gap-2">
              <span className="text-4xl font-black text-slate-800 font-mono">{computedOverallScore}</span>
              <span className="text-slate-400 font-mono text-xl">/ 100</span>
            </div>
            <div className={`mt-2 py-1 px-3.5 rounded-full inline-block border font-bold text-[10px] ${rating.color}`}>
              {rating.text}
            </div>
          </div>

          <div className="space-y-2 pt-6 border-t border-slate-200/60 text-left z-10">
            <span className="font-bold text-slate-700 block text-[9.5px] uppercase font-mono">Continuous Diagnostic Rating</span>
            <p className="text-slate-500 text-[10.5px] leading-relaxed">
              {computedOverallScore >= 85 
                ? "This school is functioning in peak efficiency across continuous syllabus completions, student risk recovery matrices, and parent alignment indices." 
                : computedOverallScore >= 70 
                ? "Active standings are stable, but minor curriculum alignment and targeted remedial tutorials are advised to secure the JHS 3 mock BECE forecasts." 
                : "Active standings indicate critical gaps. Urgent parent engagement workshops and administrative tutor mentorship reviews are highly recommended."}
            </p>
          </div>
        </div>

        {/* SCENARIO SLIDERS */}
        <div className="lg:col-span-8 border border-slate-200 rounded-xl p-5 space-y-4">
          <h4 className="font-bold text-slate-900 text-xs uppercase font-mono tracking-wider flex items-center gap-1.5 border-b border-slate-150 pb-2">
            <Sliders className="text-emerald-800" size={14} />
            Interactive Scenario Alignment Simulator
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Academic Health */}
            <div className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>Academic Outcomes Health</span>
                <span className="font-mono text-emerald-800">{academicHealth}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={academicHealth}
                onChange={e => setAcademicHealth(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer"
              />
            </div>

            {/* Attendance Health */}
            <div className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>Student Presence Index</span>
                <span className="font-mono text-emerald-800">{attendanceHealth}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={attendanceHealth}
                onChange={e => setAttendanceHealth(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer"
              />
            </div>

            {/* Teacher Attendance */}
            <div className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>Teacher attendance Rate</span>
                <span className="font-mono text-emerald-800">{teacherAttendance}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={teacherAttendance}
                onChange={e => setTeacherAttendance(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer"
              />
            </div>

            {/* Assignment completion */}
            <div className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>Homework Completion Rate</span>
                <span className="font-mono text-emerald-800">{assignmentCompletion}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={assignmentCompletion}
                onChange={e => setAssignmentCompletion(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer"
              />
            </div>

            {/* Lesson Completion */}
            <div className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>Syllabus Completion Index</span>
                <span className="font-mono text-emerald-800">{lessonCompletion}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={lessonCompletion}
                onChange={e => setLessonCompletion(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer"
              />
            </div>

            {/* Behavior Health */}
            <div className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>Classroom Discipline Index</span>
                <span className="font-mono text-emerald-800">{behaviourHealth}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={behaviourHealth}
                onChange={e => setBehaviourHealth(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer"
              />
            </div>

            {/* Parent Engagement */}
            <div className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>Parent Portal Alignment</span>
                <span className="font-mono text-emerald-800">{parentEngagement}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={parentEngagement}
                onChange={e => setParentEngagement(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer"
              />
            </div>

            {/* Curriculum Completion */}
            <div className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>WAEC Blueprint Alignment</span>
                <span className="font-mono text-emerald-800">{curriculumCompletion}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={curriculumCompletion}
                onChange={e => setCurriculumCompletion(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer"
              />
            </div>

            {/* Mock Exam readiness */}
            <div className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>Mock BECE Readiness Index</span>
                <span className="font-mono text-emerald-800">{mockReadiness}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={mockReadiness}
                onChange={e => setMockReadiness(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer"
              />
            </div>

            {/* Intervention Success */}
            <div className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>Risk Remedials Success Rate</span>
                <span className="font-mono text-emerald-800">{interventionSuccess}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={interventionSuccess}
                onChange={e => setInterventionSuccess(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer"
              />
            </div>

          </div>
        </div>

      </div>

      {/* DETAILED ACTIONABLE RECOMMENDATIONS */}
      <div className="space-y-3.5">
        <h4 className="font-display font-bold text-slate-900 text-xs flex items-center gap-1.5 border-b border-slate-100 pb-2">
          <Lightbulb className="text-amber-500 fill-amber-500" size={15} />
          School-wide Actionable Strategic Recommendations
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {initialScore.recommendations.map((rec, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-150 rounded-xl p-3.5 space-y-1">
              <div className="flex justify-between items-start">
                <span className="font-bold text-[10px] text-slate-400 font-mono uppercase tracking-wider">STRATEGY {idx + 1}</span>
                <CheckCircle2 className="text-emerald-700 shrink-0" size={14} />
              </div>
              <p className="text-slate-700 font-semibold leading-relaxed pt-1.5">{rec}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start gap-2.5">
        <span className="text-amber-600 text-sm font-bold">⚠️</span>
        <p className="text-amber-800 text-[10px] leading-relaxed">
          <strong>Strategic Data Isolation Compliance:</strong> In strict adherence to administrative privacy protocols, this dashboard is designed solely for academic and continuous administrative evaluation. Under no circumstances will any student fee balances, outstanding tuition payments, invoices, or financial receipts be rendered inside this educational analytics workspace.
        </p>
      </div>

    </div>
  );
};
