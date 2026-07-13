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
  StudentIntervention,
  CustomSubject,
  Timetable,
  TeacherPerformanceMetrics,
  SchoolHealthScore
} from "./types";

export const INITIAL_SCHOOLS: School[] = [
  {
    id: "sch-1",
    name: "Accra Academic Heights",
    code: "AAH",
    location: "Greater Accra Region, Ghana",
    adminEmail: "accra.heights@nyansaiq.com",
    subscriptionPlan: "Pro",
    subscriptionStatus: "Active",
    renewalDate: "2026-09-15T00:00:00Z",
    expiryDate: "2026-09-15T00:00:00Z",
    createdAt: "2024-01-15T08:00:00Z",
    logoColor: "emerald",
    gracePeriodDays: 7,
    discountPercentage: 10,
    promotionalApplied: false,
    isPaused: false,
    studentLimit: 1500,
    storageLimitGb: 100,
    storageUsedGb: 22.4,
  },
  {
    id: "sch-2",
    name: "Kumasi Royal Academy",
    code: "KRA",
    location: "Ashanti Region, Ghana",
    adminEmail: "royal.kumasi@nyansaiq.com",
    subscriptionPlan: "Premium",
    subscriptionStatus: "Active",
    renewalDate: "2026-08-10T00:00:00Z",
    expiryDate: "2026-08-10T00:00:00Z",
    createdAt: "2024-05-10T10:00:00Z",
    logoColor: "amber",
    gracePeriodDays: 5,
    discountPercentage: 0,
    promotionalApplied: false,
    isPaused: false,
    studentLimit: 500,
    storageLimitGb: 20,
    storageUsedGb: 8.1,
  },
  {
    id: "sch-3",
    name: "Cape Coast Tech Academy",
    code: "CCTA",
    location: "Central Region, Ghana",
    adminEmail: "capecoast.tech@nyansaiq.com",
    subscriptionPlan: "Basic",
    subscriptionStatus: "Trial",
    renewalDate: "2026-07-05T00:00:00Z",
    expiryDate: "2026-07-05T00:00:00Z",
    createdAt: "2026-06-01T09:30:00Z",
    logoColor: "blue",
    gracePeriodDays: 3,
    discountPercentage: 0,
    promotionalApplied: true,
    isPaused: false,
    studentLimit: 150,
    storageLimitGb: 5,
    storageUsedGb: 1.2,
  }
];

export const INITIAL_BRANCHES: Branch[] = [
  {
    id: "br-1",
    schoolId: "sch-1",
    name: "Accra Airport Residential Campus",
    location: "Airport West, Accra",
    headName: "Dr. Archibald Hanson",
    studentCount: 350,
    teacherCount: 22,
  },
  {
    id: "br-2",
    schoolId: "sch-1",
    name: "East Legon Branch",
    location: "East Legon, Accra",
    headName: "Mrs. Evelyn Boateng",
    studentCount: 180,
    teacherCount: 12,
  },
  {
    id: "br-3",
    schoolId: "sch-2",
    name: "Adum Main Campus",
    location: "Adum, Kumasi",
    headName: "Osei Tutu Mensah",
    studentCount: 410,
    teacherCount: 28,
  },
  {
    id: "br-4",
    schoolId: "sch-3",
    name: "Cape Coast Coastal Campus",
    location: "Bakaano, Cape Coast",
    headName: "Mad. Comfort Taylor",
    studentCount: 210,
    teacherCount: 15,
  }
];

export const INITIAL_EVENTS: AcademicCalendarEvent[] = [
  { id: "ev-1", schoolId: "sch-1", title: "Mid-Term Assessment Review", date: "2026-06-28", type: "academic" },
  { id: "ev-2", schoolId: "sch-1", title: "PTA Meeting (Accra Branch)", date: "2026-07-02", type: "meeting" },
  { id: "ev-3", schoolId: "sch-1", title: "Form 3 Mock examinations", date: "2026-07-10", type: "exam" },
  { id: "ev-4", schoolId: "sch-1", title: "Republic Day Holiday", date: "2026-07-01", type: "holiday" },
  { id: "ev-5", schoolId: "sch-2", title: "Term 2 Speech & Prize Giving Day", date: "2026-07-15", type: "meeting" },
  { id: "ev-6", schoolId: "sch-3", title: "Final Exams", date: "2026-07-12", type: "exam" }
];

