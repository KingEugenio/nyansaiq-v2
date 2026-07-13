import React, { useState } from "react";
import { 
  Building2, 
  Users, 
  GraduationCap, 
  Smartphone, 
  DollarSign, 
  Calendar, 
  BookMarked, 
  HardHat, 
  FileText, 
  Send, 
  Layers, 
  ShieldCheck, 
  Plus, 
  Trash2, 
  Lock, 
  Sparkles, 
  Eye, 
  Mail, 
  Bell, 
  CheckCircle, 
  AlertTriangle,
  Info,
  ChevronRight,
  Shield,
  FileSpreadsheet,
  Palette,
  Award,
  Activity,
  Coins,
  Package,
  Book
} from "lucide-react";
import { 
  School, 
  Branch, 
  AcademicCalendarEvent, 
  Student, 
  Teacher, 
  DisciplineIncident, 
  FeeReceipt, 
  LibraryBook, 
  SchoolAsset, 
  AuditLog,
  BillingInvoice,
  SupportTicket,
  BroadcastAnnouncement,
  RolePermission,
  Department,
  ReportChangeRequest,
  ReportVersionHistory,
  StudentIntervention,
  CustomSubject,
  Timetable,
  TeacherPerformanceMetrics,
  SchoolHealthScore
} from "../types";
import { SchoolFeeChart, SchoolAttendanceChart } from "./AnalyticsCharts";
import { ReportDesignerHub } from "./ReportDesignerHub";
import { SubjectManagementSystem } from "./SubjectManagementSystem";
import { TimetableManager } from "./TimetableManager";
import { InterventionEngine } from "./InterventionEngine";
import { ParentSuccessDashboard } from "./ParentSuccessDashboard";
import { TeacherPerformanceDashboard } from "./TeacherPerformanceDashboard";
import { SchoolHealthScoreEngine } from "./SchoolHealthScoreEngine";
import { AISchoolConsultant } from "./AISchoolConsultant";
import { SupportCenter } from "./SupportCenter";
import { 
  StudentRegistersSkeleton,
  FacultyStaffSkeleton,
  RBACSkeleton,
  BillingSkeleton,
  AIInterventionsSkeleton,
  SchoolHealthSkeleton,
  SubjectsTimetableSkeleton,
  AIConsultantSkeleton,
  GradeCorrectionsSkeleton,
  ReportDesignerSkeleton,
  TableSkeleton
} from "./SkeletonLoader";

interface SchoolAdminViewProps {
  activeSchool: School;
  schools: School[];
  branches: Branch[];
  events: AcademicCalendarEvent[];
  students: Student[];
  teachers: Teacher[];
  incidents: DisciplineIncident[];
  fees: FeeReceipt[];
  books: LibraryBook[];
  assets: SchoolAsset[];
  audits: AuditLog[];
  invoices: BillingInvoice[];
  tickets: SupportTicket[];
  announcements: BroadcastAnnouncement[];
  rolePermissions: RolePermission[];
  departments: Department[];
  currentRole: string;
  reportChangeRequests?: ReportChangeRequest[];
  reportVersionHistory?: ReportVersionHistory[];
  interventions?: StudentIntervention[];
  customSubjects?: CustomSubject[];
  timetables?: Timetable[];
  teacherPerformance?: TeacherPerformanceMetrics[];
  schoolHealthScores?: SchoolHealthScore[];
  onAddSubject?: (subject: Omit<CustomSubject, "id">) => void;
  onUpdateSubject?: (id: string, updates: Partial<CustomSubject>) => void;
  onAddTimetable?: (timetable: Timetable) => void;
  onUpdateTimetable?: (id: string, updates: Partial<Timetable>) => void;
  onDeleteTimetable?: (id: string) => void;
  onUpdateIntervention?: (id: string, updates: Partial<StudentIntervention>) => void;
  onAddInterventionOutcome?: (interventionId: string, outcome: { date: string; notes: string; status: any; recordedBy: string }) => void;
  onAddTicketReply?: (ticketId: string, reply: { sender: "School Admin" | "Super Admin"; message: string }) => void;
  onUpdateSchoolSubscription: (id: string, updates: Partial<School>) => void;
  onAdmitStudent: (name: string, index: string, grade: Student["grade"], guardian: string, guardianPhone: string, dept?: string, classGrp?: string) => void;
  onAddTeacher: (name: string, specialization: string, email: string, phone: string, dept: string) => void;
  onAddDepartment: (name: string, headName: string) => void;
  onAddEvent: (title: string, date: string, type: AcademicCalendarEvent["type"]) => void;
  onAddAnnouncement: (title: string, message: string, target: BroadcastAnnouncement["targetGroup"], channel: BroadcastAnnouncement["channel"], type: BroadcastAnnouncement["type"]) => void;
  onAddTicket: (subject: string, message: string, category: SupportTicket["category"]) => void;
  onUpdatePermissions: (role: string, field: keyof RolePermission["permissions"], value: boolean) => void;
  onProcessSchoolBillingPayment: (amount: number, method: string) => void;
  onHandleReportChangeRequest?: (requestId: string, status: "Approved" | "Rejected" | "ClarificationRequested", adminComments?: string) => void;
  onTabChange?: (tab: string) => void;
  onAddBook?: (book: Omit<LibraryBook, "id">) => void;
  onUpdateBook?: (id: string, updates: Partial<LibraryBook>) => void;
  onAddAsset?: (asset: Omit<SchoolAsset, "id">) => void;
  onUpdateAsset?: (id: string, updates: Partial<SchoolAsset>) => void;
  onPayWardFees?: (studentId: string, amount: number, method: string) => void;
}

