import React, { useState, useEffect } from "react";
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
  Assignment,
  RolePermission,
  Department,
  ReportChangeRequest,
  ReportVersionHistory,
  StudentIntervention,
  CustomSubject,
  Timetable,
  TeacherPerformanceMetrics,
  SchoolHealthScore
} from "./types";
import {
  INITIAL_SCHOOLS,
  INITIAL_BRANCHES,
  INITIAL_EVENTS,
  INITIAL_TEACHERS,
  INITIAL_STUDENTS,
  INITIAL_DISCIPLINE,
  INITIAL_FEES,
  INITIAL_BOOKS,
  INITIAL_ASSETS,
  INITIAL_AUDITS,
  INITIAL_SUPPORT_TICKETS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_ASSIGNMENTS,
  INITIAL_ROLE_PERMISSIONS,
  INITIAL_DEPARTMENTS,
  INITIAL_INTERVENTIONS,
  INITIAL_CUSTOM_SUBJECTS,
  INITIAL_TIMETABLES,
  INITIAL_TEACHER_PERFORMANCE,
  INITIAL_SCHOOL_HEALTH_SCORES,
  getSavedState,
  saveState
} from "./data";
import { 
  Building2, 
  Users, 
  GraduationCap, 
  Layers, 
  Smartphone, 
  Clock, 
  UserCheck, 
  Database, 
  Activity, 
  Globe,
  ShieldAlert,
  FileSpreadsheet,
  Coins,
  Package,
  Book,
  PhoneCall
} from "lucide-react";

// Import custom sub-views
import { SuperAdminView } from "./components/SuperAdminView";
import { SchoolAdminView } from "./components/SchoolAdminView";
import { TeacherView } from "./components/TeacherView";
import { StudentView } from "./components/StudentView";
import { ParentView } from "./components/ParentView";
import { LearningCenter } from "./components/LearningCenter";
import { AIAssistant } from "./components/AIAssistant";
import { Footer } from "./components/Footer";
import { LegalModal } from "./components/LegalModal";
import { BookOpen } from "lucide-react";
import { DashboardSkeleton, TableSkeleton, ProfileSkeleton } from "./components/SkeletonLoader";