export const INITIAL_TEACHERS: Teacher[] = [
  {
    id: "t-1",
    schoolId: "sch-1",
    branchId: "br-1",
    name: "Mr. Emmanuel Mensah",
    code: "TCH-M-01",
    email: "e.mensah@nyansaiq.com",
    phone: "+233 24 456 7890",
    specialization: "Mathematics",
    attendanceRate: 98,
    leaveStatus: "Active",
    department: "Science & Mathematics"
  },
  {
    id: "t-2",
    schoolId: "sch-1",
    branchId: "br-1",
    name: "Mrs. Comfort Boakye",
    code: "TCH-S-02",
    email: "c.boakye@nyansaiq.com",
    phone: "+233 27 123 4567",
    specialization: "Integrated Science",
    attendanceRate: 96,
    leaveStatus: "Active",
    department: "Science & Mathematics"
  },
  {
    id: "t-3",
    schoolId: "sch-1",
    branchId: "br-1",
    name: "Mr. Kwame Owusu-Adom",
    code: "TCH-E-03",
    email: "k.owusu@nyansaiq.com",
    phone: "+233 55 987 6543",
    specialization: "English Language",
    attendanceRate: 94,
    leaveStatus: "Active",
    department: "Languages"
  },
  {
    id: "t-4",
    schoolId: "sch-1",
    branchId: "br-1",
    name: "Mrs. Abena Osei-Tutu",
    code: "TCH-SS-04",
    email: "abena.ot@nyansaiq.com",
    phone: "+233 20 543 2109",
    specialization: "Social Studies",
    attendanceRate: 97,
    leaveStatus: "On Leave",
    department: "Social Sciences"
  }
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: "st-1",
    schoolId: "sch-1",
    branchId: "br-1",
    name: "Kofi Boateng",
    indexNumber: "0101080012",
    grade: "JHS 3",
    guardianName: "Thomas Boateng",
    guardianPhone: "+233 24 111 2222",
    guardianEmail: "thomas.b@gmail.com",
    attendancePercentage: 96,
    feeBalance: 0,
    behavioralRating: "Excellent",
    isAtRisk: false,
    predictedAggregate: 8,
    riskLevel: "Low Risk",
    scores: {
      Mathematics: { f1: 82, f2: 85, f3Mock: 88 },
      IntegratedScience: { f1: 78, f2: 82, f3Mock: 85 },
      EnglishLanguage: { f1: 85, f2: 89, f3Mock: 91 },
      SocialStudies: { f1: 80, f2: 83, f3Mock: 86 }
    },
    department: "Science & Mathematics",
    classGroup: "JHS 3 Blue"
  },
  {
    id: "st-2",
    schoolId: "sch-1",
    branchId: "br-1",
    name: "Ama Serwaa Ampofo",
    indexNumber: "0101080035",
    grade: "JHS 3",
    guardianName: "Mary Ampofo",
    guardianPhone: "+233 27 333 4444",
    guardianEmail: "mary.ampofo@yahoo.com",
    attendancePercentage: 89,
    feeBalance: 450,
    behavioralRating: "Satisfactory",
    isAtRisk: false,
    predictedAggregate: 16,
    riskLevel: "Medium Risk",
    scores: {
      Mathematics: { f1: 68, f2: 72, f3Mock: 74 },
      IntegratedScience: { f1: 64, f2: 67, f3Mock: 70 },
      EnglishLanguage: { f1: 75, f2: 78, f3Mock: 80 },
      SocialStudies: { f1: 70, f2: 72, f3Mock: 75 }
    },
    department: "Languages",
    classGroup: "JHS 3 Gold"
  },
  {
    id: "st-3",
    schoolId: "sch-1",
    branchId: "br-1",
    name: "Kwesi Appiah Junior",
    indexNumber: "0101080054",
    grade: "JHS 3",
    guardianName: "Kwesi Appiah Senior",
    guardianPhone: "+233 55 555 6666",
    guardianEmail: "kappiah@outlook.com",
    attendancePercentage: 74,
    feeBalance: 1200,
    behavioralRating: "Needs Improvement",
    isAtRisk: true,
    predictedAggregate: 36,
    riskLevel: "High Risk",
    scores: {
      Mathematics: { f1: 45, f2: 41, f3Mock: 38 },
      IntegratedScience: { f1: 52, f2: 48, f3Mock: 42 },
      EnglishLanguage: { f1: 58, f2: 55, f3Mock: 50 },
      SocialStudies: { f1: 49, f2: 44, f3Mock: 41 }
    },
    department: "Social Sciences",
    classGroup: "JHS 3 Red"
  },
  {
    id: "st-4",
    schoolId: "sch-1",
    branchId: "br-1",
    name: "Yaa Mensah",
    indexNumber: "0101080077",
    grade: "JHS 2",
    guardianName: "Grace Mensah",
    guardianPhone: "+233 20 888 9999",
    guardianEmail: "grace.m@gmail.com",
    attendancePercentage: 92,
    feeBalance: 200,
    behavioralRating: "Satisfactory",
    isAtRisk: false,
    predictedAggregate: 14,
    riskLevel: "Low Risk",
    scores: {
      Mathematics: { f1: 75, f2: 78, f3Mock: 0 },
      IntegratedScience: { f1: 70, f2: 74, f3Mock: 0 },
      EnglishLanguage: { f1: 82, f2: 84, f3Mock: 0 },
      SocialStudies: { f1: 73, f2: 76, f3Mock: 0 }
    },
    department: "Science & Mathematics",
    classGroup: "JHS 2 Green"
  },
  {
    id: "st-5",
    schoolId: "sch-2",
    branchId: "br-3",
    name: "Ebenezer Ofori",
    indexNumber: "0205090014",
    grade: "JHS 3",
    guardianName: "Frank Ofori",
    guardianPhone: "+233 24 777 8888",
    guardianEmail: "frank.o@gmail.com",
    attendancePercentage: 97,
    feeBalance: 0,
    behavioralRating: "Excellent",
    isAtRisk: false,
    predictedAggregate: 7,
    riskLevel: "Low Risk",
    scores: {
      Mathematics: { f1: 85, f2: 88, f3Mock: 92 },
      IntegratedScience: { f1: 82, f2: 84, f3Mock: 88 },
      EnglishLanguage: { f1: 88, f2: 91, f3Mock: 94 },
      SocialStudies: { f1: 84, f2: 87, f3Mock: 90 }
    },
    department: "Science & Mathematics",
    classGroup: "JHS 3 A"
  },
  {
    id: "st-6",
    schoolId: "sch-1",
    branchId: "br-1",
    name: "Kwame Mensah",
    indexNumber: "0101080088",
    grade: "JHS 3",
    guardianName: "Kofi Mensah Senior",
    guardianPhone: "+233 24 999 0000",
    guardianEmail: "kofi.mensah.sr@gmail.com",
    attendancePercentage: 82,
    feeBalance: 150,
    behavioralRating: "Satisfactory",
    isAtRisk: true,
    predictedAggregate: 14,
    riskLevel: "Medium Risk",
    scores: {
      Mathematics: { f1: 52, f2: 55, f3Mock: 58 },
      IntegratedScience: { f1: 58, f2: 60, f3Mock: 62 },
      EnglishLanguage: { f1: 64, f2: 62, f3Mock: 60 },
      SocialStudies: { f1: 61, f2: 63, f3Mock: 65 }
    },
    department: "Science & Mathematics",
    classGroup: "JHS 3 Blue"
  }
];

