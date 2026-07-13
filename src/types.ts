export interface School {
  id: string;
  name: string;
  code: string;
  location: string;
  adminEmail: string;
  subscriptionPlan: "Basic" | "Premium" | "Pro";
  subscriptionStatus: "Active" | "Trial" | "Suspended" | "Expired" | "Archived";
  renewalDate: string;
  expiryDate: string;
  createdAt: string;
  logoColor: string;
  gracePeriodDays: number;
  discountPercentage: number;
  promotionalApplied: boolean;
  isPaused: boolean;
  studentLimit: number;
  storageLimitGb: number;
  storageUsedGb: number;
}

export interface Branch {
  id: string;
  schoolId: string;
  name: string;
  location: string;
  headName: string;
  studentCount: number;
  teacherCount: number;
}

export interface AcademicCalendarEvent {
  id: string;
  schoolId: string;
  title: string;
  date: string;
  type: "academic" | "exam" | "holiday" | "meeting";
}

export interface Student {
  id: string;
  schoolId: string;
  branchId: string;
  name: string;
  indexNumber: string;
  grade: "JHS 1" | "JHS 2" | "JHS 3";
  guardianName: string;
  guardianPhone: string;
  guardianEmail: string;
  attendancePercentage: number;
  feeBalance: number;
  predictedAggregate?: number;
  riskLevel?: "Low Risk" | "Medium Risk" | "High Risk";
  behavioralRating: "Excellent" | "Satisfactory" | "Needs Improvement";
  isAtRisk: boolean;
  scores: {
    Mathematics: { f1: number; f2: number; f3Mock: number };
    IntegratedScience: { f1: number; f2: number; f3Mock: number };
    EnglishLanguage: { f1: number; f2: number; f3Mock: number };
    SocialStudies: { f1: number; f2: number; f3Mock: number };
  };
  department?: string;
  classGroup?: string;
}

export interface Teacher {
  id: string;
  schoolId: string;
  branchId: string;
  name: string;
  code: string;
  email: string;
  phone: string;
  specialization: string;
  attendanceRate: number;
  leaveStatus: "Active" | "On Leave" | "Pending Leave";
  department?: string;
}

export interface DisciplineIncident {
  id: string;
  schoolId: string;
  studentId: string;
  studentName: string;
  incident: string;
  date: string;
  severity: "Low" | "Medium" | "High";
  actionTaken: string;
  parentNotified: boolean;
}

export interface FeeReceipt {
  id: string;
  schoolId: string;
  studentId: string;
  studentName: string;
  amountPaid: number;
  totalDue: number;
  date: string;
  status: "Paid" | "Partially Paid" | "Unpaid";
  method: "Mobile Money" | "Bank Transfer" | "Cash";
}

export interface LibraryBook {
  id: string;
  schoolId: string;
  title: string;
  author: string;
  quantity: number;
  borrowedCount: number;
  isbn: string;
  category?: string;
  copies?: number;
  checkedOutCount?: number;
}

export interface SchoolAsset {
  id: string;
  schoolId: string;
  name: string;
  category: "IT" | "Furniture" | "Lab" | "Vehicle" | "Building" | "Laboratory Equipment" | "Computers" | "Projectors" | "Sports Equipment" | "Library Assets" | "Office Equipment" | "School Vehicles";
  status: "Excellent" | "Good" | "Fair" | "Needs Maintenance" | "Critical";
  lastMaintenance: string;
  serialNumber?: string;
  value?: number;
  custodianName?: string;
  location?: string;
  condition?: "Excellent" | "Good" | "Fair" | "Needs Maintenance" | "Critical";
  warrantyInfo?: string;
  maintenanceHistory?: { id: string; date: string; action: string; cost: number; performedBy: string }[];
  depreciationRate?: number; // e.g. 0.15 for 15%
  purchaseDate?: string;
}

export interface AuditLog {
  id: string;
  schoolId: string;
  userEmail: string;
  action: string;
  timestamp: string;
  details: string;
}

// Enterprise SaaS specific interfaces
export interface BillingInvoice {
  id: string;
  schoolId: string;
  schoolName: string;
  invoiceNumber: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: "Paid" | "Unpaid" | "Overdue";
  plan: "Basic" | "Premium" | "Pro";
  paymentMethod?: "MTN Mobile Money" | "Telecel Cash" | "AirtelTigo Money" | "Bank Transfer" | "Debit/Credit Cards";
}

export interface SupportTicket {
  id: string;
  schoolId: string;
  schoolName: string;
  subject: string;
  message: string;
  category: "Billing" | "Technical" | "Feature Request" | "General";
  status: "Open" | "Pending" | "Resolved";
  createdAt: string;
  replies: {
    id: string;
    sender: "Super Admin" | "School Admin";
    message: string;
    timestamp: string;
  }[];
  priority?: "Low" | "Medium" | "High";
  assignedStaff?: string;
  resolutionTime?: string; // e.g. "4 hours"
  customerSatisfaction?: number; // 1 to 5
}