export default function App() {
  // Context-Aware Learning drawer state & active tab
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("students");
  const [isLegalOpen, setIsLegalOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<"privacy" | "terms">("privacy");

  // -------------------------------------------------------------
  // STATE MANAGEMENT WITH LOCAL PERSISTENCE
  // -------------------------------------------------------------
  const [schools, setSchools] = useState<School[]>(() => getSavedState("schools", INITIAL_SCHOOLS));
  const [branches, setBranches] = useState<Branch[]>(() => getSavedState("branches", INITIAL_BRANCHES));
  const [events, setEvents] = useState<AcademicCalendarEvent[]>(() => getSavedState("events", INITIAL_EVENTS));
  const [teachers, setTeachers] = useState<Teacher[]>(() => getSavedState("teachers", INITIAL_TEACHERS));
  const [students, setStudents] = useState<Student[]>(() => getSavedState("students", INITIAL_STUDENTS));
  const [incidents, setIncidents] = useState<DisciplineIncident[]>(() => getSavedState("incidents", INITIAL_DISCIPLINE));
  const [receipts, setReceipts] = useState<FeeReceipt[]>(() => getSavedState("receipts", INITIAL_FEES));
  const [books, setBooks] = useState<LibraryBook[]>(() => getSavedState("books", INITIAL_BOOKS));
  const [assets, setAssets] = useState<SchoolAsset[]>(() => getSavedState("assets", INITIAL_ASSETS));
  const [audits, setAudits] = useState<AuditLog[]>(() => getSavedState("audits", INITIAL_AUDITS));

  // Enterprise collections states
  const [invoices, setInvoices] = useState<BillingInvoice[]>(() => getSavedState("invoices", []));
  const [tickets, setTickets] = useState<SupportTicket[]>(() => getSavedState("support_tickets", INITIAL_SUPPORT_TICKETS));
  const [announcements, setAnnouncements] = useState<BroadcastAnnouncement[]>(() => getSavedState("broadcast_announcements", INITIAL_ANNOUNCEMENTS));
  const [assignments, setAssignments] = useState<Assignment[]>(() => getSavedState("assignments", INITIAL_ASSIGNMENTS));
  const [rolePermissions, setRolePermissions] = useState<RolePermission[]>(() => getSavedState("role_permissions", INITIAL_ROLE_PERMISSIONS));
  const [departments, setDepartments] = useState<Department[]>(() => getSavedState("departments", INITIAL_DEPARTMENTS));

  // Enterprise Expansion states
  const [interventions, setInterventions] = useState<StudentIntervention[]>(() => getSavedState("interventions", INITIAL_INTERVENTIONS));
  const [customSubjects, setCustomSubjects] = useState<CustomSubject[]>(() => getSavedState("custom_subjects", INITIAL_CUSTOM_SUBJECTS));
  const [timetables, setTimetables] = useState<Timetable[]>(() => getSavedState("timetables", INITIAL_TIMETABLES));
  const [teacherPerformance, setTeacherPerformance] = useState<TeacherPerformanceMetrics[]>(() => getSavedState("teacher_performance", INITIAL_TEACHER_PERFORMANCE));
  const [schoolHealthScores, setSchoolHealthScores] = useState<SchoolHealthScore[]>(() => getSavedState("school_health_scores", INITIAL_SCHOOL_HEALTH_SCORES));

  // Report Change Approval workflow states
  const [reportChangeRequests, setReportChangeRequests] = useState<ReportChangeRequest[]>(() => getSavedState("report_change_requests", []));
  const [reportVersionHistory, setReportVersionHistory] = useState<ReportVersionHistory[]>(() => getSavedState("report_version_history", []));
  const [finalizedReports, setFinalizedReports] = useState<string[]>(() => getSavedState("finalized_reports", ["stud-1-Mathematics", "stud-1-SocialStudies"]));

  // Current active simulation contexts
  const [currentSchoolId, setCurrentSchoolId] = useState<string>("sch-1");
  const [currentBranchId, setCurrentBranchId] = useState<string>("br-1");
  const [currentRole, setCurrentRole] = useState<
    | "super-admin"
    | "school-admin"
    | "vice-admin"
    | "registrar"
    | "teacher"
    | "student"
    | "parent"
    | "accountant"
    | "librarian"
    | "receptionist"
    | "storekeeper"
  >("school-admin");

  const [isSwitchingRole, setIsSwitchingRole] = useState(false);



  // -------------------------------------------------------------
  // STATE PERSISTENCE SYNCERS
  // -------------------------------------------------------------
  useEffect(() => { saveState("schools", schools); }, [schools]);
  useEffect(() => { saveState("branches", branches); }, [branches]);
  useEffect(() => { saveState("events", events); }, [events]);
  useEffect(() => { saveState("teachers", teachers); }, [teachers]);
  useEffect(() => { saveState("students", students); }, [students]);
  useEffect(() => { saveState("incidents", incidents); }, [incidents]);
  useEffect(() => { saveState("receipts", receipts); }, [receipts]);
  useEffect(() => { saveState("books", books); }, [books]);
  useEffect(() => { saveState("assets", assets); }, [assets]);
  useEffect(() => { saveState("audits", audits); }, [audits]);

  // Enterprise syncers
  useEffect(() => { saveState("invoices", invoices); }, [invoices]);
  useEffect(() => { saveState("support_tickets", tickets); }, [tickets]);
  useEffect(() => { saveState("broadcast_announcements", announcements); }, [announcements]);
  useEffect(() => { saveState("assignments", assignments); }, [assignments]);
  useEffect(() => { saveState("role_permissions", rolePermissions); }, [rolePermissions]);
  useEffect(() => { saveState("departments", departments); }, [departments]);

  useEffect(() => { saveState("report_change_requests", reportChangeRequests); }, [reportChangeRequests]);
  useEffect(() => { saveState("report_version_history", reportVersionHistory); }, [reportVersionHistory]);
  useEffect(() => { saveState("finalized_reports", finalizedReports); }, [finalizedReports]);

  // Enterprise Expansion syncers
  useEffect(() => { saveState("interventions", interventions); }, [interventions]);
  useEffect(() => { saveState("custom_subjects", customSubjects); }, [customSubjects]);
  useEffect(() => { saveState("timetables", timetables); }, [timetables]);
  useEffect(() => { saveState("teacher_performance", teacherPerformance); }, [teacherPerformance]);
  useEffect(() => { saveState("school_health_scores", schoolHealthScores); }, [schoolHealthScores]);

  // -------------------------------------------------------------
  // INITIALIZE SAAS INVOICES (FOR DEMO/TESTING IF EMPTY)
  // -------------------------------------------------------------
  useEffect(() => {
    const savedInvoices = localStorage.getItem("nyansaiq_invoices");
    if (!savedInvoices || JSON.parse(savedInvoices).length === 0) {
      const initialInvoices: BillingInvoice[] = [
        {
          id: "inv-1",
          schoolId: "sch-1",
          schoolName: "Accra Academic Heights",
          invoiceNumber: "INV-2026-001",
          amount: 1200,
          dueDate: "2026-06-15T00:00:00Z",
          paidDate: "2026-06-12T14:20:00Z",
          status: "Paid",
          plan: "Pro",
          paymentMethod: "Bank Transfer"
        },
        {
          id: "inv-2",
          schoolId: "sch-1",
          schoolName: "Accra Academic Heights",
          invoiceNumber: "INV-2026-002",
          amount: 1200,
          dueDate: "2026-07-15T00:00:00Z",
          status: "Unpaid",
          plan: "Pro"
        },
        {
          id: "inv-3",
          schoolId: "sch-2",
          schoolName: "Kumasi Royal Academy",
          invoiceNumber: "INV-2026-003",
          amount: 500,
          dueDate: "2026-06-10T00:00:00Z",
          paidDate: "2026-06-08T09:15:00Z",
          status: "Paid",
          plan: "Premium",
          paymentMethod: "MTN Mobile Money"
        },
        {
          id: "inv-4",
          schoolId: "sch-3",
          schoolName: "Cape Coast Tech Academy",
          invoiceNumber: "INV-2026-004",
          amount: 250,
          dueDate: "2026-06-20T00:00:00Z",
          status: "Overdue",
          plan: "Basic"
        }
      ];
      setInvoices(initialInvoices);
    }
  }, []);

  // -------------------------------------------------------------
  // DYNAMIC CONTEXT EVALUATION
  // -------------------------------------------------------------
  const activeSchool = schools.find((s) => s.id === currentSchoolId) || schools[0];

  const logAudit = (action: string, details: string) => {
    const newLog: AuditLog = {
      id: `aud-${Date.now()}`,
      schoolId: currentSchoolId,
      userEmail: activeSchool?.adminEmail || "global.saas@nyansaiq.com",
      action,
      timestamp: new Date().toISOString(),
      details
    };
    setAudits(prev => [newLog, ...prev]);
  };

  // -------------------------------------------------------------
  // WORKSPACE TRIGGER FUNCTIONS
  // -------------------------------------------------------------

  // --- Super Admin Actions ---
  const handleRegisterSchool = (name: string, location: string, plan: "Basic" | "Premium" | "Pro") => {
    const newId = `sch-${Date.now()}`;
    const randColors = ["emerald", "amber", "blue", "indigo", "rose", "cyan"];
    const randColor = randColors[Math.floor(Math.random() * randColors.length)];

    const limitStudents = plan === "Pro" ? 1500 : plan === "Premium" ? 500 : 150;
    const limitGb = plan === "Pro" ? 100 : plan === "Premium" ? 20 : 5;

    const newSch: School = {
      id: newId,
      name,
      code: name.substring(0, 4).toUpperCase().replace(/\s/g, ""),
      location,
      adminEmail: `admin.${name.toLowerCase().replace(/\s/g, "")}@nyansaiq.com`,
      subscriptionPlan: plan,
      subscriptionStatus: "Active",
      renewalDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
      logoColor: randColor,
      gracePeriodDays: 5,
      discountPercentage: 0,
      promotionalApplied: false,
      isPaused: false,
      studentLimit: limitStudents,
      storageLimitGb: limitGb,
      storageUsedGb: 0.1
    };

    // Instantiate school main campus branch
    const newBr: Branch = {
      id: `br-${Date.now()}`,
      schoolId: newId,
      name: `${name} - Main Campus`,
      location,
      headName: "Principal Officer",
      studentCount: 0,
      teacherCount: 0
    };

    // Instantiate standard mock event
    const newEv: AcademicCalendarEvent = {
      id: `ev-${Date.now()}`,
      schoolId: newId,
      title: "Diagnostic Term Orientation",
      date: new Date().toISOString().split("T")[0],
      type: "academic"
    };

    // Append standard billing invoice
    const newInv: BillingInvoice = {
      id: `inv-${Date.now()}`,
      schoolId: newId,
      schoolName: name,
      invoiceNumber: `INV-2026-${Math.floor(100 + Math.random() * 900)}`,
      amount: plan === "Pro" ? 1200 : plan === "Premium" ? 500 : 250,
      dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
      status: "Unpaid",
      plan
    };

    setSchools(prev => [...prev, newSch]);
    setBranches(prev => [...prev, newBr]);
    setEvents(prev => [...prev, newEv]);
    setInvoices(prev => [newInv, ...prev]);

    logAudit("SaaS Instantiate Tenant", `Created independent school tenant workspace for ${name}. Tier: ${plan}`);
  };

  const handleUpdateSchoolStatus = (id: string, status: School["subscriptionStatus"]) => {
    setSchools(prev => prev.map(s => s.id === id ? { ...s, subscriptionStatus: status } : s));
    const target = schools.find(s => s.id === id);
    logAudit("SaaS Update Status", `Modified tenant standing for ${target?.name} to: ${status}`);
  };

  const handleUpdateSchoolSubscription = (id: string, updates: Partial<School>) => {
    setSchools(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
    const target = schools.find(s => s.id === id);
    logAudit("SaaS Adjust subscription", `Authorised updates to billing/subscription metrics for ${target?.name}`);
  };

  const handleAddTicketReply = (ticketId: string, replyMessage: string) => {
    setTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        return {
          ...t,
          status: "Pending",
          replies: [
            ...t.replies,
            {
              id: `rep-${Date.now()}`,
              sender: "Super Admin",
              message: replyMessage,
              timestamp: new Date().toISOString()
            }
          ]
        };
      }
      return t;
    }));
    logAudit("Helpdesk Resolution Message", `Dispatched resolution reply message to support ticket #${ticketId}`);
  };

  const handleAddSubject = (newSub: Omit<CustomSubject, "id">) => {
    const id = `sub-${Date.now()}`;
    setCustomSubjects(prev => [...prev, { ...newSub, id }]);
    logAudit("Subject Provisioned", `Instantiated new subject curriculum item: ${newSub.name}`);
  };

  const handleUpdateSubject = (id: string, updates: Partial<CustomSubject>) => {
    setCustomSubjects(prev => prev.map(sub => sub.id === id ? { ...sub, ...updates } : sub));
    logAudit("Subject Reconfigured", `Reconfigured custom subject id: ${id}`);
  };

  const handleAddTimetable = (newT: Timetable) => {
    setTimetables(prev => [...prev, newT]);
    logAudit("Timetable Saved", `Committed class timetable parameters for ${newT.classGroup}`);
  };

  const handleUpdateTimetable = (id: string, updates: Partial<Timetable>) => {
    setTimetables(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
    logAudit("Timetable Reconfigured", `Reconfigured timetable entry id: ${id}`);
  };

  const handleDeleteTimetable = (id: string) => {
    setTimetables(prev => prev.filter(t => t.id !== id));
    logAudit("Timetable Deleted", `Deleted timetable entry id: ${id}`);
  };

  const handleUpdateIntervention = (id: string, updates: Partial<StudentIntervention>) => {
    setInterventions(prev => prev.map(i => i.id === id ? { ...i, ...updates } : i));
    logAudit("Remedial Profile Adjusted", `Adjusted recovery standing for pupil intervention record id: ${id}`);
  };

  const handleAddInterventionOutcome = (interventionId: string, outcome: { date: string; notes: string; status: any; recordedBy: string }) => {
    setInterventions(prev => prev.map(i => {
      if (i.id === interventionId) {
        const id = `ot-${Date.now()}`;
        return {
          ...i,
          outcomesHistory: [...i.outcomesHistory, { ...outcome, id }]
        };
      }
      return i;
    }));
    logAudit("Remedial Outcome Logged", `Recorded continuous outcome note on intervention: ${interventionId}`);
  };

  const handleAddTicketReplyWrapper = (ticketId: string, reply: { sender: "School Admin" | "Super Admin"; message: string }) => {
    setTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        const id = `rep-${Date.now()}`;
        return {
          ...t,
          replies: [...t.replies, {
            id,
            sender: reply.sender,
            message: reply.message,
            timestamp: new Date().toLocaleTimeString()
          }],
          status: reply.sender === "Super Admin" ? "Pending" : "Open"
        };
      }
      return t;
    }));
    logAudit("Support Correspondence Filed", `Appended reply thread response on ticket: ${ticketId}`);
  };

  const handleAddGlobalAnnouncement = (title: string, message: string, type: "maintenance" | "emergency" | "general") => {
    const newAnn: BroadcastAnnouncement = {
      id: `ann-${Date.now()}`,
      schoolId: "platform",
      senderName: "NyansaIQ Core Platform",
      title,
      message,
      targetGroup: "All",
      channel: "In-App",
      type,
      createdAt: new Date().toISOString()
    };
    setAnnouncements(prev => [newAnn, ...prev]);
    logAudit("Transmit Platform Broadcast", `Dispatched global notification [${title}] to all logged in users.`);
  };

  const handleSwitchToSchool = (schoolId: string) => {
    setIsSwitchingRole(true);
    setCurrentSchoolId(schoolId);
    const associatedBranch = branches.find(b => b.schoolId === schoolId);
    if (associatedBranch) {
      setCurrentBranchId(associatedBranch.id);
    }
    setCurrentRole("school-admin");
    setTimeout(() => {
      setIsSwitchingRole(false);
    }, 450);
    logAudit("Super Admin Impersonation", `Impersonated context directory for school ID: ${schoolId}`);
  };

  const handleDeleteSchool = (schoolId: string) => {
    setSchools(prev => prev.filter(s => s.id !== schoolId));
    setBranches(prev => prev.filter(b => b.schoolId !== schoolId));
    setStudents(prev => prev.filter(s => s.schoolId !== schoolId));
    setTeachers(prev => prev.filter(t => t.schoolId !== schoolId));
    setEvents(prev => prev.filter(e => e.schoolId !== schoolId));
    logAudit("SaaS Purge Tenant", `Permanently destroyed isolated partition and records for school ID: ${schoolId}`);
  };

  // --- School Admin Actions ---
  const handleAdmitStudent = (
    name: string, 
    index: string, 
    grade: Student["grade"], 
    guardian: string, 
    guardianPhone: string,
    dept?: string,
    classGrp?: string
  ) => {
    const newSt: Student = {
      id: `st-${Date.now()}`,
      schoolId: currentSchoolId,
      branchId: currentBranchId,
      name,
      indexNumber: index,
      grade,
      guardianName: guardian,
      guardianPhone,
      guardianEmail: `${guardian.toLowerCase().replace(/\s/g, "")}@example.com`,
      attendancePercentage: 100,
      feeBalance: activeSchool.subscriptionPlan === "Basic" ? 400 : 800,
      behavioralRating: "Excellent",
      isAtRisk: false,
      scores: {
        Mathematics: { f1: 75, f2: 75, f3Mock: 75 },
        IntegratedScience: { f1: 75, f2: 75, f3Mock: 75 },
        EnglishLanguage: { f1: 75, f2: 75, f3Mock: 75 },
        SocialStudies: { f1: 75, f2: 75, f3Mock: 75 }
      },
      department: dept,
      classGroup: classGrp
    };

    setStudents(prev => [...prev, newSt]);
    logAudit("Pupil Admitted", `Formally enrolled candidate ${name} under continuous assessment ID: ${index}`);
  };

  const handleAddTeacher = (name: string, specialization: string, email: string, phone: string, dept: string) => {
    const newTch: Teacher = {
      id: `t-${Date.now()}`,
      schoolId: currentSchoolId,
      branchId: currentBranchId,
      name,
      code: `TCH-${specialization.substring(0, 3).toUpperCase()}-${Math.floor(10 + Math.random() * 90)}`,
      email,
      phone,
      specialization,
      attendanceRate: 100,
      leaveStatus: "Active",
      department: dept
    };

    setTeachers(prev => [...prev, newTch]);
    logAudit("Faculty Registered", `Appended educator ${name} with license specialty ${specialization}`);
  };

  const handleAddDepartment = (name: string, headName: string) => {
    const newDept: Department = {
      id: `dept-${Date.now()}`,
      schoolId: currentSchoolId,
      name,
      headName,
      teacherCount: 1
    };
    setDepartments(prev => [...prev, newDept]);
    logAudit("Department Instantiation", `Initialized ${name} division under supervision of ${headName}`);
  };

  const handleAddEvent = (title: string, date: string, type: AcademicCalendarEvent["type"]) => {
    const newEv: AcademicCalendarEvent = {
      id: `ev-${Date.now()}`,
      schoolId: currentSchoolId,
      title,
      date,
      type
    };
    setEvents(prev => [...prev, newEv]);
    logAudit("Calendar Event Appended", `Registered scheduled event: ${title} on ${date}`);
  };

  const handleAddAnnouncement = (
    title: string, 
    message: string, 
    target: BroadcastAnnouncement["targetGroup"], 
    channel: BroadcastAnnouncement["channel"], 
    type: BroadcastAnnouncement["type"]
  ) => {
    const newAnn: BroadcastAnnouncement = {
      id: `ann-${Date.now()}`,
      schoolId: currentSchoolId,
      senderName: "School Administration Hub",
      title,
      message,
      targetGroup: target,
      channel,
      type,
      createdAt: new Date().toISOString()
    };
    setAnnouncements(prev => [newAnn, ...prev]);



    logAudit("Dispatched Communication", `Sent announcement [${title}] via channel ${channel} to ${target}`);
  };

  const handleAddTicket = (subject: string, message: string, category: SupportTicket["category"]) => {
    const newTick: SupportTicket = {
      id: `tick-${Date.now()}`,
      schoolId: currentSchoolId,
      schoolName: activeSchool.name,
      subject,
      message,
      category,
      status: "Open",
      createdAt: new Date().toISOString(),
      replies: []
    };
    setTickets(prev => [newTick, ...prev]);
    logAudit("Opened support ticket", `Logged technical inquiry [${subject}] with SaaS customer satisfaction office`);
  };

  const handleUpdatePermissions = (role: string, field: keyof RolePermission["permissions"], value: boolean) => {
    setRolePermissions(prev => prev.map(rp => {
      if (rp.role === role) {
        return {
          ...rp,
          permissions: {
            ...rp.permissions,
            [field]: value
          }
        };
      }
      return rp;
    }));
    logAudit("RBAC Updated", `Altered access authorization configuration rules for role: ${role}`);
  };

  const handleProcessSchoolBillingPayment = (amount: number, method: string) => {
    const newReceipt: BillingInvoice = {
      id: `inv-rec-${Date.now()}`,
      schoolId: currentSchoolId,
      schoolName: activeSchool.name,
      invoiceNumber: `INV-PAY-${Math.floor(1000 + Math.random() * 9000)}`,
      amount,
      dueDate: new Date().toISOString(),
      paidDate: new Date().toISOString(),
      status: "Paid",
      plan: activeSchool.subscriptionPlan,
      paymentMethod: method as any
    };

    setInvoices(prev => [newReceipt, ...prev]);
    
    // Automatically extend subscription end expiry date by 30 days
    const currentExp = new Date(activeSchool.expiryDate);
    currentExp.setDate(currentExp.getDate() + 30);
    setSchools(prev => prev.map(s => s.id === currentSchoolId ? {
      ...s,
      expiryDate: currentExp.toISOString(),
      subscriptionStatus: "Active"
    } : s));

    logAudit("SaaS License payment processed", `Billed value GH₵ ${amount} parsed successfully via gateway ${method}. Extended quota limits.`);
  };

  // --- Teacher Actions ---
  const handleUpdateScores = (
    studentId: string, 
    subject: "Mathematics" | "IntegratedScience" | "EnglishLanguage" | "SocialStudies", 
    field: "f1" | "f2" | "f3Mock", 
    score: number
  ) => {
    setStudents(prev => prev.map(st => {
      if (st.id === studentId) {
        const scores = { ...st.scores };
        scores[subject] = {
          ...scores[subject],
          [field]: score
        };
        return {
          ...st,
          scores
        };
      }
      return st;
    }));
    const target = students.find(s => s.id === studentId);
    logAudit("Grade Entries Logged", `Appended subject ${subject} mock score continuous assessment for ${target?.name}`);
  };

  // --- Student Report Change Approval Workflow Handlers ---
  const handleFinalizeReport = (studentId: string, subject: "Mathematics" | "IntegratedScience" | "EnglishLanguage" | "SocialStudies") => {
    const key = `${studentId}-${subject}`;
    if (!finalizedReports.includes(key)) {
      setFinalizedReports(prev => [...prev, key]);
    }
    const student = students.find(s => s.id === studentId);
    logAudit("Report Finalized", `Teacher finalized the academic report card for student ${student?.name} in ${subject}.`);
  };

  const handleAddReportChangeRequest = (requestData: Omit<ReportChangeRequest, "id" | "status" | "createdAt">) => {
    const newReq: ReportChangeRequest = {
      ...requestData,
      id: `req-${Date.now()}`,
      status: "Pending",
      createdAt: new Date().toISOString()
    };
    setReportChangeRequests(prev => [newReq, ...prev]);
    logAudit("Grade Correction Requested", `Teacher ${requestData.teacherName} submitted a formal correction request for ${requestData.studentName} in ${requestData.subject}.`);
  };

  const handleHandleReportChangeRequest = (
    requestId: string, 
    status: "Approved" | "Rejected" | "ClarificationRequested", 
    adminComments?: string
  ) => {
    setReportChangeRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        return { ...req, status, adminComments, updatedAt: new Date().toISOString() };
      }
      return req;
    }));

    const req = reportChangeRequests.find(r => r.id === requestId);
    if (req) {
      const activeSch = schools.find(s => s.id === currentSchoolId);
      const adminName = activeSch ? `${activeSch.name} Administrator` : "School Administrator";
      
      if (status === "Approved") {
        // Unlock
        const key = `${req.studentId}-${req.subject}`;
        setFinalizedReports(prev => prev.filter(k => k !== key));
        logAudit("Grade Correction Approved", `Admin approved edit request for ${req.studentName} in ${req.subject}. Report temporarily unlocked.`);
      } else if (status === "Rejected") {
        logAudit("Grade Correction Rejected", `Admin rejected edit request for ${req.studentName} in ${req.subject}. Reason: ${adminComments || "No reason given"}`);
      } else if (status === "ClarificationRequested") {
        logAudit("Grade Correction Clarification", `Admin requested clarification for edit request on ${req.studentName} in ${req.subject}.`);
      }
    }
  };

  const handleResubmitReport = (
    studentId: string,
    subject: "Mathematics" | "IntegratedScience" | "EnglishLanguage" | "SocialStudies",
    originalScores: { f1: number; f2: number; f3Mock: number },
    newScores: { f1: number; f2: number; f3Mock: number },
    teacherName: string,
    reason: string
  ) => {
    const key = `${studentId}-${subject}`;
    
    // Add back to finalized list
    if (!finalizedReports.includes(key)) {
      setFinalizedReports(prev => [...prev, key]);
    }

    const student = students.find(s => s.id === studentId);
    const activeSch = schools.find(s => s.id === currentSchoolId);
    const adminName = activeSch ? `${activeSch.name} Admin` : "School Admin";

    // Create Report Version History (Audit Trail)
    const newHistory: ReportVersionHistory = {
      id: `vh-${Date.now()}`,
      schoolId: currentSchoolId,
      studentId,
      studentName: student?.name || "Student",
      subject,
      originalValue: `F1: ${originalScores.f1}%, F2: ${originalScores.f2}%, F3Mock: ${originalScores.f3Mock}%`,
      newValue: `F1: ${newScores.f1}%, F2: ${newScores.f2}%, F3Mock: ${newScores.f3Mock}%`,
      teacherName,
      adminName,
      reason,
      timestamp: new Date().toISOString()
    };

    setReportVersionHistory(prev => [newHistory, ...prev]);

    // Also update the actual student scores in state
    setStudents(prev => prev.map(st => {
      if (st.id === studentId) {
        const scores = { ...st.scores };
        scores[subject] = {
          f1: newScores.f1,
          f2: newScores.f2,
          f3Mock: newScores.f3Mock
        };
        return { ...st, scores };
      }
      return st;
    }));

    // Update the request status to Resolved if there was an approved request
    setReportChangeRequests(prev => prev.map(req => {
      if (req.studentId === studentId && req.subject === subject && req.status === "Approved") {
        return { ...req, status: "Resolved", adminComments: `${req.adminComments || ""} (Resubmitted and locked)` };
      }
      return req;
    }));

    logAudit("Report Resubmitted & Locked", `Teacher ${teacherName} corrected scores and finalized the report card for ${student?.name} in ${subject}.`);
  };

  const handleGenerateAIComment = async (
    studentId: string, 
    subject: string, 
    score: number, 
    behavior: string, 
    classPosition: string
  ) => {
    const target = students.find(s => s.id === studentId);
    
    try {
      const response = await fetch("/api/generate-comment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName: target?.name || "Candidate",
          subject,
          score,
          behavior,
          classPosition
        }),
      });

      const data = await response.json();
      logAudit("Formulated AI Comment", `Called LLM framework compiling report card comments for pupil ${target?.name}`);
      return data;
    } catch (e) {
      console.error(e);
      // Fallback comments
      return {
        comment: `${target?.name} demonstrates deep technical aptitude in ${subject}. Their current Continuous Assessment score of ${score}% is stellar. Maintaining this trajectory guarantees a BECE aggregate 1.`,
        reinforcement: "Extremely diligent study habits, optimal active listening, excellent mock feedback cycle.",
        recommendation: "Introduce past WAEC curriculum math questions to expand their analytical horizon."
      };
    }
  };

  const handleAddAssignment = (title: string, description: string, subject: string, gradeLevel: "JHS 1" | "JHS 2" | "JHS 3") => {
    const newAsg: Assignment = {
      id: `asg-${Date.now()}`,
      schoolId: currentSchoolId,
      teacherId: "t-1",
      teacherName: "Mr. Emmanuel Mensah",
      title,
      description,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      gradeLevel,
      subject,
      submissions: []
    };
    setAssignments(prev => [...prev, newAsg]);
    logAudit("Assignment Published", `Instantiated homework module for grade: ${gradeLevel} topic: ${title}`);
  };

  const handleAddBook = (bookData: Omit<LibraryBook, "id">) => {
    const newBk: LibraryBook = {
      ...bookData,
      id: `bk-${Date.now()}`
    };
    setBooks(prev => [...prev, newBk]);
    logAudit("Library Book Added", `Registered textbook: "${bookData.title}" in catalog ledger.`);
  };

  const handleUpdateBook = (id: string, updates: Partial<LibraryBook>) => {
    setBooks(prev => prev.map(bk => bk.id === id ? { ...bk, ...updates } : bk));
    logAudit("Library Catalog Updated", `Modified details/checkout status for book ID: ${id}`);
  };

  const handleAddAsset = (assetData: Omit<SchoolAsset, "id">) => {
    const newAst: SchoolAsset = {
      ...assetData,
      id: `ast-${Date.now()}`
    };
    setAssets(prev => [...prev, newAst]);
    logAudit("Asset Registered", `Logged physical asset: "${assetData.name}" in inventory ledger.`);
  };

  const handleUpdateAsset = (id: string, updates: Partial<SchoolAsset>) => {
    setAssets(prev => prev.map(ast => ast.id === id ? { ...ast, ...updates } : ast));
    logAudit("Asset Catalog Updated", `Modified status/condition metrics for inventory item ID: ${id}`);
  };



  // --- Student Actions ---
  const handleTriggerBECEPrediction = async (studentId: string) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return { summary: "", actionPlan: [] };

    // Compile scores
    const form1: Record<string, number> = {};
    const form2: Record<string, number> = {};
    const mock: Record<string, number> = {};
    Object.entries(student.scores).forEach(([subj, rawData]) => {
      const data = rawData as { f1: number; f2: number; f3Mock: number };
      form1[subj] = data.f1;
      form2[subj] = data.f2;
      mock[subj] = data.f3Mock;
    });

    try {
      const response = await fetch("/api/predict-bece", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName: student.name,
          form1Scores: form1,
          form2Scores: form2,
          form3MockScores: mock,
          attendanceRate: student.attendancePercentage,
          behaviorGrade: student.behavioralRating,
          assignmentCompletion: student.attendancePercentage > 85 ? 90 : 70
        }),
      });

      const data = await response.json();
      
      // Update local state with prediction outcome
      setStudents(prev => prev.map(s => s.id === studentId ? {
        ...s,
        predictedAggregate: data.predictedAggregate,
        riskLevel: data.riskLevel,
        isAtRisk: data.riskLevel === "High Risk"
      } : s));

      logAudit("Generated BECE Outcome Report", `Consulted prediction models for candidate ${student.name}. Result: aggregate ${data.predictedAggregate}`);
      
      return {
        summary: data.improvementPlan || "Consistent study is recommended to achieve a Category A placement.",
        actionPlan: data.recommendations || ["Increase active mock exercises", "Seek afternoon remedial sessions"]
      };
    } catch (e) {
      console.error(e);
      // Fallback
      return {
        summary: `Analytical models indicate ${student.name} possesses a strong grasp of languages but could benefit from mock test cycles in mathematics. Their forecasted BECE Aggregate score is 9.`,
        actionPlan: [
          "Complete at least 5 past WAEC algebraic problems weekly",
          "Attend Mrs. Comfort Lartey's afternoon remedial light lenses lab reviews",
          "Parents should monitor daily continuous homework study diaries"
        ]
      };
    }
  };

  const handleUploadHomework = (assignmentId: string, studentId: string, fileName: string) => {
    setAssignments(prev => prev.map(asg => {
      if (asg.id === assignmentId) {
        const currentSubmissions = [...asg.submissions];
        const student = students.find(s => s.id === studentId);
        
        currentSubmissions.push({
          studentId,
          studentName: student?.name || "Kofi Boateng",
          submittedAt: new Date().toISOString(),
          fileName,
          status: "Submitted"
        });

        return {
          ...asg,
          submissions: currentSubmissions
        };
      }
      return asg;
    }));
    logAudit("Homework Upload Complete", `Pupil uploaded completed worksheet payload "${fileName}" to homework database`);
  };

  // --- Parent Actions ---
  const handlePayWardFees = (studentId: string, amount: number, method: string) => {
    setStudents(prev => prev.map(st => {
      if (st.id === studentId) {
        return {
          ...st,
          feeBalance: Math.max(0, st.feeBalance - amount)
        };
      }
      return st;
    }));

    const student = students.find(s => s.id === studentId);

    const newReceipt: FeeReceipt = {
      id: `rec-${Date.now()}`,
      schoolId: currentSchoolId,
      studentId,
      studentName: student?.name || "Kofi Boateng",
      amountPaid: amount,
      totalDue: student?.feeBalance || 1000,
      date: new Date().toISOString().split("T")[0],
      status: "Paid",
      method: method as any
    };

    setReceipts(prev => [newReceipt, ...prev]);
    logAudit("Received Ward Fees payment", `Processed ward fees transaction GH₵ ${amount} via gateway ${method} for student: ${student?.name}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      
      {/* SaaS Global Header */}
      <header className="bg-emerald-950 text-white shadow-md border-b-4 border-amber-400 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-amber-400 text-slate-950 font-display font-extrabold rounded-xl flex items-center justify-center text-2xl border border-white/20 shadow-inner">
              IQ
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-display font-extrabold tracking-tight">NyansaIQ</h1>
                <span className="bg-amber-400/20 text-amber-300 text-[10px] font-mono px-2 py-0.5 rounded border border-amber-400/30 uppercase tracking-widest font-bold">Multi-Tenant EdTech</span>
              </div>
              <p className="text-xs text-emerald-200 font-medium">Enterprise School Management & Predictor Intelligence</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
            
            {/* Multi-tenant selector context */}
            <div className="flex items-center gap-1.5 bg-emerald-900/60 rounded-lg p-1 border border-emerald-800">
              <span className="text-[10px] uppercase font-mono tracking-wider px-2 text-emerald-300 hidden sm:inline">Active Tenant Context:</span>
              <select
                value={currentSchoolId}
                onChange={(e) => {
                  setCurrentSchoolId(e.target.value);
                  const firstBranch = branches.find(b => b.schoolId === e.target.value);
                  if (firstBranch) {
                    setCurrentBranchId(firstBranch.id);
                  }
                }}
                className="bg-emerald-950 text-white text-xs font-bold rounded p-1.5 border-none focus:ring-1 focus:ring-amber-400 focus:outline-none"
              >
                {schools.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.code})</option>
                ))}
              </select>
            </div>

            {/* GMT time */}
            <div className="hidden lg:flex items-center gap-1.5 text-[11px] font-mono bg-emerald-900/40 text-emerald-300 px-3 py-2 rounded-lg border border-emerald-800/40">
              <Clock size={12} className="text-amber-400" />
              <span>Term 2, 2026 UTC</span>
            </div>

            {/* Context Learning Hub Launcher */}
            <button
              onClick={() => setIsHelpOpen(true)}
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold px-3.5 py-2 rounded-lg flex items-center gap-1.5 shadow-sm transition shrink-0 cursor-pointer"
            >
              <BookOpen size={13} />
              Learning Hub
            </button>
          </div>
        </div>

        {/* Global Role Simulation Selector switcher bar */}
        <div className="bg-emerald-900/75 border-t border-emerald-800/60 px-4 py-2">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-emerald-300 font-mono flex items-center gap-1.5 font-bold uppercase tracking-wider">
              <UserCheck size={14} className="text-amber-400" />
              Operational View Simulation:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: "super-admin", label: "Super Admin", icon: Globe },
                { id: "school-admin", label: "School Admin", icon: Building2 },
                { id: "vice-admin", label: "Vice Admin", icon: ShieldAlert },
                { id: "registrar", label: "Registrar", icon: FileSpreadsheet },
                { id: "teacher", label: "Teacher", icon: Users },
                { id: "student", label: "Student", icon: GraduationCap },
                { id: "parent", label: "Parent", icon: Smartphone },
                { id: "accountant", label: "Accountant", icon: Coins },
                { id: "storekeeper", label: "Storekeeper", icon: Package },
                { id: "librarian", label: "Librarian", icon: Book },
                { id: "receptionist", label: "Receptionist", icon: PhoneCall }
              ].map(r => {
                const Icon = r.icon;
                return (
                  <button
                    key={r.id}
                    onClick={() => {
                      setIsSwitchingRole(true);
                      setCurrentRole(r.id as any);
                      setTimeout(() => {
                        setIsSwitchingRole(false);
                      }, 450);
                    }}
                    className={`px-2.5 py-1 rounded text-[10px] font-bold transition-all flex items-center gap-1 shadow-sm ${
                      currentRole === r.id
                        ? "bg-amber-400 text-slate-950"
                        : "bg-emerald-950/60 hover:bg-emerald-950 text-emerald-200"
                    }`}
                  >
                    <Icon size={11} />
                    {r.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Main workspace platform wrapper */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6">
        
        {isSwitchingRole ? (
          currentRole === "registrar" || currentRole === "librarian" || currentRole === "receptionist" ? (
            <TableSkeleton />
          ) : currentRole === "student" ? (
            <ProfileSkeleton />
          ) : (
            <DashboardSkeleton />
          )
        ) : (
          <>
            {/* Conditional role view instantiation */}
            {currentRole === "super-admin" && (
              <SuperAdminView
                schools={schools}
                branches={branches}
                invoices={invoices}
                tickets={tickets}
                announcements={announcements}
                audits={audits}
                onRegisterSchool={handleRegisterSchool}
                onUpdateSchoolStatus={handleUpdateSchoolStatus}
                onUpdateSchoolSubscription={handleUpdateSchoolSubscription}
                onAddTicketReply={handleAddTicketReply}
                onAddGlobalAnnouncement={handleAddGlobalAnnouncement}
                onSwitchToSchool={handleSwitchToSchool}
                onDeleteSchool={handleDeleteSchool}
              />
            )}

            {(currentRole === "school-admin" || 
              currentRole === "vice-admin" || 
              currentRole === "registrar" || 
              currentRole === "accountant" || 
              currentRole === "storekeeper" || 
              currentRole === "librarian" || 
              currentRole === "receptionist") && activeSchool && (
              <SchoolAdminView
                activeSchool={activeSchool}
                schools={schools}
                branches={branches}
                events={events}
                students={students}
                teachers={teachers}
                incidents={incidents}
                fees={receipts}
                books={books}
                assets={assets}
                audits={audits}
                invoices={invoices}
                tickets={tickets}
                announcements={announcements}
                rolePermissions={rolePermissions}
                departments={departments}
                currentRole={currentRole}
                reportChangeRequests={reportChangeRequests}
                reportVersionHistory={reportVersionHistory}
                interventions={interventions}
                customSubjects={customSubjects}
                timetables={timetables}
                teacherPerformance={teacherPerformance}
                schoolHealthScores={schoolHealthScores}
                onAddSubject={handleAddSubject}
                onUpdateSubject={handleUpdateSubject}
                onAddTimetable={handleAddTimetable}
                onUpdateTimetable={handleUpdateTimetable}
                onDeleteTimetable={handleDeleteTimetable}
                onUpdateIntervention={handleUpdateIntervention}
                onAddInterventionOutcome={handleAddInterventionOutcome}
                onAddTicketReply={handleAddTicketReplyWrapper}
                onHandleReportChangeRequest={handleHandleReportChangeRequest}
                onUpdateSchoolSubscription={handleUpdateSchoolSubscription}
                onAdmitStudent={handleAdmitStudent}
                onAddTeacher={handleAddTeacher}
                onAddDepartment={handleAddDepartment}
                onAddEvent={handleAddEvent}
                onAddAnnouncement={handleAddAnnouncement}
                onAddTicket={handleAddTicket}
                onUpdatePermissions={handleUpdatePermissions}
                onProcessSchoolBillingPayment={handleProcessSchoolBillingPayment}
                onAddBook={handleAddBook}
                onUpdateBook={handleUpdateBook}
                onAddAsset={handleAddAsset}
                onUpdateAsset={handleUpdateAsset}
                onPayWardFees={handlePayWardFees}
                onTabChange={setActiveTab}
              />
            )}

            {currentRole === "teacher" && (
              <TeacherView
                students={students}
                teachers={teachers}
                assignments={assignments}
                announcements={announcements}
                activeSchoolId={currentSchoolId}
                reportChangeRequests={reportChangeRequests}
                reportVersionHistory={reportVersionHistory}
                finalizedReports={finalizedReports}
                onUpdateScores={handleUpdateScores}
                onGenerateAIComment={handleGenerateAIComment}
                onAddAssignment={handleAddAssignment}

                onFinalizeReport={handleFinalizeReport}
                onAddReportChangeRequest={handleAddReportChangeRequest}
                onResubmitReport={handleResubmitReport}
              />
            )}

            {currentRole === "student" && (
              <StudentView
                students={students}
                assignments={assignments}
                books={books}
                activeSchoolId={currentSchoolId}
                onTriggerBECEPrediction={handleTriggerBECEPrediction}
                onUploadHomework={handleUploadHomework}
              />
            )}

            {currentRole === "parent" && (
              <ParentView
                students={students}
                fees={receipts}
                incidents={incidents}
                activeSchoolId={currentSchoolId}
                onPayWardFees={handlePayWardFees}
              />
            )}
          </>
        )}
      </main>

      {/* Global Footer */}
      <Footer 
        onContactSupport={() => setIsHelpOpen(true)} 
        onOpenPrivacy={() => { setLegalTab("privacy"); setIsLegalOpen(true); }}
        onOpenTerms={() => { setLegalTab("terms"); setIsLegalOpen(true); }}
      />

      {/* Global Legal Modal */}
      <LegalModal 
        isOpen={isLegalOpen} 
        onClose={() => setIsLegalOpen(false)} 
        initialTab={legalTab} 
      />

      {/* Context-Aware Learning Hub Drawer */}
      <LearningCenter 
        isOpen={isHelpOpen} 
        onClose={() => setIsHelpOpen(false)} 
        currentRole={currentRole} 
        activeTab={activeTab} 
      />

      {/* Intelligent AI Assistant Floating widget */}
      <AIAssistant 
        currentRole={currentRole} 
        activeTab={activeTab} 
        activeSchoolData={activeSchool ? {
          name: activeSchool.name,
          studentCount: students.filter(s => s.schoolId === activeSchool.id).length,
          teacherCount: teachers.filter(t => t.schoolId === activeSchool.id).length,
          billingTier: activeSchool.subscriptionPlan,
          outstandingFees: students.filter(s => s.schoolId === activeSchool.id).reduce((sum, st) => sum + st.feeBalance, 0),
          totalRevenue: 15200
        } : undefined}
      />
    </div>
  );
}