export const INITIAL_DISCIPLINE: DisciplineIncident[] = [
  {
    id: "inc-1",
    schoolId: "sch-1",
    studentId: "st-3",
    studentName: "Kwesi Appiah Junior",
    incident: "Repeated tardiness and missing weekly continuous assessment tests.",
    date: "2026-06-20",
    severity: "Medium",
    actionTaken: "Verbal warning issued; study counselor assigned.",
    parentNotified: true,
  },
  {
    id: "inc-2",
    schoolId: "sch-1",
    studentId: "st-3",
    studentName: "Kwesi Appiah Junior",
    incident: "Leaving class early during instruction period without permission.",
    date: "2026-06-24",
    severity: "High",
    actionTaken: "Detention issued; parent called in for emergency consultation.",
    parentNotified: true,
  }
];

export const INITIAL_FEES: FeeReceipt[] = [
  {
    id: "rec-1",
    schoolId: "sch-1",
    studentId: "st-1",
    studentName: "Kofi Boateng",
    amountPaid: 1500,
    totalDue: 1500,
    date: "2026-05-12",
    status: "Paid",
    method: "Mobile Money",
  },
  {
    id: "rec-2",
    schoolId: "sch-1",
    studentId: "st-2",
    studentName: "Ama Serwaa Ampofo",
    amountPaid: 1050,
    totalDue: 1500,
    date: "2026-05-18",
    status: "Partially Paid",
    method: "Mobile Money",
  },
  {
    id: "rec-3",
    schoolId: "sch-1",
    studentId: "st-3",
    studentName: "Kwesi Appiah Junior",
    amountPaid: 300,
    totalDue: 1500,
    date: "2026-05-22",
    status: "Unpaid",
    method: "Bank Transfer",
  }
];

export const INITIAL_BOOKS: LibraryBook[] = [
  { id: "bk-1", schoolId: "sch-1", title: "Gateway to Integrated Science (JHS 3)", author: "Prof. S. K. Amponsah", quantity: 45, borrowedCount: 38, isbn: "978-9988-12-0012" },
  { id: "bk-2", schoolId: "sch-1", title: "Aki-Ola Core Mathematics for JHS", author: "Aki-Ola Series", quantity: 60, borrowedCount: 52, isbn: "978-9988-14-1102" },
  { id: "bk-3", schoolId: "sch-1", title: "Practical Social Studies for JHS 1-3", author: "C. Ofori", quantity: 30, borrowedCount: 12, isbn: "978-9988-15-2211" },
  { id: "bk-4", schoolId: "sch-1", title: "English Grammar & Comprehension Guides", author: "E. T. Lartey", quantity: 40, borrowedCount: 22, isbn: "978-9988-16-3320" }
];