export interface BroadcastAnnouncement {
  id: string;
  schoolId: string; // 'platform' for global announcements
  senderName: string;
  title: string;
  message: string;
  targetGroup: "All" | "Teachers" | "Parents" | "Students" | "Specific Class" | "Specific Dept";
  channel: "In-App" | "Email" | "WhatsApp" | "Push";
  type: "academic" | "fees" | "emergency" | "maintenance" | "general" | "update";
  createdAt: string;
}

export interface Assignment {
  id: string;
  schoolId: string;
  teacherId: string;
  teacherName: string;
  title: string;
  description: string;
  dueDate: string;
  gradeLevel: "JHS 1" | "JHS 2" | "JHS 3";
  subject: string;
  filePath?: string;
  submissions: {
    studentId: string;
    studentName: string;
    submittedAt: string;
    fileName: string;
    status: "Submitted" | "Graded";
    grade?: string;
  }[];
}

export interface RolePermission {
  role: string;
  label: string;
  permissions: {
    students: boolean;
    teachers: boolean;
    parentPortal: boolean;
    finance: boolean;
    timetable: boolean;
    library: boolean;
    inventory: boolean;
    admissions: boolean;
    academicRecords: boolean;
    communication: boolean;
    billingAccess: boolean;
  };
}

export interface Department {
  id: string;
  schoolId: string;
  name: string;
  headName: string;
  teacherCount: number;
}

export interface ReportChangeRequest {
  id: string;
  schoolId: string;
  teacherId: string;
  teacherName: string;
  studentId: string;
  studentName: string;
  subject: "Mathematics" | "IntegratedScience" | "EnglishLanguage" | "SocialStudies";
  originalScores: { f1: number; f2: number; f3Mock: number };
  requestedScores: { f1: number; f2: number; f3Mock: number };
  reason: string;
  description: string;
  comments: string;
  status: "Pending" | "Approved" | "Rejected" | "ClarificationRequested";
  createdAt: string;
  updatedAt?: string;
  adminComments?: string;
}

export interface ReportVersionHistory {
  id: string;
  schoolId: string;
  studentId: string;
  studentName: string;
  subject: string;
  originalValue: string;
  newValue: string;
  teacherName: string;
  adminName: string;
  reason: string;
  timestamp: string;
}

export interface StudentIntervention {
  id: string;
  schoolId: string;
  studentId: string;
  studentName: string;
  grade: string;
  riskLevel: "Low" | "Medium" | "High" | "Critical" | "Low Risk" | "Medium Risk" | "High Risk";
  predictedBECEAggregate: number;
  confidenceScore: number;
  weakestSubjects: string[];
  strongestSubjects: string[];
  learningPattern: string;
  recommendedActions: string[];
  timeline: {
    week1: string;
    week2: string;
    week3: string;
    week4: string;
    expectedImprovement: string;
  };
  outcomesHistory: {
    id: string;
    date: string;
    notes: string;
    status: "Improving" | "Unchanged" | "Declining" | "Escalated";
    recordedBy: string;
  }[];
  status: "Active" | "Completed" | "Failed-Escalated";
  administratorAssistanceRequested: boolean;
  assistanceRequestNotes?: string;
}

export interface CustomSubject {
  id: string;
  schoolId: string;
  name: string;
  code: string;
  category: "Core" | "Elective" | "Custom";
  status: "Active" | "Archived";
  assignedClasses: string[];
  assignedDepartments: string[];
  academicYear: string;
  weighting: number;
  isGESPreloaded?: boolean;
}

export interface TimetablePeriod {
  id: string;
  dayOfWeek: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";
  startTime: string;
  endTime: string;
  subjectId: string;
  subjectName: string;
  teacherId: string;
  teacherName: string;
  classGroup: string;
  room?: string;
}

export interface Timetable {
  id: string;
  schoolId: string;
  classGroup: string; // e.g. "JHS 1", "JHS 2", "JHS 3"
  academicYear: string;
  term: string;
  version: number;
  published: boolean;
  isPDFImport: boolean;
  pdfUrl?: string;
  periods: TimetablePeriod[];
  updatedAt: string;
}

export interface TeacherPerformanceMetrics {
  id: string;
  teacherId: string;
  teacherName: string;
  schoolId: string;
  term: string;
  academicYear: string;
  averageStudentImprovement: number;
  averageExamPerformance: number;
  attendanceRate: number;
  lessonCompletionRate: number;
  assignmentCompletionRate: number;
  studentEngagementRate: number;
  parentCommunicationCount: number;
  homeworkSubmissionRate: number;
  predictedStudentPassRate: number;
  interventionSuccessRate: number;
  professionalDevelopmentCount: number;
  aiRecommendations: string[];
}

export interface SchoolHealthScore {
  id: string;
  schoolId: string;
  term: string;
  academicYear: string;
  overallScore: number;
  academicHealth: number;
  attendanceHealth: number;
  teacherAttendanceRate: number;
  assignmentCompletionRate: number;
  lessonCompletionRate: number;
  feeCollectionRate: number; // internal use only!
  behaviourHealth: number;
  parentEngagementRate: number;
  teacherRetentionRate: number;
  studentRetentionRate: number;
  curriculumCompletionRate: number;
  mockExamReadinessRate: number;
  interventionSuccessRate: number;
  rating: "Excellent" | "Good" | "Needs Improvement" | "Critical";
  recommendations: string[];
}