export const SchoolAdminView: React.FC<SchoolAdminViewProps> = ({
  activeSchool,
  schools,
  branches,
  events,
  students,
  teachers,
  incidents,
  fees,
  books,
  assets,
  audits,
  invoices,
  tickets,
  announcements,
  rolePermissions,
  departments,
  currentRole,
  reportChangeRequests = [],
  reportVersionHistory = [],
  interventions = [],
  customSubjects = [],
  timetables = [],
  teacherPerformance = [],
  schoolHealthScores = [],
  onAddSubject = () => {},
  onUpdateSubject = () => {},
  onAddTimetable = () => {},
  onUpdateTimetable = () => {},
  onDeleteTimetable = () => {},
  onUpdateIntervention = () => {},
  onAddInterventionOutcome = () => {},
  onAddTicketReply = () => {},
  onUpdateSchoolSubscription,
  onAdmitStudent,
  onAddTeacher,
  onAddDepartment,
  onAddEvent,
  onAddAnnouncement,
  onAddTicket,
  onUpdatePermissions,
  onProcessSchoolBillingPayment,
  onHandleReportChangeRequest,
  onTabChange,
  onAddBook = (_book: Omit<LibraryBook, "id">) => {},
  onUpdateBook = (_id: string, _updates: Partial<LibraryBook>) => {},
  onAddAsset = (_asset: Omit<SchoolAsset, "id">) => {},
  onUpdateAsset = (_id: string, _updates: Partial<SchoolAsset>) => {},
  onPayWardFees = (_studentId: string, _amount: number, _method: string) => {}
}) => {
  // Navigation
  const [activeTab, setActiveTab] = useState<
    | "students" 
    | "teachers" 
    | "rbac" 
    | "billing" 
    | "communication" 
    | "departments" 
    | "advanced" 
    | "support" 
    | "grade-corrections" 
    | "library" 
    | "inventory" 
    | "report-designer"
    | "subjects"
    | "timetable"
    | "interventions"
    | "teacher-performance"
    | "school-health"
    | "ai-consultant"
    | "student-fees"
  >("students");

  const [isTabLoading, setIsTabLoading] = useState(false);
  const [loadingTab, setLoadingTab] = useState<string>("students");

  const handleTabChange = (tabId: typeof activeTab) => {
    if (tabId === activeTab) return;
    setIsTabLoading(true);
    setLoadingTab(tabId);
    setTimeout(() => {
      setActiveTab(tabId);
      setIsTabLoading(false);
    }, 450);
  };

  const renderTabSkeleton = (tabId: string) => {
    switch (tabId) {
      case "students":
        return <StudentRegistersSkeleton />;
      case "teachers":
        return <FacultyStaffSkeleton />;
      case "rbac":
        return <RBACSkeleton />;
      case "billing":
      case "student-fees":
        return <BillingSkeleton />;
      case "interventions":
        return <AIInterventionsSkeleton />;
      case "school-health":
      case "teacher-performance":
        return <SchoolHealthSkeleton />;
      case "subjects":
      case "timetable":
        return <SubjectsTimetableSkeleton />;
      case "ai-consultant":
        return <AIConsultantSkeleton />;
      case "grade-corrections":
        return <GradeCorrectionsSkeleton />;
      case "report-designer":
        return <ReportDesignerSkeleton />;
      case "communication":
      case "departments":
      case "library":
      case "inventory":
      case "support":
      default:
        return <TableSkeleton />;
    }
  };

  const [adminDecisionComments, setAdminDecisionComments] = useState<Record<string, string>>({});
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);

  React.useEffect(() => {
    if (onTabChange) {
      onTabChange(activeTab);
    }
  }, [activeTab, onTabChange]);

  React.useEffect(() => {
    const tabs = [
      { id: "students", roles: ["school-admin", "vice-admin", "registrar"] },
      { id: "teachers", roles: ["school-admin", "vice-admin"] },
      { id: "rbac", roles: ["school-admin"] },
      { id: "billing", roles: ["school-admin", "accountant"] },
      { id: "communication", roles: ["school-admin", "vice-admin", "receptionist"] },
      { id: "departments", roles: ["school-admin", "vice-admin", "registrar", "receptionist"] },
      { id: "grade-corrections", roles: ["school-admin", "vice-admin"] },
      { id: "library", roles: ["school-admin", "librarian"] },
      { id: "inventory", roles: ["school-admin", "vice-admin", "storekeeper"] },
      { id: "report-designer", roles: ["school-admin", "vice-admin"] },
      { id: "subjects", roles: ["school-admin", "vice-admin", "registrar"] },
      { id: "timetable", roles: ["school-admin", "vice-admin", "registrar"] },
      { id: "interventions", roles: ["school-admin", "vice-admin"] },
      { id: "teacher-performance", roles: ["school-admin", "vice-admin"] },
      { id: "school-health", roles: ["school-admin", "vice-admin"] },
      { id: "ai-consultant", roles: ["school-admin", "vice-admin"] },
      { id: "student-fees", roles: ["school-admin", "accountant"] },
      { id: "support", roles: ["school-admin", "vice-admin", "registrar", "accountant", "librarian", "receptionist", "storekeeper"] }
    ];
    
    const role = currentRole || "school-admin";
    const allowed = tabs.filter(t => t.roles.includes(role)).map(t => t.id);
    if (!allowed.includes(activeTab)) {
      if (allowed.length > 0) {
        setActiveTab(allowed[0] as any);
      }
    }
  }, [currentRole, activeTab]);

  // Filter lists based on multi-tenant activeSchoolId
  const activeSchoolStudents = students.filter(s => s.schoolId === activeSchool.id);
  const activeSchoolTeachers = teachers.filter(t => t.schoolId === activeSchool.id);
  const activeSchoolBranches = branches.filter(b => b.schoolId === activeSchool.id);
  const activeSchoolEvents = events.filter(e => e.schoolId === activeSchool.id);
  const activeSchoolFees = fees.filter(f => f.schoolId === activeSchool.id);
  const activeSchoolBooks = books.filter(b => b.schoolId === activeSchool.id);
  const activeSchoolAssets = assets.filter(a => a.schoolId === activeSchool.id);
  const activeSchoolDepartments = departments.filter(d => d.schoolId === activeSchool.id);
  const activeSchoolInvoices = invoices.filter(i => i.schoolId === activeSchool.id);
  const activeSchoolTickets = tickets.filter(t => t.schoolId === activeSchool.id);

  // Form states
  const [newStudentName, setNewStudentName] = useState("");
  const [newStudentIndex, setNewStudentIndex] = useState("");
  const [newStudentGrade, setNewStudentGrade] = useState<Student["grade"]>("JHS 3");
  const [newStudentGuardian, setNewStudentGuardian] = useState("");
  const [newStudentGuardianPhone, setNewStudentGuardianPhone] = useState("");
  const [newStudentGuardianEmail, setNewStudentGuardianEmail] = useState("");
  const [newStudentDept, setNewStudentDept] = useState("");
  const [newStudentClass, setNewStudentClass] = useState("");

  const [newTeacherName, setNewTeacherName] = useState("");
  const [newTeacherSpecialty, setNewTeacherSpecialty] = useState("");
  const [newTeacherEmail, setNewTeacherEmail] = useState("");
  const [newTeacherPhone, setNewTeacherPhone] = useState("");
  const [newTeacherDept, setNewTeacherDept] = useState("");

  const [newDeptName, setNewDeptName] = useState("");
  const [newDeptHead, setNewDeptHead] = useState("");

  const [newEventTitle, setNewEventTitle] = useState("");
  const [newEventDate, setNewEventDate] = useState("");
  const [newEventType, setNewEventType] = useState<AcademicCalendarEvent["type"]>("academic");

  const [commTitle, setCommTitle] = useState("");
  const [commMessage, setCommMessage] = useState("");
  const [commTarget, setCommTarget] = useState<BroadcastAnnouncement["targetGroup"]>("All");
  const [commChannel, setCommChannel] = useState<BroadcastAnnouncement["channel"]>("In-App");
  const [commType, setCommType] = useState<BroadcastAnnouncement["type"]>("general");

  const [tickSubj, setTickSubj] = useState("");
  const [tickMsg, setTickMsg] = useState("");
  const [tickCat, setTickCat] = useState<SupportTicket["category"]>("Technical");

  // Payment Simulation
  const [momoNumber, setMomoNumber] = useState("+233 ");
  const [payAmount, setPayAmount] = useState<number>(500);
  const [payMethod, setPayMethod] = useState("MTN Mobile Money");
  const [paySuccess, setPaySuccess] = useState(false);

  // --- Library Management State Variables ---
  const [libBookSearch, setLibBookSearch] = useState("");
  const [libBookTitle, setLibBookTitle] = useState("");
  const [libBookAuthor, setLibBookAuthor] = useState("");
  const [libBookIsbn, setLibBookIsbn] = useState("");
  const [libBookQuantity, setLibBookQuantity] = useState<number>(30);
  const [libBookCategory, setLibBookCategory] = useState("Languages");

  const [loanBookId, setLoanBookId] = useState("");
  const [loanStudentId, setLoanStudentId] = useState("");

  // --- Asset Storekeeper State Variables ---
  const [assetSearch, setAssetSearch] = useState("");
  const [assetFilterCondition, setAssetFilterCondition] = useState("");
  
  const [newAssetName, setNewAssetName] = useState("");
  const [newAssetCategory, setNewAssetCategory] = useState<SchoolAsset["category"]>("IT");
  const [newAssetSerialNumber, setNewAssetSerialNumber] = useState("");
  const [newAssetValue, setNewAssetValue] = useState<number>(500);
  const [newAssetCustodian, setNewAssetCustodian] = useState("");
  const [newAssetLocation, setNewAssetLocation] = useState("");
  const [newAssetCondition, setNewAssetCondition] = useState<SchoolAsset["status"]>("Excellent");

  // --- Student Fees & Payments Ledger States ---
  const [feesSearch, setFeesSearch] = useState("");
  const [recordFeesStudentId, setRecordFeesStudentId] = useState("");
  const [recordFeesAmount, setRecordFeesAmount] = useState<number>(450);
  const [recordFeesMethod, setRecordFeesMethod] = useState<"Mobile Money" | "Bank Transfer" | "Cash">("Mobile Money");
  const [recordFeesRef, setRecordFeesRef] = useState("");

  // Feature Lock verification
  const isFeatureLocked = (moduleName: string) => {
    const plan = activeSchool.subscriptionPlan;
    if (plan === "Pro") return false; // Pro has 100% unlocked
    if (plan === "Premium") {
      // Premium locks multi-campus support and advanced custom builder
      return moduleName === "multi-campus";
    }
    if (plan === "Basic") {
      // Basic locks online admissions, fee management system, library, inventory, AI forecast and multi-campus
      return [
        "admissions",
        "finance",
        "library",
        "inventory",
        "ai-insights",
        "multi-campus",
        "custom-reports"
      ].includes(moduleName);
    }
    return false;
  };

  // Submit Handlers
  const handleAdmissionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName || !newStudentIndex) return;
    onAdmitStudent(
      newStudentName, 
      newStudentIndex, 
      newStudentGrade, 
      newStudentGuardian, 
      newStudentGuardianPhone,
      newStudentDept || "General",
      newStudentClass || `${newStudentGrade} Alpha`
    );
    setNewStudentName("");
    setNewStudentIndex("");
    setNewStudentGuardian("");
    setNewStudentGuardianPhone("");
    setNewStudentGuardianEmail("");
    alert("Pupil account instantiated successfully!");
  };

  const handleTeacherSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeacherName || !newTeacherSpecialty) return;
    onAddTeacher(newTeacherName, newTeacherSpecialty, newTeacherEmail, newTeacherPhone, newTeacherDept);
    setNewTeacherName("");
    setNewTeacherSpecialty("");
    setNewTeacherEmail("");
    setNewTeacherPhone("");
    alert("Academic faculty record appended!");
  };

  const handleDeptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeptName) return;
    onAddDepartment(newDeptName, newDeptHead);
    setNewDeptName("");
    setNewDeptHead("");
    alert("Academic department initialized.");
  };

  const handleEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle || !newEventDate) return;
    onAddEvent(newEventTitle, newEventDate, newEventType);
    setNewEventTitle("");
    setNewEventDate("");
    alert("Term calendar updated!");
  };

  const handleBroadcastSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commTitle || !commMessage) return;
    onAddAnnouncement(commTitle, commMessage, commTarget, commChannel, commType);
    setCommTitle("");
    setCommMessage("");
    alert("Announcement successfully dispatched via selected channels!");
  };

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tickSubj || !tickMsg) return;
    onAddTicket(tickSubj, tickMsg, tickCat);
    setTickSubj("");
    setTickMsg("");
    alert("SaaS Support Center ticket dispatched to our engineering team!");
  };

  const handleProcessBillingPayment = (e: React.FormEvent) => {
    e.preventDefault();
    onProcessSchoolBillingPayment(payAmount, payMethod);
    setPaySuccess(true);
    setTimeout(() => setPaySuccess(false), 5000);
    alert(`Billing system: GH₵${payAmount} processed via ${payMethod}. Ledger updated.`);
  };

  return (
    <div className="space-y-6">
      
      {/* activeSchool Details Header */}
      <div className="bg-emerald-950 text-white rounded-xl p-5 shadow-lg border-b-4 border-amber-400">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <span className="bg-amber-400 text-emerald-950 text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
              SaaS Tenant Profile: {activeSchool.code}
            </span>
            <h2 className="text-3xl font-display font-extrabold tracking-tight text-white">{activeSchool.name}</h2>
            <p className="text-emerald-200 text-xs mt-0.5">
              {activeSchool.location} • Plan: <span className="text-amber-300 font-bold uppercase">{activeSchool.subscriptionPlan}</span> • Node Status: <span className="font-bold underline">{activeSchool.subscriptionStatus}</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="text-right hidden sm:block">
              <span className="text-[10px] text-emerald-300 font-mono block">Tenant storage quota</span>
              <span className="text-xs font-mono font-bold text-white">{activeSchool.storageUsedGb} GB / {activeSchool.storageLimitGb} GB</span>
            </div>
            <div className="w-1.5 h-10 bg-emerald-800 rounded"></div>
            <div className="bg-emerald-900/60 p-2 rounded-lg border border-emerald-800 text-amber-400">
              <Building2 size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Basic Plan Feature Lock Banner Indicator */}
      {activeSchool.subscriptionPlan === "Basic" && (
        <div className="bg-amber-400/10 border border-amber-300/30 rounded-xl p-4 text-xs text-slate-700 flex items-start gap-3">
          <AlertTriangle className="text-amber-600 flex-shrink-0 mt-0.5" size={16} />
          <div className="space-y-1">
            <span className="font-bold text-slate-900 block flex items-center gap-1">
              Basic Plan Limits Imposed
            </span>
            <p className="text-[11px] leading-relaxed">
              Your school is currently registered on our <strong>Basic Tier</strong>. Advanced modules like admissions registers, digital library log books, full inventory ledgers, and AI-powered academic outcomes predictions are currently locked. 
              <button 
                onClick={() => handleTabChange("billing")}
                className="text-emerald-800 font-bold underline ml-1 cursor-pointer"
              >
                Upgrade to Pro plan to unlock 100% features.
              </button>
            </p>
          </div>
        </div>
      )}

      {/* Multi-Tab Module Selector */}
      <div className="border-b border-slate-200 flex flex-wrap gap-1 bg-slate-50/50 p-1 rounded-xl">
        {[
          { id: "students", label: "Student Registers", icon: GraduationCap, roles: ["school-admin", "vice-admin", "registrar"] },
          { id: "teachers", label: "Faculty & Staff", icon: Users, roles: ["school-admin", "vice-admin"] },
          { id: "rbac", label: "Role Permissions (RBAC)", icon: ShieldCheck, roles: ["school-admin"] },
          { id: "billing", label: "My Billing & Invoices", icon: DollarSign, roles: ["school-admin", "accountant"] },
          { id: "student-fees", label: "Student Fees Ledger", icon: Coins, roles: ["school-admin", "accountant"] },
          { id: "communication", label: "Communication Hub", icon: Send, roles: ["school-admin", "vice-admin", "receptionist"] },
          { id: "departments", label: "Departments & Calendar", icon: Layers, roles: ["school-admin", "vice-admin", "registrar", "receptionist"] },
          { id: "subjects", label: "Subject Settings", icon: BookMarked, roles: ["school-admin", "vice-admin", "registrar"] },
          { id: "timetable", label: "School Timetables", icon: Calendar, roles: ["school-admin", "vice-admin", "registrar"] },
          { id: "interventions", label: "AI Student Interventions", icon: AlertTriangle, roles: ["school-admin", "vice-admin"] },
          { id: "teacher-performance", label: "Teacher Performance", icon: Award, roles: ["school-admin", "vice-admin"] },
          { id: "school-health", label: "School Health Index", icon: Activity, roles: ["school-admin", "vice-admin"] },
          { id: "ai-consultant", label: "NyansaiQ Consultant", icon: Sparkles, roles: ["school-admin", "vice-admin"] },
          { id: "grade-corrections", label: "Grade Corrections Desk", icon: FileText, roles: ["school-admin", "vice-admin"] },
          { id: "library", label: "Library Books Log", icon: BookMarked, roles: ["school-admin", "librarian"] },
          { id: "inventory", label: "Assets & Resources", icon: HardHat, roles: ["school-admin", "vice-admin", "storekeeper"] },
          { id: "report-designer", label: "Report Designer Hub", icon: Palette, roles: ["school-admin", "vice-admin"] },
          { id: "support", label: "Contact SaaS Support", icon: Info, roles: ["school-admin", "vice-admin", "registrar", "accountant", "librarian", "receptionist", "storekeeper"] }
        ].filter(t => t.roles.includes(currentRole || "school-admin")).map(t => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => handleTabChange(t.id as any)}
              className={`px-3 py-1.5 border border-slate-200 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1 cursor-pointer ${
                activeTab === t.id
                  ? "bg-emerald-800 text-white border-emerald-800 shadow-sm"
                  : "bg-white text-slate-600 hover:text-slate-800 hover:bg-slate-50"
              }`}
            >
              <Icon size={12} />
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
          {/* TAB 1: Student Registers & Admissions (Basic Plan limits Admissions form) */}
          {activeTab === "students" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Admissions Form Column (with lock cover if Basic plan) */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4 relative">
              {isFeatureLocked("admissions") && (
                <div className="absolute inset-0 bg-slate-100/90 backdrop-blur-xs z-10 rounded-xl flex flex-col justify-center items-center p-6 text-center space-y-3">
                  <Lock className="text-amber-500" size={32} />
                  <div>
                    <span className="font-bold text-slate-900 block text-xs uppercase tracking-wider">Admissions Module Locked</span>
                    <p className="text-[11px] text-slate-500 max-w-xs mt-1 leading-relaxed">
                      Instant online JHS student enrollment registers are available on Premium & Pro subscription tiers.
                    </p>
                  </div>
                  <button 
                    onClick={() => setActiveTab("billing")}
                    className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-[11px] px-3.5 py-1.5 rounded shadow cursor-pointer"
                  >
                    Upgrade SaaS Plan
                  </button>
                </div>
              )}

              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <Plus size={16} className="text-emerald-700" />
                <h3 className="font-display font-bold text-slate-900 text-sm">Admit New Pupil Candidate</h3>
              </div>

              <form onSubmit={handleAdmissionSubmit} className="space-y-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Pupil Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ama Asantewaa Mensah"
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Index (10 digits)</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 0101080039"
                      value={newStudentIndex}
                      onChange={(e) => setNewStudentIndex(e.target.value)}
                      className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-800 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Form Grade</label>
                    <select
                      value={newStudentGrade}
                      onChange={(e) => setNewStudentGrade(e.target.value as any)}
                      className="w-full text-xs border border-slate-200 rounded p-1.5"
                    >
                      <option value="JHS 1">JHS Form 1</option>
                      <option value="JHS 2">JHS Form 2</option>
                      <option value="JHS 3">JHS Form 3 (Mock)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Department</label>
                    <select
                      value={newStudentDept}
                      onChange={(e) => setNewStudentDept(e.target.value)}
                      className="w-full text-xs border border-slate-200 rounded p-1.5"
                    >
                      <option value="">General Academic</option>
                      {activeSchoolDepartments.map(d => (
                        <option key={d.id} value={d.name}>{d.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Classroom Group</label>
                    <input
                      type="text"
                      placeholder="e.g. JHS 3 Blue"
                      value={newStudentClass}
                      onChange={(e) => setNewStudentClass(e.target.value)}
                      className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Guardian Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Frank Mensah"
                    value={newStudentGuardian}
                    onChange={(e) => setNewStudentGuardian(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Guardian Telephone</label>
                  <input
                    type="text"
                    required
                    placeholder="+233 24 111 2222"
                    value={newStudentGuardianPhone}
                    onChange={(e) => setNewStudentGuardianPhone(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs py-2 rounded-lg transition-colors cursor-pointer"
                >
                  Confirm Pupil Enrollment
                </button>
              </form>
            </div>

            {/* Students List Column */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <GraduationCap className="text-emerald-800" size={18} />
                  <h3 className="font-display font-bold text-slate-900 text-sm">Tenant Pupil Registers</h3>
                </div>
                <span className="text-[10px] font-mono text-slate-400">Total Enrolled: {activeSchoolStudents.length} / {activeSchool.studentLimit} limit</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-600">
                  <thead>
                    <tr className="text-[10px] text-slate-400 uppercase font-mono border-b border-slate-100 pb-2">
                      <th className="py-2 px-1">Pupil Name</th>
                      <th className="py-2 px-1">Index Number</th>
                      <th className="py-2 px-1">Class Grade</th>
                      <th className="py-2 px-1">Guardian contact</th>
                      <th className="py-2 px-1">Attendance</th>
                      <th className="py-2 px-1 text-right">Term Fee Balance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {activeSchoolStudents.map((st) => (
                      <tr key={st.id} className="hover:bg-slate-50/50">
                        <td className="py-2.5 px-1 font-bold text-slate-900">
                          <span className="flex items-center gap-1">
                            {st.name}
                            {st.isAtRisk && <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-ping" title="At risk candidate"></span>}
                          </span>
                        </td>
                        <td className="py-2.5 px-1 font-mono text-[11px] text-slate-500">{st.indexNumber}</td>
                        <td className="py-2.5 px-1">{st.grade} ({st.classGroup || "General"})</td>
                        <td className="py-2.5 px-1 text-slate-500">
                          <span className="block font-medium text-slate-700">{st.guardianName}</span>
                          <span className="text-[10px] font-mono">{st.guardianPhone}</span>
                        </td>
                        <td className="py-2.5 px-1 font-mono font-bold text-slate-900">{st.attendancePercentage}%</td>
                        <td className="py-2.5 px-1 text-right font-mono font-bold text-slate-900">
                          {st.feeBalance > 0 ? (
                            <span className="text-rose-600">GH₵ {st.feeBalance}</span>
                          ) : (
                            <span className="text-emerald-700">Settled</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* School-Wide Student Attendance Rates Analysis */}
            <div className="lg:col-span-3">
              <SchoolAttendanceChart 
                studentsList={activeSchoolStudents.map(st => ({
                  name: st.name,
                  attendanceRate: st.attendancePercentage
                }))} 
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Faculty & Staff */}
      {activeTab === "teachers" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          
          {/* Add Teacher form */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4 h-fit">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Plus size={16} className="text-emerald-700" />
              <h3 className="font-display font-bold text-slate-900 text-sm">Register Faculty Instructor</h3>
            </div>

            <form onSubmit={handleTeacherSubmit} className="space-y-3.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Faculty Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mrs. Comfort Lartey"
                  value={newTeacherName}
                  onChange={(e) => setNewTeacherName(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Curriculum Specialty Course</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Integrated Science"
                  value={newTeacherSpecialty}
                  onChange={(e) => setNewTeacherSpecialty(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. comfort@nyansaiq.com"
                    value={newTeacherEmail}
                    onChange={(e) => setNewTeacherEmail(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Phone Number</label>
                  <input
                    type="text"
                    required
                    placeholder="+233 20..."
                    value={newTeacherPhone}
                    onChange={(e) => setNewTeacherPhone(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Assigned Department</label>
                <select
                  value={newTeacherDept}
                  onChange={(e) => setNewTeacherDept(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded p-1.5"
                >
                  <option value="">Choose department...</option>
                  {activeSchoolDepartments.map(d => (
                    <option key={d.id} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs py-2 rounded-lg transition-colors cursor-pointer"
              >
                Register Faculty Member
              </button>
            </form>
          </div>

          {/* Teacher listing */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Users className="text-emerald-800" size={18} />
              <h3 className="font-display font-bold text-slate-900 text-sm">Certified Academic Staff</h3>
            </div>

            <div className="divide-y divide-slate-100 overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead>
                  <tr className="text-[10px] text-slate-400 uppercase font-mono border-b border-slate-100 pb-2">
                    <th className="py-2 px-1">Staff Member</th>
                    <th className="py-2 px-1">License Code</th>
                    <th className="py-2 px-1">Course Specialty</th>
                    <th className="py-2 px-1">Department</th>
                    <th className="py-2 px-1">SaaS Status</th>
                    <th className="py-2 px-1 text-right">Attendance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {activeSchoolTeachers.map(tch => (
                    <tr key={tch.id} className="hover:bg-slate-50/50">
                      <td className="py-2.5 px-1 font-bold text-slate-900">
                        <div>
                          <span>{tch.name}</span>
                          <span className="text-[10px] text-slate-400 block font-normal">{tch.email} • {tch.phone}</span>
                        </div>
                      </td>
                      <td className="py-2.5 px-1 font-mono text-slate-500">{tch.code}</td>
                      <td className="py-2.5 px-1">{tch.specialization}</td>
                      <td className="py-2.5 px-1">{tch.department || "General Faculty"}</td>
                      <td className="py-2.5 px-1">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                          tch.leaveStatus === "Active" 
                            ? "bg-emerald-100 text-emerald-800" 
                            : "bg-rose-100 text-rose-800"
                        }`}>
                          {tch.leaveStatus}
                        </span>
                      </td>
                      <td className="py-2.5 px-1 text-right font-mono font-bold text-slate-950">{tch.attendanceRate}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Role Permissions (RBAC) */}
      {activeTab === "rbac" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4 animate-fade-in">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <ShieldCheck className="text-emerald-800" size={18} />
            <div>
              <h3 className="font-display font-bold text-slate-900 text-base">Granular Role-Based Access Control (RBAC)</h3>
              <p className="text-slate-500 text-xs mt-0.5">Toggle sub-module authorization matrices across all 11 standardized school roles.</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-[10px] uppercase font-mono border-b border-slate-150">
                  <th className="p-3">NyansaIQ Operational Role</th>
                  <th className="p-3 text-center">Pupil DB</th>
                  <th className="p-3 text-center">Faculty DB</th>
                  <th className="p-3 text-center">Finance/Fee Ledger</th>
                  <th className="p-3 text-center">Timetable</th>
                  <th className="p-3 text-center">Admissions</th>
                  <th className="p-3 text-center">Grading Books</th>
                  <th className="p-3 text-center">Library Logs</th>
                  <th className="p-3 text-center">Asset Register</th>
                  <th className="p-3 text-center">Comm Dispatch</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rolePermissions.map((rp) => (
                  <tr key={rp.role} className="hover:bg-slate-50/50">
                    <td className="p-3 font-bold text-slate-900 whitespace-nowrap">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                        {rp.label}
                      </span>
                    </td>
                    {[
                      { field: "students", label: "Pupils" },
                      { field: "teachers", label: "Faculty" },
                      { field: "finance", label: "Finance" },
                      { field: "timetable", label: "Timetable" },
                      { field: "admissions", label: "Admissions" },
                      { field: "academicRecords", label: "Grading" },
                      { field: "library", label: "Library" },
                      { field: "inventory", label: "Inventory" },
                      { field: "communication", label: "Comm" }
                    ].map(perm => (
                      <td key={perm.field} className="p-3 text-center">
                        <input
                          type="checkbox"
                          disabled={rp.role === "super-admin" || rp.role === "school-admin"} // locks super roles
                          checked={rp.permissions[perm.field as keyof RolePermission["permissions"]]}
                          onChange={(e) => onUpdatePermissions(rp.role, perm.field as any, e.target.checked)}
                          className="w-4 h-4 text-emerald-800 rounded border-slate-300 focus:ring-emerald-700 disabled:opacity-50"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-slate-50 rounded-lg p-3.5 border border-slate-100 text-[11px] text-slate-500 leading-relaxed">
            <span className="font-bold text-slate-700 block mb-0.5">SaaS RBAC Security Mandate</span>
            Only School Administrators and Platform Super Admins can alter role matrices. Unauthorized attempts are automatically logged in the centralized global system audit log.
          </div>
        </div>
      )}

      {/* TAB 4: My Billing & Invoices */}
      {activeTab === "billing" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          
          {/* Active Subscription Plan Details card */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Lock className="text-amber-500" size={16} />
              <h3 className="font-display font-bold text-slate-900 text-sm">Tenant Subscription Billing</h3>
            </div>

            <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 text-white p-5 rounded-xl border-l-4 border-amber-400 space-y-3 shadow-md">
              <span className="text-[10px] font-mono bg-amber-400 text-slate-900 font-extrabold px-2 py-0.5 rounded uppercase">
                {activeSchool.subscriptionPlan} Tier Active
              </span>
              <div>
                <span className="text-slate-300 text-[11px] block">Next Billing Invoice Date</span>
                <span className="text-lg font-display font-bold text-white">
                  {new Date(activeSchool.expiryDate).toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
              </div>

              <div className="border-t border-emerald-800/60 pt-2.5 text-xs text-emerald-100 space-y-1.5 font-mono">
                <div>Pupil Limit: <strong>{activeSchool.studentLimit}</strong></div>
                <div>Storage Limit: <strong>{activeSchool.storageLimitGb} GB</strong></div>
                <div>SaaS Uptime Guarantee: <strong>99.9%</strong></div>
              </div>
            </div>

            {/* Plan Upgrade Form */}
            <div className="space-y-3.5 pt-2">
              <span className="font-bold text-xs text-slate-800 block">SaaS Subscription Plans Available</span>
              
              <div className="grid grid-cols-1 gap-2">
                {[
                  { plan: "Basic", desc: "Basic academic registers, grading logs, timetabling. Locked AI outcomes prediction, online admissions registers.", price: 250 },
                  { plan: "Premium", desc: "Online Admissions registers, library checkout logbooks, full fee ledgers, reports cards generators, communication hub.", price: 500 },
                  { plan: "Pro", desc: "Predictive AI BECE performance outcomes, multi-campus branches integration, payroll engines, white-label configs, priority support.", price: 1200 }
                ].map(p => (
                  <button
                    key={p.plan}
                    onClick={() => {
                      if (confirm(`Would you like to authorize upgrading your multi-tenant instance subscription tier to ${p.plan}? Next invoice will reflect GH₵${p.price} recurring billing.`)) {
                        onUpdateSchoolSubscription(activeSchool.id, { 
                          subscriptionPlan: p.plan as any,
                          studentLimit: p.plan === "Pro" ? 1500 : p.plan === "Premium" ? 500 : 150,
                          storageLimitGb: p.plan === "Pro" ? 100 : p.plan === "Premium" ? 20 : 5
                        });
                        alert(`Tenant workspace successfully migrated to ${p.plan} subscription plan tier! All associated resources have updated.`);
                      }
                    }}
                    className={`p-3 rounded-lg border text-left transition-all flex justify-between items-center ${
                      activeSchool.subscriptionPlan === p.plan
                        ? "bg-slate-900 border-slate-900 text-white"
                        : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800"
                    }`}
                  >
                    <div>
                      <span className="font-bold text-xs block">{p.plan} Plan</span>
                      <p className={`text-[10px] leading-tight pr-4 ${activeSchool.subscriptionPlan === p.plan ? 'text-slate-300' : 'text-slate-500'}`}>{p.desc}</p>
                    </div>
                    <div className="text-right flex-shrink-0 font-mono">
                      <span className="text-xs font-bold block">GH₵ {p.price}</span>
                      <span className="text-[9px] uppercase tracking-wider block opacity-70">/mo</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Payment simulations & Invoice history */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Direct Direct Pay Simulator */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <DollarSign className="text-emerald-700" size={18} />
                <h3 className="font-display font-bold text-slate-900 text-sm font-bold">Process NyansaIQ License Subscription Fee</h3>
              </div>

              <form onSubmit={handleProcessBillingPayment} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Mobile Money Phone Number / Bank Account</label>
                  <input
                    type="text"
                    required
                    value={momoNumber}
                    onChange={(e) => setMomoNumber(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded p-2 focus:ring-1 focus:ring-emerald-800"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Payment Channel Gateway</label>
                  <select
                    value={payMethod}
                    onChange={(e) => setPayMethod(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded p-2 focus:ring-1 focus:ring-emerald-800"
                  >
                    <option value="MTN Mobile Money">MTN Mobile Money (MoMo)</option>
                    <option value="Telecel Cash">Telecel Cash</option>
                    <option value="AirtelTigo Money">AirtelTigo Money</option>
                    <option value="Bank Transfer">Direct Bank Wire (Ecobank/GCB)</option>
                    <option value="Debit/Credit Cards">Debit / Credit Card</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Billed Amount (GH₵)</label>
                  <input
                    type="number"
                    required
                    value={payAmount}
                    onChange={(e) => setPayAmount(Number(e.target.value))}
                    className="w-full text-xs border border-slate-200 rounded p-2 focus:ring-1 focus:ring-emerald-800"
                  />
                </div>

                <div className="md:col-span-3">
                  <button
                    type="submit"
                    className="w-full bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs py-2.5 rounded shadow transition-all cursor-pointer flex items-center justify-center gap-1"
                  >
                    <CheckCircle size={14} />
                    Authorize Platform License Payment
                  </button>
                </div>
              </form>

              {paySuccess && (
                <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg p-3 text-center text-xs font-bold animate-pulse">
                  🎉 Payment authorized successfully! Standard subscription receipt emitted to global system logs.
                </div>
              )}
            </div>

            {/* Invoices */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
              <span className="font-bold text-sm text-slate-900 block flex items-center gap-1.5">
                <FileText className="text-slate-700" size={16} />
                Subscription License Invoice History Ledger
              </span>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-600">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-[10px] uppercase font-mono border-b border-slate-150">
                      <th className="p-2.5">Invoice #</th>
                      <th className="p-2.5">Billed Plan</th>
                      <th className="p-2.5">Billed Amount</th>
                      <th className="p-2.5">Due Date</th>
                      <th className="p-2.5">Payment Date</th>
                      <th className="p-2.5">Status</th>
                      <th className="p-2.5 text-right font-bold">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activeSchoolInvoices.map(inv => (
                      <tr key={inv.id}>
                        <td className="p-2.5 font-mono font-bold text-slate-900">{inv.invoiceNumber}</td>
                        <td className="p-2.5">{inv.plan} Plan</td>
                        <td className="p-2.5 font-mono">GH₵ {inv.amount}</td>
                        <td className="p-2.5 text-slate-500">{new Date(inv.dueDate).toLocaleDateString()}</td>
                        <td className="p-2.5 text-slate-500">{inv.paidDate ? new Date(inv.paidDate).toLocaleDateString() : "Pending"}</td>
                        <td className="p-2.5">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            inv.status === "Paid" 
                              ? "bg-emerald-100 text-emerald-800" 
                              : "bg-rose-100 text-rose-800 animate-pulse"
                          }`}>
                            {inv.status}
                          </span>
                        </td>
                        <td className="p-2.5 text-right font-bold text-emerald-800 hover:underline hover:cursor-pointer text-[11px]">
                          Download Invoice PDF
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* School Fee Recovery Analytics */}
            {(() => {
              const paidAmount = activeSchoolStudents.reduce((sum, st) => sum + (st.feeBalance === 0 ? 1200 : Math.max(0, 1200 - st.feeBalance)), 0);
              const unpaidAmount = activeSchoolStudents.reduce((sum, st) => sum + st.feeBalance, 0);
              const overdueAmount = activeSchoolStudents.filter(st => st.feeBalance > 400).reduce((sum, st) => sum + st.feeBalance, 0);
              const isPremiumOrPro = activeSchool.subscriptionPlan === "Premium" || activeSchool.subscriptionPlan === "Pro";

              return (
                <div className="lg:col-span-3">
                  <SchoolFeeChart 
                    paidAmount={paidAmount} 
                    unpaidAmount={unpaidAmount} 
                    overdueAmount={overdueAmount} 
                    isPremiumOrPro={isPremiumOrPro} 
                  />
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* TAB 5: Communication Hub */}
      {activeTab === "communication" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          
          {/* Dispatch Announcement form */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Send className="text-emerald-700" size={16} />
              <h3 className="font-display font-bold text-slate-900 text-sm">Dispatch Platform Notification</h3>
            </div>

            <form onSubmit={handleBroadcastSubmit} className="space-y-3.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Announcement Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Term 2 Mock Results Release"
                  value={commTitle}
                  onChange={(e) => setCommTitle(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Target Auditing Cohort</label>
                <select
                  value={commTarget}
                  onChange={(e) => setCommTarget(e.target.value as any)}
                  className="w-full text-xs border border-slate-200 rounded p-1.5"
                >
                  <option value="All">Everyone (Parents, Teachers, Pupils)</option>
                  <option value="Teachers">Faculty Staff Only</option>
                  <option value="Parents">Parents & Guardians Only</option>
                  <option value="Students">Pupils Only</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Channel</label>
                  <select
                    value={commChannel}
                    onChange={(e) => setCommChannel(e.target.value as any)}
                    className="w-full text-xs border border-slate-200 rounded p-1.5"
                  >
                    <option value="In-App">In-App Banner</option>
                    <option value="Email">Standard Email Outbound</option>
                    <option value="WhatsApp">WhatsApp API Direct</option>
                    <option value="Push">Mobile Push</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Alert Priority</label>
                  <select
                    value={commType}
                    onChange={(e) => setCommType(e.target.value as any)}
                    className="w-full text-xs border border-slate-200 rounded p-1.5"
                  >
                    <option value="general">Standard General</option>
                    <option value="academic">Academic / Exam</option>
                    <option value="fees">Fees Balance Reminders</option>
                    <option value="emergency">Emergency Closure Alert</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Message Content</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Draft announcement message here..."
                  value={commMessage}
                  onChange={(e) => setCommMessage(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded p-2 focus:outline-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-950 text-white font-bold text-xs py-2 rounded-lg transition-colors cursor-pointer"
              >
                Broadcast Announcement
              </button>
            </form>
          </div>

          {/* Announcement Logs listing */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Bell className="text-emerald-700" size={18} />
              <h3 className="font-display font-bold text-slate-900 text-sm">Dispatched Communication Streams</h3>
            </div>

            <div className="space-y-3.5 max-h-[380px] overflow-y-auto pr-1">
              {announcements.filter(a => a.schoolId === activeSchool.id || a.schoolId === "platform").map(ann => (
                <div key={ann.id} className="p-3 border border-slate-100 rounded-xl bg-slate-50/60 hover:bg-slate-50 transition-all text-xs">
                  <div className="flex justify-between items-start gap-3 flex-wrap">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 font-mono block uppercase">By {ann.senderName}</span>
                      <h4 className="font-display font-bold text-slate-900 text-xs mt-0.5">{ann.title}</h4>
                    </div>
                    <div className="flex gap-1.5">
                      <span className="px-1.5 py-0.25 bg-emerald-100 text-emerald-800 rounded text-[9px] font-mono font-bold uppercase">
                        {ann.channel}
                      </span>
                      <span className={`px-1.5 py-0.25 rounded text-[9px] font-mono font-bold uppercase ${
                        ann.type === "emergency" ? "bg-rose-100 text-rose-800 animate-pulse" : "bg-slate-200 text-slate-800"
                      }`}>
                        {ann.type}
                      </span>
                    </div>
                  </div>
                  <p className="text-slate-600 mt-2 leading-relaxed text-[11px]">{ann.message}</p>
                  <span className="text-slate-400 font-mono text-[9px] block mt-1">Dispatched {new Date(ann.createdAt).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: Departments & Calendar */}
      {activeTab === "departments" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
          
          {/* Calendar updates */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 flex-wrap gap-2">
              <span className="font-display font-bold text-slate-900 text-sm flex items-center gap-1.5">
                <Calendar className="text-emerald-700" size={16} />
                Academic Term events calendar
              </span>
              <span className="text-[10px] font-mono text-slate-500">Active Term events: {activeSchoolEvents.length}</span>
            </div>

            <form onSubmit={handleEventSubmit} className="grid grid-cols-3 gap-2.5 items-end">
              <div className="col-span-2">
                <label className="block text-[10px] font-bold text-slate-500 mb-1">Event Description</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Terminal Speech and Prize Giving"
                  value={newEventTitle}
                  onChange={(e) => setNewEventTitle(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 mb-1">Date</label>
                <input
                  type="date"
                  required
                  value={newEventDate}
                  onChange={(e) => setNewEventDate(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none"
                />
              </div>

              <div className="col-span-2">
                <label className="block text-[10px] font-bold text-slate-500 mb-1">Event Category Type</label>
                <select
                  value={newEventType}
                  onChange={(e) => setNewEventType(e.target.value as any)}
                  className="w-full text-xs border border-slate-200 rounded p-1.5"
                >
                  <option value="academic">Academic Seminar</option>
                  <option value="exam">National Mock Exam Run</option>
                  <option value="holiday">Official West African School Break</option>
                  <option value="meeting">PTA assembly session</option>
                </select>
              </div>

              <button
                type="submit"
                className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs py-1.5 rounded cursor-pointer h-fit"
              >
                Insert Event
              </button>
            </form>

            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {activeSchoolEvents.map(ev => (
                <div key={ev.id} className="p-2 border-l-2 border-emerald-800 pl-3 bg-slate-50 rounded flex justify-between items-center text-xs">
                  <div>
                    <h4 className="font-bold text-slate-900">{ev.title}</h4>
                    <span className="text-[10px] text-slate-500 uppercase font-mono">{ev.type}</span>
                  </div>
                  <span className="font-mono text-slate-500">{new Date(ev.date).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Departments registry */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <span className="font-display font-bold text-slate-900 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-3">
              <Layers className="text-emerald-700" size={16} />
              Academic Department registrations
            </span>

            <form onSubmit={handleDeptSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-end">
              <div className="col-span-2">
                <label className="block text-[10px] font-bold text-slate-500 mb-1">Department Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Modern Languages & Arts"
                  value={newDeptName}
                  onChange={(e) => setNewDeptName(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 mb-1">Head Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mr. Kwame Owusu"
                  value={newDeptHead}
                  onChange={(e) => setNewDeptHead(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none"
                />
              </div>

              <div className="col-span-3 text-right">
                <button
                  type="submit"
                  className="bg-slate-900 hover:bg-slate-950 text-white font-bold text-xs px-4 py-1.5 rounded cursor-pointer"
                >
                  Create Department
                </button>
              </div>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-56 overflow-y-auto pr-1">
              {activeSchoolDepartments.map(dept => (
                <div key={dept.id} className="border border-slate-150 p-3 rounded-lg bg-slate-50/50 flex flex-col justify-between text-xs">
                  <div>
                    <h4 className="font-bold text-slate-900">{dept.name}</h4>
                    <span className="text-[10px] text-slate-400 font-mono block">Head: {dept.headName}</span>
                  </div>
                  <span className="text-[11px] text-slate-500 mt-2 pt-2 border-t border-slate-150 font-mono text-slate-500 block">
                    Teachers: {teachers.filter(t => t.schoolId === activeSchool.id && t.department === dept.name).length} active
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: SaaS support ticket dispatcher and compliance center */}
      {activeTab === "support" && (
        <div className="animate-fade-in">
          <SupportCenter
            tickets={tickets}
            schoolId={activeSchool.id}
            schoolName={activeSchool.name}
            onAddTicket={(tk) => onAddTicket(tk.subject, tk.message, tk.category)}
            onAddReply={onAddTicketReply}
          />
        </div>
      )}

      {/* NEW ENTERPRISE EDUCATION INTELLIGENCE TABS */}
      {activeTab === "subjects" && (
        <div className="animate-fade-in">
          <SubjectManagementSystem
            customSubjects={customSubjects}
            schoolId={activeSchool.id}
            onAddSubject={onAddSubject}
            onUpdateSubject={onUpdateSubject}
          />
        </div>
      )}

      {activeTab === "timetable" && (
        <div className="animate-fade-in">
          <TimetableManager
            timetables={timetables}
            schoolId={activeSchool.id}
            teachers={activeSchoolTeachers}
            subjects={customSubjects}
            onAddTimetable={onAddTimetable}
            onUpdateTimetable={onUpdateTimetable}
            onDeleteTimetable={onDeleteTimetable}
          />
        </div>
      )}

      {activeTab === "interventions" && (
        <div className="animate-fade-in">
          <InterventionEngine
            interventions={interventions}
            students={activeSchoolStudents}
            teachers={activeSchoolTeachers}
            schoolId={activeSchool.id}
            currentRole={currentRole}
            onUpdateIntervention={onUpdateIntervention}
            onAddInterventionOutcome={onAddInterventionOutcome}
          />
        </div>
      )}

      {activeTab === "teacher-performance" && (
        <div className="animate-fade-in">
          <TeacherPerformanceDashboard
            metrics={teacherPerformance}
            teachers={activeSchoolTeachers}
            schoolId={activeSchool.id}
            onUpdateMetrics={() => {}}
          />
        </div>
      )}

      {activeTab === "school-health" && (
        <div className="animate-fade-in">
          <SchoolHealthScoreEngine
            initialScore={schoolHealthScores.find(sh => sh.schoolId === activeSchool.id) || schoolHealthScores[0]}
            schoolId={activeSchool.id}
          />
        </div>
      )}

      {activeTab === "ai-consultant" && (
        <div className="animate-fade-in">
          <AISchoolConsultant
            activeSchool={activeSchool}
            healthScore={schoolHealthScores.find(sh => sh.schoolId === activeSchool.id) || schoolHealthScores[0]}
            teacherMetrics={teacherPerformance}
            assets={assets}
          />
        </div>
      )}

      {/* TAB 8: GRADE CORRECTIONS DESK (SCHOOL ADMIN & VICE ADMIN ONLY) */}
      {activeTab === "grade-corrections" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          
          {/* Left Column: Correction Request Tickets List */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-4">
            <span className="font-display font-bold text-slate-900 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-2.5">
              <FileText className="text-emerald-800" size={16} />
              Academic Correction Queue
            </span>
            
            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1 text-xs">
              {reportChangeRequests.filter(r => r.schoolId === activeSchool.id).length > 0 ? (
                reportChangeRequests.filter(r => r.schoolId === activeSchool.id).map(req => (
                  <button
                    key={req.id}
                    onClick={() => setSelectedRequestId(req.id)}
                    className={`w-full p-3 rounded-xl border text-left transition-all space-y-2 ${
                      selectedRequestId === req.id
                        ? "bg-emerald-50/80 border-emerald-300 text-emerald-950 shadow-sm"
                        : "bg-white hover:bg-slate-50 border-slate-150 text-slate-700"
                    }`}
                  >
                    <div className="flex justify-between items-center gap-1">
                      <span className="font-mono text-[9px] text-slate-400 uppercase font-bold">Ticket: {req.id}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase ${
                        req.status === "Pending" ? "bg-amber-100 text-amber-800 border border-amber-200 animate-pulse" :
                        req.status === "Approved" ? "bg-emerald-100 text-emerald-800 border border-emerald-200" :
                        req.status === "Resolved" ? "bg-blue-100 text-blue-800 border border-blue-200" :
                        "bg-rose-100 text-rose-800 border border-rose-200"
                      }`}>
                        {req.status}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-display font-bold text-slate-950 text-xs">{req.studentName}</h4>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                        Subject: <span className="font-semibold text-slate-600">{req.subject}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        Educator: <span className="font-semibold text-slate-600">{req.teacherName}</span>
                      </div>
                    </div>
                  </button>
                ))
              ) : (
                <div className="text-center py-12 text-slate-400 italic">
                  No academic correction requests have been submitted by instructors yet.
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Review & Action Panel */}
          <div className="lg:col-span-2 space-y-6 text-xs">
            {selectedRequestId && reportChangeRequests.find(r => r.id === selectedRequestId) ? (() => {
              const req = reportChangeRequests.find(r => r.id === selectedRequestId)!;
              return (
                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-5">
                  <div className="flex justify-between items-start border-b border-slate-100 pb-3 flex-wrap gap-2">
                    <div>
                      <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Authorized Correction Desk</span>
                      <h3 className="font-display font-bold text-slate-900 text-base">Ticket {req.id} • Review</h3>
                    </div>
                    <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded font-mono text-[10px] font-bold">
                      Requested: {new Date(req.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl space-y-1">
                      <span className="text-slate-400 text-[9px] uppercase font-mono font-bold block">Educator Applicant</span>
                      <p className="font-bold text-slate-900">{req.teacherName}</p>
                      <span className="text-[10px] text-slate-500 block">Classroom Academic Faculty Staff</span>
                    </div>
                    <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl space-y-1">
                      <span className="text-slate-400 text-[9px] uppercase font-mono font-bold block">Candidate Pupil</span>
                      <p className="font-bold text-slate-900">{req.studentName}</p>
                      <span className="text-[10px] text-slate-500 block">Subject Term Course: {req.subject}</span>
                    </div>
                  </div>

                  {/* Comparisons */}
                  <div className="space-y-2">
                    <span className="font-bold text-slate-800 text-xs block">Continuous Assessment Comparison</span>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-rose-50/50 border border-rose-100 p-3.5 rounded-xl space-y-2">
                        <span className="text-rose-900 font-bold uppercase text-[9px] font-mono block">Original Finalized Grades:</span>
                        <div className="grid grid-cols-3 gap-1.5 text-center font-mono">
                          <div className="bg-white p-1 rounded border border-rose-200">
                            <span className="text-[9px] text-rose-500 block font-sans">Form 1</span>
                            <span className="font-bold text-rose-800">{req.originalScores.f1}%</span>
                          </div>
                          <div className="bg-white p-1 rounded border border-rose-200">
                            <span className="text-[9px] text-rose-500 block font-sans">Form 2</span>
                            <span className="font-bold text-rose-800">{req.originalScores.f2}%</span>
                          </div>
                          <div className="bg-white p-1 rounded border border-rose-200">
                            <span className="text-[9px] text-rose-500 block font-sans">Mock</span>
                            <span className="font-bold text-rose-800">{req.originalScores.f3Mock || 0}%</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-emerald-50/50 border border-emerald-100 p-3.5 rounded-xl space-y-2">
                        <span className="text-emerald-900 font-bold uppercase text-[9px] font-mono block">Proposed Corrections:</span>
                        <div className="grid grid-cols-3 gap-1.5 text-center font-mono">
                          <div className="bg-white p-1 rounded border border-emerald-200">
                            <span className="text-[9px] text-emerald-600 block font-sans">Form 1</span>
                            <span className="font-bold text-emerald-800">{req.requestedScores.f1}%</span>
                          </div>
                          <div className="bg-white p-1 rounded border border-emerald-200">
                            <span className="text-[9px] text-emerald-600 block font-sans">Form 2</span>
                            <span className="font-bold text-emerald-800">{req.requestedScores.f2}%</span>
                          </div>
                          <div className="bg-white p-1 rounded border border-emerald-200">
                            <span className="text-[9px] text-emerald-600 block font-sans">Mock</span>
                            <span className="font-bold text-emerald-800">{req.requestedScores.f3Mock}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Justification Stated */}
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                    <span className="text-slate-500 font-mono text-[9px] font-bold uppercase block">Stated Auditor Justification:</span>
                    <p className="italic font-medium text-slate-800 leading-relaxed font-sans">&ldquo;{req.reason}&rdquo;</p>
                  </div>

                  {/* Admin Comments input */}
                  {req.status === "Pending" ? (
                    <div className="space-y-3.5 border-t border-slate-150 pt-4">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">Administrative Decision Remarks / Comments</label>
                        <textarea
                          placeholder="State reasoning for approval or rejection of this correction (e.g., 'Evaluated exam paper copy; verified transposition error. Approved.')..."
                          value={adminDecisionComments[req.id] || ""}
                          onChange={(e) => setAdminDecisionComments(prev => ({ ...prev, [req.id]: e.target.value }))}
                          className="w-full text-xs border border-slate-200 rounded p-2 focus:outline-none"
                          rows={2}
                        ></textarea>
                      </div>

                      <div className="flex gap-2.5 justify-end">
                        <button
                          onClick={() => {
                            if (!adminDecisionComments[req.id]?.trim()) {
                              alert("Please supply administrative decision comments for verification tracking.");
                              return;
                            }
                            if (onHandleReportChangeRequest) {
                              onHandleReportChangeRequest(req.id, "Approved", adminDecisionComments[req.id]);
                              alert("Grade Correction Approved. The report is temporarily unlocked for teacher submission.");
                            }
                          }}
                          className="bg-emerald-850 hover:bg-emerald-900 text-white font-bold text-xs px-4 py-2 rounded flex items-center gap-1 cursor-pointer transition shadow"
                        >
                          <CheckCircle size={12} />
                          Approve & Unlock Report
                        </button>

                        <button
                          onClick={() => {
                            if (!adminDecisionComments[req.id]?.trim()) {
                              alert("Please supply administrative decision comments explaining the rejection.");
                              return;
                            }
                            if (onHandleReportChangeRequest) {
                              onHandleReportChangeRequest(req.id, "Rejected", adminDecisionComments[req.id]);
                              alert("Grade Correction Request Rejected.");
                            }
                          }}
                          className="bg-rose-700 hover:bg-rose-800 text-white font-bold text-xs px-4 py-2 rounded flex items-center gap-1 cursor-pointer transition shadow"
                        >
                          <AlertTriangle size={12} />
                          Reject Request
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2">
                      <div className="flex justify-between items-center text-[10px] font-mono font-bold uppercase">
                        <span>Decision Logs</span>
                        <span className={`px-2 py-0.5 rounded border ${
                          req.status === "Approved" ? "bg-emerald-50 text-emerald-800 border-emerald-200" :
                          req.status === "Resolved" ? "bg-blue-50 text-blue-800 border-blue-200" :
                          "bg-rose-50 text-rose-800 border-rose-200"
                        }`}>
                          {req.status}
                        </span>
                      </div>
                      <div className="text-xs text-slate-700">
                        <strong>Decision Comments:</strong> &ldquo;{req.adminComments || "Approved and resolved via digital workspace"}&rdquo;
                      </div>
                    </div>
                  )}
                </div>
              );
            })() : (
              <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-400 italic">
                Please select an active grade correction ticket from the queue column to view review details.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 9: LIBRARY CATALOG LEDGER */}
      {activeTab === "library" && (
        <div className="space-y-6 animate-fade-in">
          {isFeatureLocked("library") ? (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center relative overflow-hidden flex flex-col items-center justify-center space-y-4">
              <Lock className="text-amber-500" size={36} />
              <div>
                <h3 className="font-display font-bold text-slate-900 text-sm uppercase tracking-wider">Digital Library Ledger Locked</h3>
                <p className="text-slate-500 text-xs max-w-sm mt-1 mx-auto leading-relaxed">
                  Interactive school textbooks logging, borrow records tracking, and resource index cataloging are available on Pro and Premium tiers.
                </p>
              </div>
              <button 
                onClick={() => setActiveTab("billing")}
                className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs px-4 py-2 rounded shadow cursor-pointer"
              >
                Upgrade Plan
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column: Book Catalog Register */}
              <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3 flex-wrap gap-2">
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-sm flex items-center gap-1.5">
                      <BookMarked className="text-emerald-800" size={16} />
                      Library Textbook Catalog Registry
                    </h3>
                    <p className="text-slate-500 text-[11px]">Real-time shelf index, inventory tracking, and checkout status registers.</p>
                  </div>
                  
                  {/* Search Bar */}
                  <div className="w-full sm:w-48">
                    <input
                      type="text"
                      placeholder="Search books..."
                      value={libBookSearch}
                      onChange={(e) => setLibBookSearch(e.target.value)}
                      className="w-full text-xs border border-slate-200 rounded px-2.5 py-1 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-slate-600 text-[11px]">
                    <thead>
                      <tr className="bg-slate-50 text-slate-400 text-[9px] uppercase font-mono border-b border-slate-150">
                        <th className="p-2">Book Title & Author</th>
                        <th className="p-2">ISBN</th>
                        <th className="p-2">Category</th>
                        <th className="p-2 text-center">In Stock</th>
                        <th className="p-2 text-center">On Loan</th>
                        <th className="p-2 text-center">Actions</th>
                        <th className="p-2 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {activeSchoolBooks
                        .filter(bk => 
                          bk.title.toLowerCase().includes(libBookSearch.toLowerCase()) ||
                          bk.author.toLowerCase().includes(libBookSearch.toLowerCase()) ||
                          (bk.category || "").toLowerCase().includes(libBookSearch.toLowerCase()) ||
                          bk.isbn.includes(libBookSearch)
                        )
                        .map(bk => {
                          const totalCopies = bk.copies ?? bk.quantity;
                          const borrowedUnits = bk.checkedOutCount ?? bk.borrowedCount ?? 0;
                          const available = totalCopies - borrowedUnits;

                          return (
                            <tr key={bk.id} className="hover:bg-slate-50/50">
                              <td className="p-2 font-bold text-slate-900">
                                <div>
                                  <span>{bk.title}</span>
                                  <span className="text-[10px] text-slate-400 block font-normal">By: {bk.author}</span>
                                </div>
                              </td>
                              <td className="p-2 font-mono text-slate-500">{bk.isbn}</td>
                              <td className="p-2">{bk.category || "General"}</td>
                              <td className="p-2 text-center font-bold font-mono">{totalCopies}</td>
                              <td className="p-2 text-center font-bold font-mono text-amber-600">{borrowedUnits}</td>
                              <td className="p-2">
                                <div className="flex gap-1 justify-center">
                                  <button
                                    disabled={available <= 0}
                                    onClick={() => {
                                      setLoanBookId(bk.id);
                                      // pre-select first student if none selected
                                      if (activeSchoolStudents.length > 0 && !loanStudentId) {
                                        setLoanStudentId(activeSchoolStudents[0].id);
                                      }
                                    }}
                                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                      available > 0 
                                        ? "bg-emerald-50 text-emerald-800 hover:bg-emerald-100 cursor-pointer" 
                                        : "bg-slate-100 text-slate-400 cursor-not-allowed"
                                    }`}
                                  >
                                    Issue
                                  </button>
                                  <button
                                    disabled={borrowedUnits <= 0}
                                    onClick={() => {
                                      onUpdateBook(bk.id, {
                                        borrowedCount: Math.max(0, (bk.borrowedCount ?? 0) - 1),
                                        checkedOutCount: Math.max(0, (bk.checkedOutCount ?? 0) - 1)
                                      });
                                      alert(`Returned one unit of "${bk.title}" successfully!`);
                                    }}
                                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                      borrowedUnits > 0 
                                        ? "bg-blue-50 text-blue-800 hover:bg-blue-100 cursor-pointer" 
                                        : "bg-slate-100 text-slate-400 cursor-not-allowed"
                                    }`}
                                  >
                                    Return
                                  </button>
                                </div>
                              </td>
                              <td className="p-2 text-right font-mono text-[9px]">
                                {available > 0 ? (
                                  <span className="text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">AVAILABLE</span>
                                ) : (
                                  <span className="text-rose-700 font-bold bg-rose-50 px-1.5 py-0.5 rounded border border-rose-100">ALL OUT</span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      {activeSchoolBooks.length === 0 && (
                        <tr>
                          <td colSpan={7} className="p-6 text-center text-slate-400 italic">No textbooks loaded in catalog.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right Column: Library Desk Operations */}
              <div className="space-y-6">
                
                {/* Panel 1: Catalog a New Book */}
                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                  <h4 className="font-display font-bold text-slate-900 text-xs pb-2 border-b border-slate-100 flex items-center gap-1">
                    <Plus size={14} className="text-emerald-800" />
                    Catalog New Textbook
                  </h4>

                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!libBookTitle || !libBookAuthor || !libBookIsbn) return;
                      onAddBook({
                        schoolId: activeSchool.id,
                        title: libBookTitle,
                        author: libBookAuthor,
                        isbn: libBookIsbn,
                        quantity: libBookQuantity,
                        copies: libBookQuantity,
                        borrowedCount: 0,
                        checkedOutCount: 0,
                        category: libBookCategory
                      });
                      setLibBookTitle("");
                      setLibBookAuthor("");
                      setLibBookIsbn("");
                      alert(`Textbook "${libBookTitle}" added to school repository!`);
                    }}
                    className="space-y-3"
                  >
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 mb-0.5">Textbook Title</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Gateway to Integrated Science"
                        value={libBookTitle}
                        onChange={(e) => setLibBookTitle(e.target.value)}
                        className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none focus:border-emerald-700"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 mb-0.5">Author</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Prof. S. K. Amponsah"
                        value={libBookAuthor}
                        onChange={(e) => setLibBookAuthor(e.target.value)}
                        className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none focus:border-emerald-700"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 mb-0.5">ISBN Identifier</label>
                        <input
                          type="text"
                          required
                          placeholder="978-9988-..."
                          value={libBookIsbn}
                          onChange={(e) => setLibBookIsbn(e.target.value)}
                          className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none focus:border-emerald-700 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 mb-0.5">Category</label>
                        <select
                          value={libBookCategory}
                          onChange={(e) => setLibBookCategory(e.target.value)}
                          className="w-full text-xs border border-slate-200 rounded p-1.5"
                        >
                          <option value="Languages">Languages</option>
                          <option value="Science & Math">Science & Math</option>
                          <option value="Social Sciences">Social Sciences</option>
                          <option value="Vocational">Vocational</option>
                          <option value="Reference Book">Reference Book</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 mb-0.5">Copies to Load</label>
                      <input
                        type="number"
                        min={1}
                        max={100}
                        required
                        value={libBookQuantity}
                        onChange={(e) => setLibBookQuantity(parseInt(e.target.value) || 1)}
                        className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none font-mono"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-1.5 rounded transition shadow-sm text-xs cursor-pointer"
                    >
                      Commit to Catalog
                    </button>
                  </form>
                </div>

                {/* Panel 2: Active Student Loan Desk (Contextual) */}
                {loanBookId && (
                  <div className="bg-emerald-50 rounded-xl border border-emerald-200 p-5 space-y-3.5 animate-fade-in">
                    <div className="flex justify-between items-center border-b border-emerald-150 pb-2">
                      <h4 className="font-display font-bold text-emerald-950 text-xs flex items-center gap-1">
                        <Send size={13} className="text-emerald-800" />
                        Issue Textbook Loan
                      </h4>
                      <button 
                        onClick={() => setLoanBookId("")}
                        className="text-emerald-700 font-bold hover:text-emerald-950 font-mono text-[10px]"
                      >
                        Cancel
                      </button>
                    </div>

                    {(() => {
                      const selectedBook = activeSchoolBooks.find(b => b.id === loanBookId);
                      if (!selectedBook) return null;

                      return (
                        <div className="space-y-3 text-[11px]">
                          <div>
                            <span className="text-slate-500 block">Selected Title:</span>
                            <strong className="text-slate-900 text-xs block">{selectedBook.title}</strong>
                            <span className="text-slate-500 block text-[10px] font-mono">ISBN: {selectedBook.isbn}</span>
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold text-slate-700 mb-0.5">Assign Borrower Student</label>
                            <select
                              value={loanStudentId}
                              onChange={(e) => setLoanStudentId(e.target.value)}
                              className="w-full text-xs border border-emerald-250 bg-white rounded p-1.5 focus:outline-none"
                            >
                              {activeSchoolStudents.map(st => (
                                <option key={st.id} value={st.id}>{st.name} ({st.classGroup || st.grade})</option>
                              ))}
                              {activeSchoolStudents.length === 0 && (
                                <option value="">No students in register</option>
                              )}
                            </select>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              const borrower = activeSchoolStudents.find(s => s.id === loanStudentId);
                              if (!borrower) {
                                alert("Please register a student to issue a loan book.");
                                return;
                              }
                              onUpdateBook(selectedBook.id, {
                                borrowedCount: (selectedBook.borrowedCount ?? 0) + 1,
                                checkedOutCount: (selectedBook.checkedOutCount ?? 0) + 1
                              });
                              alert(`Successfully lent textbook unit to ${borrower.name}!`);
                              setLoanBookId("");
                            }}
                            className="w-full bg-emerald-900 hover:bg-emerald-950 text-white font-bold py-1.5 rounded transition shadow-sm text-xs cursor-pointer"
                          >
                            Validate & Issue Loan
                          </button>
                        </div>
                      );
                    })()}
                  </div>
                )}

              </div>

            </div>
          )}
        </div>
      )}

      {/* TAB 10: ASSETS & STORE INVENTORY */}
      {activeTab === "inventory" && (
        <div className="space-y-6 animate-fade-in text-xs">
          {isFeatureLocked("inventory") ? (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center relative overflow-hidden flex flex-col items-center justify-center space-y-4">
              <Lock className="text-amber-500" size={36} />
              <div>
                <h3 className="font-display font-bold text-slate-900 text-sm uppercase tracking-wider">Asset Register Locked</h3>
                <p className="text-slate-500 text-xs max-w-sm mt-1 mx-auto leading-relaxed">
                  Interactive procurement ledgers, campus inventory audits, serial cataloging, and infrastructure depreciation tracking are unlocked on Pro and Premium tiers.
                </p>
              </div>
              <button 
                onClick={() => setActiveTab("billing")}
                className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs px-4 py-2 rounded shadow cursor-pointer"
              >
                Upgrade Plan
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column: Asset Ledger Registry */}
              <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3 flex-wrap gap-2">
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-sm flex items-center gap-1.5">
                      <HardHat className="text-emerald-800" size={16} />
                      School Infrastructure & Procurement Asset Register
                    </h3>
                    <p className="text-slate-500 text-[11px]">Audit physical infrastructure custody, condition depreciation, and location status logs.</p>
                  </div>

                  {/* Filters row */}
                  <div className="flex gap-2 w-full sm:w-auto">
                    <input
                      type="text"
                      placeholder="Search asset name/serial..."
                      value={assetSearch}
                      onChange={(e) => setAssetSearch(e.target.value)}
                      className="text-xs border border-slate-200 rounded px-2 py-1 focus:outline-none focus:border-emerald-700 w-full sm:w-40"
                    />
                    <select
                      value={assetFilterCondition}
                      onChange={(e) => setAssetFilterCondition(e.target.value)}
                      className="text-xs border border-slate-200 rounded px-1.5 py-1"
                    >
                      <option value="">All Conditions</option>
                      <option value="Excellent">Excellent</option>
                      <option value="Good">Good</option>
                      <option value="Fair">Fair</option>
                      <option value="Needs Maintenance">Needs Maintenance</option>
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-slate-600 text-[11px]">
                    <thead>
                      <tr className="bg-slate-50 text-slate-400 text-[9px] uppercase font-mono border-b border-slate-150">
                        <th className="p-2">Asset Name</th>
                        <th className="p-2">Category</th>
                        <th className="p-2">Serial Code</th>
                        <th className="p-2">Value</th>
                        <th className="p-2">Custodian & Location</th>
                        <th className="p-2 text-center">Set Condition</th>
                        <th className="p-2 text-right">Equipment Condition</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {activeSchoolAssets
                        .filter(ast => {
                          const matchesSearch = 
                            ast.name.toLowerCase().includes(assetSearch.toLowerCase()) ||
                            ast.serialNumber.toLowerCase().includes(assetSearch.toLowerCase()) ||
                            ast.category.toLowerCase().includes(assetSearch.toLowerCase());
                          const matchesCondition = assetFilterCondition ? ast.condition === assetFilterCondition : true;
                          return matchesSearch && matchesCondition;
                        })
                        .map(ast => (
                          <tr key={ast.id} className="hover:bg-slate-50/50">
                            <td className="p-2 font-bold text-slate-900">{ast.name}</td>
                            <td className="p-2 text-[10px]">{ast.category}</td>
                            <td className="p-2 font-mono text-slate-500">{ast.serialNumber}</td>
                            <td className="p-2 font-mono font-bold text-slate-900">GH₵ {ast.value}</td>
                            <td className="p-2 text-slate-700">
                              <div>
                                <span>{ast.custodianName}</span>
                                <span className="text-[10px] text-slate-400 block font-normal">Location: {ast.location}</span>
                              </div>
                            </td>
                            <td className="p-2">
                              <select
                                value={ast.condition}
                                onChange={(e) => {
                                  onUpdateAsset(ast.id, { condition: e.target.value as any });
                                  alert(`Successfully updated condition for "${ast.name}" to ${e.target.value}!`);
                                }}
                                className="w-full text-[10px] border border-slate-200 bg-white rounded py-0.5 cursor-pointer"
                              >
                                <option value="Excellent">Excellent</option>
                                <option value="Good">Good</option>
                                <option value="Fair">Fair</option>
                                <option value="Needs Maintenance">Needs Maint.</option>
                              </select>
                            </td>
                            <td className="p-2 text-right font-mono text-[9px]">
                              <span className={`px-1.5 py-0.5 rounded font-bold border ${
                                ast.condition === "Excellent" ? "bg-emerald-50 text-emerald-800 border-emerald-100" :
                                ast.condition === "Good" ? "bg-blue-50 text-blue-800 border-blue-150" :
                                ast.condition === "Fair" ? "bg-amber-50 text-amber-800 border-amber-150" :
                                "bg-rose-50 text-rose-800 border-rose-150"
                              }`}>
                                {ast.condition.toUpperCase()}
                              </span>
                            </td>
                          </tr>
                        ))}
                      {activeSchoolAssets.length === 0 && (
                        <tr>
                          <td colSpan={7} className="p-6 text-center text-slate-400 italic">No physical assets registered in inventory logs.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right Column: Procurement Operations */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                <h4 className="font-display font-bold text-slate-900 text-xs pb-2 border-b border-slate-100 flex items-center gap-1">
                  <Plus size={14} className="text-emerald-800" />
                  Register Procurement Asset
                </h4>

                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newAssetName || !newAssetSerialNumber || !newAssetCustodian) return;
                    onAddAsset({
                      schoolId: activeSchool.id,
                      name: newAssetName,
                      category: newAssetCategory,
                      serialNumber: newAssetSerialNumber,
                      value: newAssetValue,
                      custodianName: newAssetCustodian,
                      location: newAssetLocation || "General Admin",
                      condition: newAssetCondition,
                      status: newAssetCondition,
                      lastMaintenance: new Date().toISOString().split('T')[0]
                    });
                    setNewAssetName("");
                    setNewAssetSerialNumber("");
                    setNewAssetCustodian("");
                    setNewAssetLocation("");
                    alert(`Asset "${newAssetName}" registered in physical audit ledger!`);
                  }}
                  className="space-y-3"
                >
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 mb-0.5">Asset Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dell Latitude 3420 Laptop"
                      value={newAssetName}
                      onChange={(e) => setNewAssetName(e.target.value)}
                      className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none focus:border-emerald-700"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 mb-0.5">Category Class</label>
                      <select
                        value={newAssetCategory}
                        onChange={(e) => setNewAssetCategory(e.target.value as any)}
                        className="w-full text-xs border border-slate-200 rounded p-1.5"
                      >
                        <option value="IT">IT Hardware</option>
                        <option value="Furniture">Furniture</option>
                        <option value="Lab Equipment">Lab Equipment</option>
                        <option value="Sports">Sports Equipment</option>
                        <option value="Vehicles">Vehicles</option>
                        <option value="General Admin">General Admin</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 mb-0.5">Acquisition Value (GH₵)</label>
                      <input
                        type="number"
                        min={1}
                        required
                        value={newAssetValue}
                        onChange={(e) => setNewAssetValue(parseInt(e.target.value) || 1)}
                        className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 mb-0.5">Serial Code / Asset Tag</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. GH-SCH-IT-2026-0043"
                      value={newAssetSerialNumber}
                      onChange={(e) => setNewAssetSerialNumber(e.target.value)}
                      className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none font-mono"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 mb-0.5">Custodian Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Madam Akua"
                        value={newAssetCustodian}
                        onChange={(e) => setNewAssetCustodian(e.target.value)}
                        className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 mb-0.5">Location Room</label>
                      <input
                        type="text"
                        placeholder="e.g. JHS 2 Block"
                        value={newAssetLocation}
                        onChange={(e) => setNewAssetLocation(e.target.value)}
                        className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 mb-0.5">Starting Condition</label>
                    <select
                      value={newAssetCondition}
                      onChange={(e) => setNewAssetCondition(e.target.value as any)}
                      className="w-full text-xs border border-slate-200 rounded p-1.5"
                    >
                      <option value="Excellent">Excellent</option>
                      <option value="Good">Good</option>
                      <option value="Fair">Fair</option>
                      <option value="Needs Maintenance">Needs Maintenance</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-1.5 rounded transition shadow-sm text-xs cursor-pointer"
                  >
                    Commit Asset Tag
                  </button>
                </form>
              </div>

            </div>
          )}
        </div>
      )}

      {/* STUDENT FEES LEDGER */}
      {activeTab === "student-fees" && (
        <div className="space-y-6 animate-fade-in text-xs">
          
          {/* Summary Stats Grid */}
          {(() => {
            const termBillRate = 1200;
            const totalBilling = activeSchoolStudents.length * termBillRate;
            const totalDeficit = activeSchoolStudents.reduce((sum, s) => sum + (s.feeBalance || 0), 0);
            const totalCollected = Math.max(0, totalBilling - totalDeficit);
            const collectionRate = totalBilling > 0 ? Math.round((totalCollected / totalBilling) * 100) : 0;

            return (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  
                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                    <span className="text-slate-400 font-bold block text-[10px] uppercase tracking-wider">Total School Billing</span>
                    <strong className="text-slate-900 text-lg font-mono block mt-1">GH₵ {totalBilling.toLocaleString()}</strong>
                    <span className="text-slate-400 text-[10px] block mt-0.5">Based on GH₵ 1,200 standard term fee</span>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                    <span className="text-emerald-800 font-bold block text-[10px] uppercase tracking-wider">Total Fees Collected</span>
                    <strong className="text-emerald-700 text-lg font-mono block mt-1">GH₵ {totalCollected.toLocaleString()}</strong>
                    <span className="text-emerald-600 font-medium text-[10px] block mt-0.5">Liquidity secured in bank accounts</span>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                    <span className="text-rose-800 font-bold block text-[10px] uppercase tracking-wider">Outstanding Balances</span>
                    <strong className="text-rose-600 text-lg font-mono block mt-1">GH₵ {totalDeficit.toLocaleString()}</strong>
                    <span className="text-rose-500 font-medium text-[10px] block mt-0.5">Deficits requiring guardian notifications</span>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between">
                    <div>
                      <span className="text-slate-400 font-bold block text-[10px] uppercase tracking-wider">Collection Rate</span>
                      <strong className="text-slate-900 text-lg font-mono block mt-0.5">{collectionRate}%</strong>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 mt-2">
                      <div 
                        className="bg-emerald-700 h-2 rounded-full transition-all duration-500" 
                        style={{ width: `${collectionRate}%` }}
                      ></div>
                    </div>
                  </div>

                </div>

                {/* Main Operations Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Left Section: Student Fees Registry */}
                  <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-100 pb-3 flex-wrap gap-2">
                      <div>
                        <h3 className="font-display font-bold text-slate-900 text-sm flex items-center gap-1.5">
                          <Coins className="text-emerald-800" size={16} />
                          Active Term Student Fees Ledger
                        </h3>
                        <p className="text-slate-500 text-[11px]">Audit and log student fee accounts, guardian balances, and MoMo deposits.</p>
                      </div>

                      {/* Search bar */}
                      <div className="w-full sm:w-48">
                        <input
                          type="text"
                          placeholder="Search student or class..."
                          value={feesSearch}
                          onChange={(e) => setFeesSearch(e.target.value)}
                          className="w-full text-xs border border-slate-200 rounded px-2.5 py-1 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-slate-600 text-[11px]">
                        <thead>
                          <tr className="bg-slate-50 text-slate-400 text-[9px] uppercase font-mono border-b border-slate-150">
                            <th className="p-2">Student Name</th>
                            <th className="p-2">Class / JHS Grade</th>
                            <th className="p-2">Guardian Contact</th>
                            <th className="p-2 text-right">Fee Balance</th>
                            <th className="p-2 text-center">Payment Status</th>
                            <th className="p-2 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {activeSchoolStudents
                            .filter(st => 
                              st.name.toLowerCase().includes(feesSearch.toLowerCase()) ||
                              st.indexNumber.includes(feesSearch) ||
                              st.grade.toLowerCase().includes(feesSearch.toLowerCase()) ||
                              (st.classGroup || "").toLowerCase().includes(feesSearch.toLowerCase())
                            )
                            .map(st => {
                              const balance = st.feeBalance ?? 1200;
                              const isPaid = balance === 0;
                              const isPartial = balance > 0 && balance < 1200;

                              return (
                                <tr key={st.id} className="hover:bg-slate-50/50">
                                  <td className="p-2 font-bold text-slate-900">
                                    <div>
                                      <span>{st.name}</span>
                                      <span className="text-[10px] text-slate-400 block font-normal">Index: {st.indexNumber}</span>
                                    </div>
                                  </td>
                                  <td className="p-2">{st.classGroup || st.grade || "JHS Alpha"}</td>
                                  <td className="p-2">
                                    <div>
                                      <span className="font-medium text-slate-800">{st.guardianName}</span>
                                      <span className="text-[9px] text-slate-400 block font-normal">{st.guardianPhone}</span>
                                    </div>
                                  </td>
                                  <td className="p-2 text-right font-mono font-bold text-slate-900">
                                    GH₵ {balance.toLocaleString()}
                                  </td>
                                  <td className="p-2 text-center">
                                    {isPaid ? (
                                      <span className="bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5 rounded border border-emerald-100 text-[9px]">PAID IN FULL</span>
                                    ) : isPartial ? (
                                      <span className="bg-amber-50 text-amber-800 font-bold px-2 py-0.5 rounded border border-amber-100 text-[9px]">PARTIAL PAID</span>
                                    ) : (
                                      <span className="bg-rose-50 text-rose-800 font-bold px-2 py-0.5 rounded border border-rose-100 text-[9px]">UNPAID</span>
                                    )}
                                  </td>
                                  <td className="p-2 text-right">
                                    <button
                                      disabled={isPaid}
                                      onClick={() => {
                                        setRecordFeesStudentId(st.id);
                                        setRecordFeesAmount(balance);
                                      }}
                                      className={`px-2 py-1 rounded text-[10px] font-bold ${
                                        isPaid
                                          ? "bg-slate-50 text-slate-300 cursor-not-allowed"
                                          : "bg-emerald-800 hover:bg-emerald-900 text-white cursor-pointer shadow-sm"
                                      }`}
                                    >
                                      Record MoMo
                                    </button>
                                  </td>
                                </tr>
                              );
                            })}
                          {activeSchoolStudents.length === 0 && (
                            <tr>
                              <td colSpan={6} className="p-6 text-center text-slate-400 italic">No registered students found in index.</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Right Section: Payment Receipt Panel */}
                  <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                    <h4 className="font-display font-bold text-slate-900 text-xs pb-2 border-b border-slate-100 flex items-center gap-1">
                      <Plus size={14} className="text-emerald-800" />
                      Issue Official Fees Receipt
                    </h4>

                    <form 
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!recordFeesStudentId || recordFeesAmount <= 0) {
                          alert("Please select a student and enter a valid payment amount.");
                          return;
                        }
                        const student = activeSchoolStudents.find(s => s.id === recordFeesStudentId);
                        if (!student) return;

                        onPayWardFees(recordFeesStudentId, recordFeesAmount, recordFeesMethod);
                        alert(`Fees payment receipt of GH₵ ${recordFeesAmount} issued to "${student.name}" successfully!`);
                        setRecordFeesStudentId("");
                        setRecordFeesRef("");
                      }}
                      className="space-y-3"
                    >
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 mb-0.5">Select Student Account</label>
                        <select
                          required
                          value={recordFeesStudentId}
                          onChange={(e) => {
                            setRecordFeesStudentId(e.target.value);
                            const st = activeSchoolStudents.find(s => s.id === e.target.value);
                            if (st) {
                              setRecordFeesAmount(st.feeBalance ?? 1200);
                            }
                          }}
                          className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none"
                        >
                          <option value="">-- Choose Student --</option>
                          {activeSchoolStudents.map(st => (
                            <option key={st.id} value={st.id}>
                              {st.name} (Bal: GH₵ {st.feeBalance ?? 1200})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 mb-0.5">Payment Amount (GH₵)</label>
                        <input
                          type="number"
                          required
                          min={1}
                          value={recordFeesAmount}
                          onChange={(e) => setRecordFeesAmount(parseInt(e.target.value) || 0)}
                          className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 mb-0.5">Settlement Method</label>
                        <select
                          value={recordFeesMethod}
                          onChange={(e) => setRecordFeesMethod(e.target.value as any)}
                          className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none"
                        >
                          <option value="Mobile Money">Mobile Money (MTN MoMo / Telecel Cash / AT)</option>
                          <option value="Bank Transfer">Bank Wire (GCB, Ecobank, Standard Chartered)</option>
                          <option value="Cash">Cash Ledger Settlement</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 mb-0.5">Reference / Transaction Code</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. TXN-98437-MOMO"
                          value={recordFeesRef}
                          onChange={(e) => setRecordFeesRef(e.target.value)}
                          className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none font-mono"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-2 rounded transition shadow-sm text-xs cursor-pointer"
                      >
                        Authorize & Print Receipt
                      </button>
                    </form>

                    <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg text-[10px] text-slate-500 leading-relaxed font-sans">
                      <strong>Automatic Parent SMS Gateway:</strong> Recording fees will automatically dispatch a real-time MoMo Receipt broadcast confirmation SMS to the guardian&apos;s registered phone number.
                    </div>
                  </div>

                </div>

              </div>
            );
          })()}

        </div>
      )}

      {/* TAB 11: REPORT CARD DESIGNER & BRANDING HUB */}
      {activeTab === "report-designer" && (
        <ReportDesignerHub
          activeSchool={activeSchool}
          students={students}
        />
      )}
        </>
      )}
    </div>
  );
};