export const INITIAL_ASSETS: SchoolAsset[] = [
  { id: "ast-1", schoolId: "sch-1", name: "Dell Core i5 JHS IT Lab Computers", category: "IT", status: "Excellent", lastMaintenance: "2026-04-10" },
  { id: "ast-2", schoolId: "sch-1", name: "Physics & Chemistry Science Kits", category: "Lab", status: "Fair", lastMaintenance: "2026-03-15" },
  { id: "ast-3", schoolId: "sch-1", name: "JHS 3 Dual Desks & Seating Units", category: "Furniture", status: "Excellent", lastMaintenance: "2026-01-20" },
  { id: "ast-4", schoolId: "sch-1", name: "Hyundai School Transport Bus", category: "Vehicle", status: "Needs Maintenance", lastMaintenance: "2025-11-05" }
];

export const INITIAL_AUDITS: AuditLog[] = [
  { id: "aud-1", schoolId: "sch-1", userEmail: "accra.heights@nyansaiq.com", action: "School Admin Login", timestamp: "2026-06-25T08:12:10Z", details: "Successful admin login via secure portal." },
  { id: "aud-2", schoolId: "sch-1", userEmail: "accra.heights@nyansaiq.com", action: "Trigger BECE Predictions", timestamp: "2026-06-25T09:30:15Z", details: "Calculated aggregate predictions for entire JHS 3 cohort." },
  { id: "aud-3", schoolId: "sch-1", userEmail: "e.mensah@nyansaiq.com", action: "Continuous Mark Upload", timestamp: "2026-06-25T11:45:00Z", details: "Math Mock scores uploaded for Kwesi Appiah Junior." }
];

export const INITIAL_INVOICES: BillingInvoice[] = [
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

export const INITIAL_SUPPORT_TICKETS: SupportTicket[] = [
  {
    id: "tick-1",
    schoolId: "sch-1",
    schoolName: "Accra Academic Heights",
    subject: "Issue connecting with parent email addresses on Telecel domains",
    message: "We noticed some email notifications are not delivering to parents who use Telecel email domains. Please check the email ingress SMTP gateways.",
    category: "Technical",
    status: "Open",
    createdAt: "2026-06-24T14:10:00Z",
    replies: [
      {
        id: "rep-1",
        sender: "School Admin",
        message: "Any updates on this? Our mock results broadcast is scheduled for tomorrow.",
        timestamp: "2026-06-25T10:00:00Z"
      }
    ]
  },
  {
    id: "tick-2",
    schoolId: "sch-2",
    schoolName: "Kumasi Royal Academy",
    subject: "Inquiry about upgrade discounts",
    message: "We want to upgrade to Pro plan for terminal Term 3 to access early AI student predictions. Is there any multi-campus discount available?",
    category: "Billing",
    status: "Resolved",
    createdAt: "2026-06-20T11:30:00Z",
    replies: [
      {
        id: "rep-2",
        sender: "Super Admin",
        message: "Hello! Yes, we have applied a 10% promotional discount to your tenant workspace. When you upgrade, this will be automatically applied at checkout.",
        timestamp: "2026-06-21T09:00:00Z"
      }
    ]
  }
];

export const INITIAL_ANNOUNCEMENTS: BroadcastAnnouncement[] = [
  {
    id: "ann-1",
    schoolId: "platform",
    senderName: "NyansaIQ Core Platform",
    title: "Scheduled Maintenance Notification",
    message: "We will be running quick system updates on the prediction models and WAEC curriculum frameworks on Saturday between 02:00 - 04:00 UTC. There may be minor downtime in backend processing.",
    targetGroup: "All",
    channel: "In-App",
    type: "maintenance",
    createdAt: "2026-06-25T12:00:00Z"
  },
  {
    id: "ann-2",
    schoolId: "sch-1",
    senderName: "Headmaster Dr. Hanson",
    title: "Mandatory JHS 3 Diagnostic Review Meeting",
    message: "All teachers teaching Form 3 core courses are required to attend the diagnostic performance check on Friday after class assembly. Let us discuss students at risk early.",
    targetGroup: "Teachers",
    channel: "In-App",
    type: "academic",
    createdAt: "2026-06-24T15:30:00Z"
  }
];

export const INITIAL_ASSIGNMENTS: Assignment[] = [
  {
    id: "asg-1",
    schoolId: "sch-1",
    teacherId: "t-1",
    teacherName: "Mr. Emmanuel Mensah",
    title: "Quadratic Equations and WAEC Prep",
    description: "Review past examination papers from 2021-2025. Solve and upload problems 1-5 regarding algebraic equations. Must show step-by-step solutions for full grade points.",
    dueDate: "2026-07-02T15:00:00Z",
    gradeLevel: "JHS 3",
    subject: "Mathematics",
    submissions: [
      {
        studentId: "st-1",
        studentName: "Kofi Boateng",
        submittedAt: "2026-06-25T11:00:00Z",
        fileName: "kofi_maths_assignment_solutions.pdf",
        status: "Submitted"
      }
    ]
  },
  {
    id: "asg-2",
    schoolId: "sch-1",
    teacherId: "t-2",
    teacherName: "Mrs. Comfort Boakye",
    title: "Integrated Science: Light Energy & Lenses",
    description: "Draw and label a ray diagram showing refraction through a biconvex lens when the object is at 2F. Explain how this applies to correcting hypermetropia (long-sightedness).",
    dueDate: "2026-07-05T15:00:00Z",
    gradeLevel: "JHS 3",
    subject: "Integrated Science",
    submissions: []
  }
];

export const INITIAL_ROLE_PERMISSIONS: RolePermission[] = [
  {
    role: "super-admin",
    label: "Super Admin (Platform Owner)",
    permissions: {
      students: true,
      teachers: true,
      parentPortal: true,
      finance: true,
      timetable: true,
      library: true,
      inventory: true,
      admissions: true,
      academicRecords: true,
      communication: true,
      billingAccess: true
    }
  },
  {
    role: "school-admin",
    label: "School Administrator",
    permissions: {
      students: true,
      teachers: true,
      parentPortal: true,
      finance: true,
      timetable: true,
      library: true,
      inventory: true,
      admissions: true,
      academicRecords: true,
      communication: true,
      billingAccess: true
    }
  },
  {
    role: "vice-admin",
    label: "Vice Administrator",
    permissions: {
      students: true,
      teachers: true,
      parentPortal: true,
      finance: false,
      timetable: true,
      library: true,
      inventory: true,
      admissions: true,
      academicRecords: true,
      communication: true,
      billingAccess: false
    }
  },
  {
    role: "accountant",
    label: "Accountant",
    permissions: {
      students: false,
      teachers: false,
      parentPortal: false,
      finance: true,
      timetable: false,
      library: false,
      inventory: true,
      admissions: false,
      academicRecords: false,
      communication: true,
      billingAccess: true
    }
  },
  {
    role: "registrar",
    label: "Registrar",
    permissions: {
      students: true,
      teachers: false,
      parentPortal: false,
      finance: false,
      timetable: true,
      library: false,
      inventory: false,
      admissions: true,
      academicRecords: true,
      communication: false,
      billingAccess: false
    }
  },
  {
    role: "teacher",
    label: "Teacher",
    permissions: {
      students: true,
      teachers: false,
      parentPortal: false,
      finance: false,
      timetable: true,
      library: true,
      inventory: false,
      admissions: false,
      academicRecords: true,
      communication: true,
      billingAccess: false
    }
  },
  {
    role: "student",
    label: "Student",
    permissions: {
      students: false,
      teachers: false,
      parentPortal: false,
      finance: false,
      timetable: true,
      library: true,
      inventory: false,
      admissions: false,
      academicRecords: true,
      communication: true,
      billingAccess: false
    }
  },
  {
    role: "parent",
    label: "Parent",
    permissions: {
      students: false,
      teachers: false,
      parentPortal: true,
      finance: false,
      timetable: true,
      library: false,
      inventory: false,
      admissions: false,
      academicRecords: true,
      communication: true,
      billingAccess: false
    }
  },
  {
    role: "librarian",
    label: "Librarian",
    permissions: {
      students: false,
      teachers: false,
      parentPortal: false,
      finance: false,
      timetable: false,
      library: true,
      inventory: false,
      admissions: false,
      academicRecords: false,
      communication: false,
      billingAccess: false
    }
  },
  {
    role: "storekeeper",
    label: "Storekeeper",
    permissions: {
      students: false,
      teachers: false,
      parentPortal: false,
      finance: false,
      timetable: false,
      library: false,
      inventory: true,
      admissions: false,
      academicRecords: false,
      communication: false,
      billingAccess: false
    }
  },
  {
    role: "receptionist",
    label: "Receptionist",
    permissions: {
      students: true,
      teachers: false,
      parentPortal: false,
      finance: false,
      timetable: false,
      library: false,
      inventory: false,
      admissions: false,
      academicRecords: false,
      communication: true,
      billingAccess: false
    }
  }
];

export const INITIAL_DEPARTMENTS: Department[] = [
  { id: "dept-1", schoolId: "sch-1", name: "Science & Mathematics", headName: "Mr. Emmanuel Mensah", teacherCount: 2 },
  { id: "dept-2", schoolId: "sch-1", name: "Languages", headName: "Mr. Kwame Owusu-Adom", teacherCount: 1 },
  { id: "dept-3", schoolId: "sch-1", name: "Social Sciences", headName: "Mrs. Abena Osei-Tutu", teacherCount: 1 }
];

export const INITIAL_INTERVENTIONS: StudentIntervention[] = [
  {
    id: "int-1",
    schoolId: "sch-1",
    studentId: "st-6",
    studentName: "Kwame Mensah",
    grade: "JHS 3",
    riskLevel: "Medium Risk",
    predictedBECEAggregate: 14,
    confidenceScore: 88,
    weakestSubjects: ["Mathematics", "EnglishLanguage"],
    strongestSubjects: ["IntegratedScience", "SocialStudies"],
    learningPattern: "Hands-on learner, excels in practical experiments but struggles with written mathematical formulations and parsing complex comprehension passages.",
    recommendedActions: [
      "Two additional Mathematics remedial lessons every week",
      "Enroll in the Weekend Reading Challenge Programme for comprehension drills",
      "Attend the Saturday Science & Math Practical Clinic",
      "Convene a Parent-Teacher-Student Academic Alignment meeting",
      "Assign JHS 3 Blue peer mentor (Kofi Boateng)",
      "Weekly diagnostic progress reviews"
    ],
    timeline: {
      week1: "Math: Fractions & Decimals diagnostic worksheets. English: Vocabulary expansion and active reading logs.",
      week2: "Math: Practical model visualization (fraction circles). English: Core comprehension passage parsing.",
      week3: "Math: Timed mock past questions on algebra. English: Structured paragraph summaries.",
      week4: "Combined progress evaluation. Check alignment with BECE aggregate target of 9.",
      expectedImprovement: "Estimated progression: +15% mock score gain in Mathematics; +12% in English Language within 30 days."
    },
    outcomesHistory: [
      { id: "oth-1", date: "2026-06-10", notes: "Remedial math lessons commenced. Kwame is cooperative and showing high retention on visual models.", status: "Improving", recordedBy: "Mr. Emmanuel Mensah" },
      { id: "oth-2", date: "2026-06-20", notes: "Reading challenge log checked. He read 3 comprehension passages and scored 6/10 on summaries.", status: "Improving", recordedBy: "Mr. Kwame Owusu-Adom" }
    ],
    status: "Active",
    administratorAssistanceRequested: false
  },
  {
    id: "int-2",
    schoolId: "sch-1",
    studentId: "st-3",
    studentName: "Kwesi Appiah Junior",
    grade: "JHS 3",
    riskLevel: "High Risk",
    predictedBECEAggregate: 36,
    confidenceScore: 92,
    weakestSubjects: ["Mathematics", "IntegratedScience", "SocialStudies"],
    strongestSubjects: ["EnglishLanguage"],
    learningPattern: "Struggles with concept retention due to low school attendance (74%). Visual and auditive channels are fine, but lack of continuous classroom exposure is pulling grades down.",
    recommendedActions: [
      "Mandatory attendance tracking with automated parent portal alerts",
      "1-on-1 counselor guidance sessions twice a week",
      "Afternoon remedial lectures for Integrated Science practical kits",
      "Urgent parent physical alignment session with School Head",
      "Assign remedial mentor support",
      "Classroom check-in summaries before departure"
    ],
    timeline: {
      week1: "Attendance recovery plan agreed with guardian. Math: Basic arithmetic operations recovery.",
      week2: "Counseling sessions regarding focus. Science: Review chemical formula symbols.",
      week3: "Math: Algebraic formulas study. Science: Matter classification reviews.",
      week4: "Mock exam past paper drill. Compare score to the previous 38% baseline.",
      expectedImprovement: "Objective: Lift attendance to 90%+. Elevate continuous assessment scores from 38% to 55%+."
    },
    outcomesHistory: [
      { id: "oth-3", date: "2026-06-15", notes: "Counselor held session. Kwesi cited transport challenges. Admin arranged carpool support.", status: "Improving", recordedBy: "Mrs. Abena Osei-Tutu" },
      { id: "oth-4", date: "2026-06-22", notes: "Attendance recovered to 92% this week. Math review scores rose to 48%. Still needs major push.", status: "Improving", recordedBy: "Mr. Emmanuel Mensah" }
    ],
    status: "Active",
    administratorAssistanceRequested: true,
    assistanceRequestNotes: "Requires physical home visit scheduling by Registrar because parent missed the scheduled Friday physical check-in."
  }
];

export const INITIAL_CUSTOM_SUBJECTS: CustomSubject[] = [
  // Core GES preloaded subjects
  { id: "sub-1", schoolId: "sch-1", name: "Mathematics", code: "MATH", category: "Core", status: "Active", assignedClasses: ["JHS 1", "JHS 2", "JHS 3"], assignedDepartments: ["Science & Mathematics"], academicYear: "2025/2026", weighting: 100, isGESPreloaded: true },
  { id: "sub-2", schoolId: "sch-1", name: "Integrated Science", code: "INT-SCI", category: "Core", status: "Active", assignedClasses: ["JHS 1", "JHS 2", "JHS 3"], assignedDepartments: ["Science & Mathematics"], academicYear: "2025/2026", weighting: 100, isGESPreloaded: true },
  { id: "sub-3", schoolId: "sch-1", name: "English Language", code: "ENG-LANG", category: "Core", status: "Active", assignedClasses: ["JHS 1", "JHS 2", "JHS 3"], assignedDepartments: ["Languages"], academicYear: "2025/2026", weighting: 100, isGESPreloaded: true },
  { id: "sub-4", schoolId: "sch-1", name: "Social Studies", code: "SOC-STUD", category: "Core", status: "Active", assignedClasses: ["JHS 1", "JHS 2", "JHS 3"], assignedDepartments: ["Social Sciences"], academicYear: "2025/2026", weighting: 100, isGESPreloaded: true },
  // Custom preloaded subjects
  { id: "sub-5", schoolId: "sch-1", name: "Information & Communication Tech", code: "ICT", category: "Core", status: "Active", assignedClasses: ["JHS 1", "JHS 2", "JHS 3"], assignedDepartments: ["Science & Mathematics"], academicYear: "2025/2026", weighting: 50, isGESPreloaded: false },
  { id: "sub-6", schoolId: "sch-1", name: "Religious & Moral Education", code: "RME", category: "Core", status: "Active", assignedClasses: ["JHS 1", "JHS 2", "JHS 3"], assignedDepartments: ["Social Sciences"], academicYear: "2025/2026", weighting: 50, isGESPreloaded: false },
  { id: "sub-7", schoolId: "sch-1", name: "Asante Twi Ghanaian Language", code: "TWI", category: "Elective", status: "Active", assignedClasses: ["JHS 3"], assignedDepartments: ["Languages"], academicYear: "2025/2026", weighting: 100, isGESPreloaded: false },
  { id: "sub-8", schoolId: "sch-1", name: "French Language", code: "FRN", category: "Elective", status: "Archived", assignedClasses: ["JHS 2"], assignedDepartments: ["Languages"], academicYear: "2024/2025", weighting: 100, isGESPreloaded: false }
];

export const INITIAL_TIMETABLES: Timetable[] = [
  {
    id: "tt-1",
    schoolId: "sch-1",
    classGroup: "JHS 3",
    academicYear: "2025/2026",
    term: "Term 2",
    version: 1,
    published: true,
    isPDFImport: false,
    updatedAt: "2026-05-15T14:30:00Z",
    periods: [
      { id: "ttp-1", dayOfWeek: "Monday", startTime: "08:00", endTime: "08:45", subjectId: "sub-1", subjectName: "Mathematics", teacherId: "t-1", teacherName: "Mr. Emmanuel Mensah", classGroup: "JHS 3 Blue", room: "Room 101" },
      { id: "ttp-2", dayOfWeek: "Monday", startTime: "08:45", endTime: "09:30", subjectId: "sub-1", subjectName: "Mathematics", teacherId: "t-1", teacherName: "Mr. Emmanuel Mensah", classGroup: "JHS 3 Blue", room: "Room 101" },
      { id: "ttp-3", dayOfWeek: "Monday", startTime: "10:00", endTime: "10:45", subjectId: "sub-3", subjectName: "English Language", teacherId: "t-2", teacherName: "Mr. Kwame Owusu-Adom", classGroup: "JHS 3 Blue", room: "Room 101" },
      { id: "ttp-4", dayOfWeek: "Tuesday", startTime: "08:00", endTime: "08:45", subjectId: "sub-2", subjectName: "Integrated Science", teacherId: "t-1", teacherName: "Mr. Emmanuel Mensah", classGroup: "JHS 3 Blue", room: "Science Lab 1" },
      { id: "ttp-5", dayOfWeek: "Wednesday", startTime: "11:00", endTime: "11:45", subjectId: "sub-4", subjectName: "Social Studies", teacherId: "t-3", teacherName: "Mrs. Abena Osei-Tutu", classGroup: "JHS 3 Blue", room: "Room 101" },
      { id: "ttp-6", dayOfWeek: "Thursday", startTime: "09:00", endTime: "09:45", subjectId: "sub-5", subjectName: "Information & Communication Tech", teacherId: "t-1", teacherName: "Mr. Emmanuel Mensah", classGroup: "JHS 3 Blue", room: "IT Lab" }
    ]
  },
  {
    id: "tt-2",
    schoolId: "sch-1",
    classGroup: "JHS 2",
    academicYear: "2025/2026",
    term: "Term 2",
    version: 2,
    published: true,
    isPDFImport: true,
    pdfUrl: "/assets/sample-timetable.pdf",
    updatedAt: "2026-06-01T09:00:00Z",
    periods: []
  }
];

export const INITIAL_TEACHER_PERFORMANCE: TeacherPerformanceMetrics[] = [
  {
    id: "tpm-1",
    teacherId: "t-1",
    teacherName: "Mr. Emmanuel Mensah",
    schoolId: "sch-1",
    term: "Term 2",
    academicYear: "2025/2026",
    averageStudentImprovement: 12.4,
    averageExamPerformance: 79.5,
    attendanceRate: 98.4,
    lessonCompletionRate: 96.0,
    assignmentCompletionRate: 92.5,
    studentEngagementRate: 94.0,
    parentCommunicationCount: 28,
    homeworkSubmissionRate: 95.2,
    predictedStudentPassRate: 96.8,
    interventionSuccessRate: 85.0,
    professionalDevelopmentCount: 4,
    aiRecommendations: [
      "Increase remedial support session frequency for low performing math groups.",
      "Integrate additional self-paced homework exercises using GES physical science practical kits.",
      "Schedule extra algebraic revision before the mock BECE examination.",
      "Highlight: Excellent parent communication feedback loop (+14% parent engagement rating this term)."
    ]
  },
  {
    id: "tpm-2",
    teacherId: "t-2",
    teacherName: "Mr. Kwame Owusu-Adom",
    schoolId: "sch-1",
    term: "Term 2",
    academicYear: "2025/2026",
    averageStudentImprovement: 8.2,
    averageExamPerformance: 74.8,
    attendanceRate: 95.0,
    lessonCompletionRate: 90.0,
    assignmentCompletionRate: 85.4,
    studentEngagementRate: 88.0,
    parentCommunicationCount: 15,
    homeworkSubmissionRate: 89.0,
    predictedStudentPassRate: 92.0,
    interventionSuccessRate: 75.0,
    professionalDevelopmentCount: 2,
    aiRecommendations: [
      "Improve homework assignment frequency and feedback turnaround.",
      "Schedule additional language comprehension clinics for JHS 3 struggling readers.",
      "Incorporate digital vocabulary builders on the interactive projector."
    ]
  }
];

export const INITIAL_SCHOOL_HEALTH_SCORES: SchoolHealthScore[] = [
  {
    id: "shs-1",
    schoolId: "sch-1",
    term: "Term 2",
    academicYear: "2025/2026",
    overallScore: 88,
    academicHealth: 86,
    attendanceHealth: 92,
    teacherAttendanceRate: 97,
    assignmentCompletionRate: 89,
    lessonCompletionRate: 94,
    feeCollectionRate: 78, // strictly internal use only!
    behaviourHealth: 91,
    parentEngagementRate: 84,
    teacherRetentionRate: 100,
    studentRetentionRate: 98,
    curriculumCompletionRate: 92,
    mockExamReadinessRate: 88,
    interventionSuccessRate: 80,
    rating: "Excellent",
    recommendations: [
      "Improve mock exam readiness further by aligning continuous assessments with the 2026 WAEC blueprint.",
      "Conduct physical home visits to re-engage parents of students having critical attendance levels (<75%).",
      "Deploy localized digital timetable synchronization to avoid classroom allocations friction during afternoon remedial clinics."
    ]
  },
  {
    id: "shs-2",
    schoolId: "sch-2",
    term: "Term 2",
    academicYear: "2025/2026",
    overallScore: 74,
    academicHealth: 71,
    attendanceHealth: 80,
    teacherAttendanceRate: 91,
    assignmentCompletionRate: 78,
    lessonCompletionRate: 82,
    feeCollectionRate: 64, // strictly internal use only!
    behaviourHealth: 85,
    parentEngagementRate: 68,
    teacherRetentionRate: 90,
    studentRetentionRate: 94,
    curriculumCompletionRate: 79,
    mockExamReadinessRate: 72,
    interventionSuccessRate: 60,
    rating: "Good",
    recommendations: [
      "Create formal personalized study plans for students predicted in aggregate 25+.",
      "Convene an urgent staff alignment workshop to address the lesson lag (-18% from targets).",
      "Launch automated email reminders to parents for pending continuous homework sign-offs."
    ]
  }
];

// LocalStorage Synchronization helpers
export function getSavedState<T>(key: string, initial: T): T {
  try {
    const saved = localStorage.getItem(`nyansaiq_${key}`);
    return saved ? JSON.parse(saved) : initial;
  } catch (e) {
    return initial;
  }
}

export function saveState<T>(key: string, value: T): void {
  try {
    localStorage.setItem(`nyansaiq_${key}`, JSON.stringify(value));
  } catch (e) {
    console.error(`Failed to save state for ${key}:`, e);
  }
}
