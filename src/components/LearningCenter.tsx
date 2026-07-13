import React, { useState, useEffect } from "react";
import { 
  BookOpen, 
  HelpCircle, 
  X, 
  Search, 
  Play, 
  ArrowRight, 
  CheckCircle2, 
  ChevronRight, 
  Info, 
  Lightbulb, 
  AlertOctagon, 
  Sparkles,
  Compass,
  RotateCcw
} from "lucide-react";

// -------------------------------------------------------------
// TUTORIAL KNOWLEDGE BASE ARTICLES
// -------------------------------------------------------------
export interface HelpArticle {
  id: string;
  category: string;
  title: string;
  overview: string;
  purpose: string;
  steps: string[];
  bestPractices: string[];
  commonMistakes: string[];
  faqs: { q: string; a: string }[];
  tips: string[];
  videoUrl: string; // Future YouTube / self-hosted embedding URL
}

export const HELP_ARTICLES: Record<string, HelpArticle> = {
  "super-admin": {
    id: "super-admin",
    category: "Super Admin Platform",
    title: "SaaS Tenant & Global Platform Directory",
    overview: "Configure individual school workspaces, monitor global server metrics, authorize license tiers, and answer helpdesk support tickets.",
    purpose: "Ensure isolated multi-tenant data storage, proper subscription tier boundaries, and support responsiveness.",
    steps: [
      "Navigate to 'SaaS Tenant Registry' and fill out the name, region, and desired licensing plan (Basic, Premium, Pro).",
      "Assign storage quotas (Basic gets 5GB, Premium 20GB, Pro 100GB).",
      "Set renewal dates and authorize subscription statuses (Active, Grace Period, Suspended).",
      "Access customer tickets under the 'Support & Helpdesk Desk' panel and add resolution replies.",
      "Dispatch global system-wide notifications using the 'Broadcast Announcement' board."
    ],
    bestPractices: [
      "Review tenant logs daily to check for abnormal bandwidth and storage leaks.",
      "Address helpdesk requests within the SLA target of 4 hours."
    ],
    commonMistakes: [
      "Overwriting existing branch IDs manually or assigning incorrect storage limits during manual quota adjustments."
    ],
    faqs: [
      { q: "How are storage limits enforced?", a: "Storage limits block further file uploads once reached, prompting administrators to upgrade." },
      { q: "Can we delete a tenant permanently?", a: "Yes, using the 'Purge' option. Note that this action is irreversible and deletes all records." }
    ],
    tips: [
      "Enable promotional grace periods for active regional schools during high-demand term examinations."
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  "school-admin-students": {
    id: "school-admin-students",
    category: "School Administration",
    title: "Student Registers, Admissions, and Academic Progress",
    overview: "Register and admit students, organize them into grade classes (JHS 1, JHS 2, JHS 3), and monitor continuous assessment (SBA) score progress.",
    purpose: "Centralize candidate identification numbers and keep historical scores ready for WAEC predictions.",
    steps: [
      "Click the 'Admit Student Form' button at the top of the Student Register tab.",
      "Provide Student Full Name, unique Index Number, Form Grade Level, and Guardian Contacts.",
      "Assign optional Department/Track and Classroom Groupings.",
      "Review the student index table. Active indicators will highlight students flagged as 'At Risk'."
    ],
    bestPractices: [
      "Enforce unique Ghanaian WAEC indexing standards to prevent duplicate entries.",
      "Always fill out complete guardian contact details, which are used by automatic email and portal notification systems."
    ],
    commonMistakes: [
      "Entering temporary local indices instead of official terminal registration numbers, which disrupts statistical continuity."
    ],
    faqs: [
      { q: "How is a student flagged 'At Risk'?", a: "If their calculated average falls below 50% or their predicted BECE aggregate exceeds 25." }
    ],
    tips: [
      "You can export student files to CSV instantly for official school inspections."
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  "school-admin-teachers": {
    id: "school-admin-teachers",
    category: "School Administration",
    title: "Educator Registers & Academic Staffing",
    overview: "Register faculty staff, configure teaching specializations (such as Integrated Science or Mathematics), and track department heads.",
    purpose: "Manage staff directory, ensure proper subject coverage, and maintain teaching accountability.",
    steps: [
      "Access the 'Faculty & Staff' selector tab.",
      "Click 'Register Faculty Educator' and fill in contact particulars, specialization track, and parent department.",
      "Verify that the auto-generated Teacher ID (e.g. TCH-MAT-39) matches school logs.",
      "Monitor attendance rate indicators and leave statuses directly in the table."
    ],
    bestPractices: [
      "Update leave statuses (Active, Leave, Suspended) to keep scheduling dashboards accurate.",
      "Sync teacher specialization settings with classes to avoid marksheet access locks."
    ],
    commonMistakes: [
      "Assigning teachers to departments they are not licensed for, causing data classification errors."
    ],
    faqs: [
      { q: "What does the Teacher ID represent?", a: "A generated key comprising the subject abbreviation and a sequential index." }
    ],
    tips: [
      "Use staff records to review educator metrics before annual performance awards."
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  "school-admin-rbac": {
    id: "school-admin-rbac",
    category: "Security Controls",
    title: "Role-Based Access Control (RBAC) & Security",
    overview: "Review, audit, and modify security permissions across administrative roles (School Admins, Teachers, Students, Parents).",
    purpose: "Ensure data privacy, prevent unauthorized grading, and comply with educational records regulations.",
    steps: [
      "Navigate to the 'Role Permissions' tab.",
      "Select the target role from the configuration dashboard.",
      "Toggle permissions like 'Edit Grades', 'Disburse Finances', or 'Manage Staff' as needed.",
      "Save configuration to apply changes across active sessions instantly."
    ],
    bestPractices: [
      "Apply the principle of least privilege. Only teachers should edit grades; only finance administrators should log invoices."
    ],
    commonMistakes: [
      "Enabling 'Edit Grades' for student or parent roles, which creates compliance risks."
    ],
    faqs: [
      { q: "Are changes applied instantly?", a: "Yes, RBAC policies update globally and are checked in real-time." }
    ],
    tips: [
      "Audit the system logs under the advanced panel to trace who authorized permission changes."
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  "school-admin-billing": {
    id: "school-admin-billing",
    category: "Finance & Accounting",
    title: "SaaS Licensing, Billing, & Invoice Collections",
    overview: "Check upcoming SaaS invoices, process subscription renewals, monitor payment gateways, and track student fee receipts.",
    purpose: "Maintain active school tenant licensing, review payments, and avoid account suspensions.",
    steps: [
      "Click on 'My Billing & Invoices'.",
      "Check outstanding invoices for the school.",
      "Select a payment method (e.g., MTN Mobile Money) and specify the amount.",
      "Submit the transaction to process renewal and extend the system license by 30 days."
    ],
    bestPractices: [
      "Renew plans at least 3 days before expiry to avoid grace-period service alerts."
    ],
    commonMistakes: [
      "Inputting random invoice keys in manual entries instead of selecting structured items."
    ],
    faqs: [
      { q: "What happens if a license expires?", a: "The school enters a 5-day grace period, after which the tenant enters view-only mode." }
    ],
    tips: [
      "Keep payment receipt reference codes handy for priority billing support requests."
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  "school-admin-communication": {
    id: "school-admin-communication",
    category: "Communication Hub",
    title: "Broadcast Announcements & Email Notification Hub",
    overview: "Compose announcements, transmit email and in-app notifications to parents or teachers, and view outbound message logs.",
    purpose: "Bridge parent-teacher gaps and coordinate school events, terminal exams, or emergency updates.",
    steps: [
      "Open the 'Communication Hub' tab.",
      "Fill in the Title, announcement body, target group (Parents, Teachers, or All), and delivery channel (In-App, Email, or Both).",
      "Specify announcement type (Emergency, Maintenance, or General).",
      "Submit to transmit. Verify delivery logs in the outbound telemetry terminal."
    ],
    bestPractices: [
      "Ensure all guardian email addresses are correctly verified and complete."
    ],
    commonMistakes: [
      "Spamming emergency channels with general meeting reminders, causing notification fatigue."
    ],
    faqs: [
      { q: "How is delivery simulated?", a: "Delivery logs are updated in real-time in the outbound telemetry terminal, providing full status audits." }
    ],
    tips: [
      "Review telemetry logs to confirm delivery timestamps for parent notifications."
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  "school-admin-departments": {
    id: "school-admin-departments",
    category: "Academic Planning",
    title: "Academic Departments & Calendar Operations",
    overview: "Manage school calendar events, organize curriculum tracks, and assign department heads.",
    purpose: "Keep terms synchronized, schedule exams, and structure faculty divisions.",
    steps: [
      "Go to the 'Departments & Calendar' tab.",
      "To schedule a date, use the 'Calendar Event Creator' form by entering a title, date, and type (academic, holiday, sports).",
      "To create a department, use the 'Department Instantiation' panel by entering the name and supervising administrator."
    ],
    bestPractices: [
      "Log WAEC mock dates in the calendar early so teachers can align study schedules."
    ],
    commonMistakes: [
      "Double-booking major mock exam dates with national holidays, causing scheduling conflicts."
    ],
    faqs: [
      { q: "Can we edit event dates?", a: "Events can be deleted and re-added to ensure calendar accuracy." }
    ],
    tips: [
      "Establish distinct calendar markers for afternoon remedial clinics to boost attendance."
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  "teacher-marksheet": {
    id: "teacher-marksheet",
    category: "Educator Portal",
    title: "Student Marks, SBA Entry, and AI Commenting",
    overview: "Log Form 1, Form 2, and Form 3 Mock exam scores. Use Gemini to generate Terminal Report comments based on academic data and conduct.",
    purpose: "Maintain continuous assessments (SBA) and use AI to create high-quality, personalized student feedback.",
    steps: [
      "Select 'Marksheet & AI Comments' in the Educator portal.",
      "Choose the target student and core subject (e.g., Mathematics).",
      "Enter grades for Form 1 (f1), Form 2 (f2), and Form 3 Mock (f3Mock). Click save.",
      "Click 'Generate AI Comment' to analyze scores and conduct. Select 'Apply' to save the generated report comments."
    ],
    bestPractices: [
      "Double-check scores before running the AI. The comment generator relies on exact grade metrics for accurate recommendations."
    ],
    commonMistakes: [
      "Inputting grades greater than 100 or using empty fields, which can lead to prediction errors."
    ],
    faqs: [
      { q: "Is the AI comment editable?", a: "Yes, you can edit it directly before saving it to the student's report card." }
    ],
    tips: [
      "Use student conduct filters (e.g. 'Diligent', 'Restless') to tailor AI comment summaries."
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  "student-portal": {
    id: "student-portal",
    category: "Student Portal",
    title: "BECE Predictor, Score Tracker, & Homework Vault",
    overview: "Track term-by-term score histories, submit pending homework assignments, and run the Gemini BECE predictor to estimate exam aggregates.",
    purpose: "Empower students to understand academic trajectories and take charge of exam preparation.",
    steps: [
      "Log in to the Student Portal. Select your student index.",
      "Review the core grades tracker to identify areas of growth.",
      "To submit homework, drag your file into the submission card or browse local documents.",
      "Select 'Consult AI Predictor' to analyze continuous assessment trends and generate a forecasted WAEC BECE Aggregate and personal study plan."
    ],
    bestPractices: [
      "Submit homework before due dates. Late submissions are flagged in teacher dashboards."
    ],
    commonMistakes: [
      "Relying entirely on predictive models without executing the suggested study plans."
    ],
    faqs: [
      { q: "How does the BECE predictor calculate outcomes?", a: "It correlates SBA metrics with historical WAEC curves, conduct, and attendance." }
    ],
    tips: [
      "Pin your personalized study plans to your profile and follow the weekly review checklist."
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  "parent-portal": {
    id: "parent-portal",
    category: "Parent Portal",
    title: "Guardian Portal, Fee Remittance, and Progress Audits",
    overview: "Track academic report cards, review disciplinary actions, and make direct tuition payments via Mobile Money (MoMo).",
    purpose: "Connect guardians with active student performance and simplify school fee collections.",
    steps: [
      "Select your ward's name in the Parent Portal.",
      "Review grade progress graphs and behavioral comments.",
      "Go to the 'Fee Payment' form, specify an amount, choose a MoMo carrier, and enter your payment details.",
      "Confirm payment. Verify that the receipt is logged in the transaction table and tuition balance updates."
    ],
    bestPractices: [
      "Verify tuition receipt codes to keep your personal records in sync."
    ],
    commonMistakes: [
      "Failing to review teacher comments on conduct, which are vital for understanding behavioral ratings."
    ],
    faqs: [
      { q: "Can we pay fees incrementally?", a: "Yes, the gateway supports custom payment installments." }
    ],
    tips: [
      "Check the portal weekly to monitor attendance metrics and prevent performance dips."
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  }
};

// -------------------------------------------------------------
// TOUR DEFINITIONS
// -------------------------------------------------------------
export interface TourStep {
  title: string;
  elementDescription: string;
  explanation: string;
  importance: string;
}

export const TOUR_STEPS: Record<string, TourStep[]> = {
  "super-admin": [
    {
      title: "Operational Dashboard",
      elementDescription: "Multi-Tenant Platform Statistics Bar",
      explanation: "A high-level summary of registered schools, storage metrics, and total SaaS billing volume.",
      importance: "Allows you to monitor platform growth and infrastructure health at a glance."
    },
    {
      title: "Tenant Registry",
      elementDescription: "School Registry & Licensing form",
      explanation: "Add new schools, assign subscription tiers, and set storage quotas.",
      importance: "Ensures secure, isolated school tenants are initialized correctly with appropriate limits."
    },
    {
      title: "Support Tickets Hub",
      elementDescription: "SaaS Customer Satisfaction Inbox",
      explanation: "Read, track, and reply to support inquiries from school administrators.",
      importance: "Essential for maintaining SLA standards and high school satisfaction rates."
    }
  ],
  "school-admin-students": [
    {
      title: "Student Database",
      elementDescription: "Active Student Enrollment Register",
      explanation: "An overview of admitted students, class placements, fee balances, and BECE forecasting status.",
      importance: "Your primary hub for academic administration and student record management."
    },
    {
      title: "Candidate Admission Form",
      elementDescription: "Student Admission Dashboard Trigger",
      explanation: "Admit candidates by entering their index number, grade level, and guardian details.",
      importance: "Essential for maintaining clean, accurate student cohorts across academic terms."
    }
  ],
  "teacher-marksheet": [
    {
      title: "SBA Marksheet Entry",
      elementDescription: "Term continuous assessment scores forms",
      explanation: "Input Form 1, Form 2, and Form 3 mock exam grades for core subjects.",
      importance: "Feeds academic data directly into prediction models and report card builders."
    },
    {
      title: "AI Report Card Assistant",
      elementDescription: "Google Gemini terminal comments assistant",
      explanation: "Generate comprehensive terminal report comments based on student grades and behavior.",
      importance: "Saves hours of manual report writing while delivering personalized, actionable feedback."
    }
  ],
  "student-portal": [
    {
      title: "BECE Predictor Intelligence",
      elementDescription: "AI predicted aggregate & progress chart",
      explanation: "Analyze continuous assessment grades to generate predictive WAEC exam aggregates and custom study schedules.",
      importance: "Provides students with an early academic roadmap and actionable preparation steps."
    },
    {
      title: "Homework Submissions",
      elementDescription: "Drag-and-Drop Homework submission drop-zone",
      explanation: "Submit homework directly to teachers via drag-and-drop or file upload.",
      importance: "Keeps assignment records organized and ensures timely grading."
    }
  ],
  "parent-portal": [
    {
      title: "Tuition Fee Remittance",
      elementDescription: "Mobile Money (MoMo) Billing gateway Form",
      explanation: "Settle student tuition balances securely via MTN Mobile Money or bank transfer.",
      importance: "Ensures seamless tuition payments with instant receipt logging."
    },
    {
      title: "Ward Progress Tracker",
      elementDescription: "Continuous grade visualizer & terminal observations",
      explanation: "Track your ward's grade trends, attendance, and conduct history in real-time.",
      importance: "Keeps parents informed of academic progress and behavioral ratings."
    }
  ]
};

// -------------------------------------------------------------
// COMPONENT RENDER
// -------------------------------------------------------------
interface LearningCenterProps {
  isOpen: boolean;
  onClose: () => void;
  currentRole: string;
  activeTab?: string;
  onRestartTour?: () => void;
}

export const LearningCenter: React.FC<LearningCenterProps> = ({
  isOpen,
  onClose,
  currentRole,
  activeTab = "",
  onRestartTour
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArticle, setSelectedArticle] = useState<HelpArticle | null>(null);
  const [activeTourIndex, setActiveTourIndex] = useState<number | null>(null);

  // Determine current page help context key
  let contextKey = currentRole;
  if (currentRole === "school-admin") {
    if (["students", "teachers", "rbac", "billing", "communication", "departments"].includes(activeTab)) {
      contextKey = `school-admin-${activeTab}`;
    } else {
      contextKey = "school-admin-students";
    }
  } else if (currentRole === "teacher") {
    contextKey = "teacher-marksheet";
  } else if (currentRole === "student") {
    contextKey = "student-portal";
  } else if (currentRole === "parent") {
    contextKey = "parent-portal";
  }

  // Handle default contextual article selection on load or context change
  useEffect(() => {
    if (HELP_ARTICLES[contextKey]) {
      setSelectedArticle(HELP_ARTICLES[contextKey]);
    } else {
      setSelectedArticle(HELP_ARTICLES["school-admin-students"]);
    }
  }, [contextKey]);

  // Search filter
  const allArticles = Object.values(HELP_ARTICLES);
  const filteredArticles = searchQuery
    ? allArticles.filter(art => 
        art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        art.overview.toLowerCase().includes(searchQuery.toLowerCase()) ||
        art.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  // Active tour steps
  const tourKey = TOUR_STEPS[contextKey] ? contextKey : (TOUR_STEPS[currentRole] ? currentRole : "school-admin-students");
  const tourSteps = TOUR_STEPS[tourKey] || [];

  // Tour state managers
  const startTour = () => {
    setActiveTourIndex(0);
    // Close help panel while tour runs, or let it interact
  };

  const nextStep = () => {
    if (activeTourIndex !== null && activeTourIndex < tourSteps.length - 1) {
      setActiveTourIndex(activeTourIndex + 1);
    } else {
      setActiveTourIndex(null); // End
      localStorage.setItem(`nyansaiq_tour_done_${tourKey}`, "true");
    }
  };

  const prevStep = () => {
    if (activeTourIndex !== null && activeTourIndex > 0) {
      setActiveTourIndex(activeTourIndex - 1);
    }
  };

  const endTour = () => {
    setActiveTourIndex(null);
  };

  if (!isOpen && activeTourIndex === null) return null;

  return (
    <>
      {/* -------------------------------------------------------------
          TUTORIAL PANEL DRAWER
          ------------------------------------------------------------- */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          {/* Backdrop */}
          <div 
            onClick={onClose} 
            className="absolute inset-0 bg-slate-900/45 backdrop-blur-sm transition-opacity" 
          />
          
          {/* Drawer container */}
          <div className="relative w-full max-w-lg md:max-w-xl h-full bg-slate-900 text-slate-100 shadow-2xl flex flex-col border-l border-slate-800 animate-slide-in">
            
            {/* Header */}
            <div className="bg-slate-950 px-5 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-400 text-slate-950 font-bold flex items-center justify-center">
                  <BookOpen size={16} />
                </div>
                <div>
                  <h2 className="text-sm font-bold tracking-tight text-white uppercase">NyansaIQ Learning Hub</h2>
                  <p className="text-[10px] text-amber-400 font-mono">Real-time Contextual Guide • UTC Mode</p>
                </div>
              </div>
              <button 
                onClick={onClose} 
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              >
                <X size={18} />
              </button>
            </div>

            {/* Quick search & Interactive tour trigger */}
            <div className="p-4 bg-slate-950/40 border-b border-slate-800 space-y-3">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-3 text-slate-500" />
                <input
                  type="text"
                  placeholder='Search: "How do I add a student?", "invoices", "momo"...'
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-900 text-xs text-white pl-9 pr-4 py-2.5 rounded-lg border border-slate-750 focus:outline-none focus:border-amber-400 placeholder-slate-500"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery("")} 
                    className="absolute right-3 top-3 text-xs text-slate-400 hover:text-white"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Dynamic Quick Search Results */}
              {searchQuery && (
                <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 max-h-40 overflow-y-auto space-y-1.5 scrollbar-thin">
                  <div className="text-[10px] text-slate-500 uppercase font-bold px-1.5">Knowledge Articles ({filteredArticles.length})</div>
                  {filteredArticles.length === 0 ? (
                    <div className="text-xs text-slate-400 p-2 italic">No articles match your criteria. Try alternative search terms.</div>
                  ) : (
                    filteredArticles.map(art => (
                      <button
                        key={art.id}
                        onClick={() => {
                          setSelectedArticle(art);
                          setSearchQuery("");
                        }}
                        className="w-full text-left p-1.5 hover:bg-slate-900 rounded text-xs flex justify-between items-center text-slate-200 hover:text-white transition"
                      >
                        <span className="font-semibold truncate">{art.title}</span>
                        <ChevronRight size={12} className="text-slate-500 shrink-0" />
                      </button>
                    ))
                  )}
                </div>
              )}

              {/* Tour trigger widget */}
              {tourSteps.length > 0 && (
                <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-3 flex items-center justify-between gap-3 shadow-inner">
                  <div className="flex items-center gap-2">
                    <Compass className="text-amber-400 animate-spin-slow" size={16} />
                    <div>
                      <div className="text-xs font-bold text-white">Guided Interactive Walkthrough</div>
                      <div className="text-[10px] text-slate-400">Step-by-step visual map for your current viewport</div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      onClose();
                      startTour();
                    }}
                    className="text-[10px] font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 px-3 py-1.5 rounded transition flex items-center gap-1 shrink-0"
                  >
                    <Play size={10} className="fill-current" />
                    Start Tour
                  </button>
                </div>
              )}
            </div>

            {/* Core learning content container */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin">
              {selectedArticle ? (
                <div className="space-y-6 animate-fade-in">
                  
                  {/* Article header */}
                  <div>
                    <span className="text-[9px] font-mono font-bold tracking-wider uppercase text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">{selectedArticle.category}</span>
                    <h3 className="text-lg font-bold text-white mt-2">{selectedArticle.title}</h3>
                    <p className="text-xs text-slate-350 mt-1.5 leading-relaxed">{selectedArticle.overview}</p>
                  </div>

                  {/* Purpose */}
                  <div className="bg-slate-950 border border-slate-850 rounded-xl p-3.5 flex gap-2.5">
                    <Info size={16} className="text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Functional Objective</h4>
                      <p className="text-xs text-slate-350 mt-1 leading-relaxed">{selectedArticle.purpose}</p>
                    </div>
                  </div>

                  {/* Step-by-Step Instructions */}
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Step-by-Step Workflow</h4>
                    <div className="space-y-2">
                      {selectedArticle.steps.map((step, idx) => (
                        <div key={idx} className="flex gap-2.5 text-xs text-slate-300 bg-slate-950/20 border border-slate-850 p-2.5 rounded-lg">
                          <span className="w-5 h-5 rounded-full bg-slate-850 text-[10px] font-bold flex items-center justify-center text-amber-400 shrink-0 mt-0.5">{idx + 1}</span>
                          <span className="leading-relaxed">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Video Tutorial support */}
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Demonstrative Visual Guide</h4>
                    <div className="border border-slate-800 bg-slate-950 rounded-xl overflow-hidden shadow-md">
                      <div className="p-3 bg-slate-950 border-b border-slate-850 flex items-center justify-between">
                        <div className="text-[10px] font-bold text-slate-300 flex items-center gap-1.5">
                          <Play size={10} className="text-amber-500 fill-current animate-pulse" />
                          Feature Demonstration Video (Ghana WAEC Portal Integration)
                        </div>
                        <span className="text-[9px] bg-emerald-950 text-emerald-300 border border-emerald-900 px-1.5 rounded font-mono">Inactive Placeholder</span>
                      </div>
                      
                      {/*
                        ========================================================================
                        FUTURE VIDEO MODULE INTEGRATION POINT
                        ========================================================================
                        To reactivate video tutorials, comment out the placeholder block below
                        and uncomment the standard responsive iframe embedding module.
                        ========================================================================
                      */}
                      <div className="relative aspect-video bg-slate-900/90 flex flex-col items-center justify-center text-center p-6 border-b border-slate-850 gap-2">
                        {/* 
                          <iframe
                            className="absolute inset-0 w-full h-full"
                            src={selectedArticle.videoUrl}
                            title={selectedArticle.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        */}
                        <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
                          <Play size={18} className="translate-x-0.5 fill-current text-slate-500" />
                        </div>
                        <div className="space-y-0.5">
                          <h5 className="text-xs font-bold text-slate-200">Video Tutorials Disabled</h5>
                          <p className="text-[10px] text-slate-400 max-w-xs mx-auto">Demonstration video streams have been temporarily deactivated to optimize client bandwidth. Step-by-step documentation remains fully functional below.</p>
                        </div>
                      </div>

                      <div className="p-3 text-[11px] text-slate-400 leading-relaxed bg-slate-950/50">
                        *Note: Video tutorials can be enabled instantly via SaaS platform feature flags under Makor Studio global settings.
                      </div>
                    </div>
                  </div>

                  {/* Best Practices & Pitfalls */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-emerald-950/25 border border-emerald-900/30 p-3.5 rounded-xl">
                      <h4 className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                        <Lightbulb size={13} />
                        Best Practices
                      </h4>
                      <ul className="text-xs text-slate-350 space-y-1.5 mt-2 list-disc list-inside">
                        {selectedArticle.bestPractices.map((bp, i) => <li key={i}>{bp}</li>)}
                      </ul>
                    </div>
                    <div className="bg-rose-950/25 border border-rose-900/30 p-3.5 rounded-xl">
                      <h4 className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                        <AlertOctagon size={13} />
                        Avoid Pitfalls
                      </h4>
                      <ul className="text-xs text-slate-350 space-y-1.5 mt-2 list-disc list-inside">
                        {selectedArticle.commonMistakes.map((cm, i) => <li key={i}>{cm}</li>)}
                      </ul>
                    </div>
                  </div>

                  {/* Tips & Tricks */}
                  <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl space-y-1">
                    <div className="text-xs font-bold text-amber-400 flex items-center gap-1">
                      <Sparkles size={12} />
                      Power User Tips
                    </div>
                    <ul className="text-xs text-slate-300 space-y-1 mt-1.5 list-disc list-inside">
                      {selectedArticle.tips.map((tp, idx) => <li key={idx} className="leading-relaxed">{tp}</li>)}
                    </ul>
                  </div>

                  {/* FAQs */}
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Frequently Asked Questions</h4>
                    <div className="space-y-3">
                      {selectedArticle.faqs.map((faq, i) => (
                        <div key={i} className="bg-slate-950/50 border border-slate-850 p-3 rounded-lg space-y-1">
                          <div className="text-xs font-bold text-white">Q: {faq.q}</div>
                          <div className="text-xs text-slate-400 pl-4 border-l-2 border-amber-400/45 leading-relaxed">A: {faq.a}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              ) : (
                <div className="text-center py-12 text-slate-500">
                  <Compass size={40} className="mx-auto mb-3" />
                  <p className="text-sm">No context article loaded. Select an article or use search.</p>
                </div>
              )}
            </div>

            {/* Quick Context-Switch footer menu */}
            <div className="bg-slate-950 p-4 border-t border-slate-850 flex items-center justify-between text-xs text-slate-400">
              <span>View other modules:</span>
              <div className="flex gap-1.5 flex-wrap">
                {Object.keys(HELP_ARTICLES).slice(0, 4).map(key => (
                  <button
                    key={key}
                    onClick={() => setSelectedArticle(HELP_ARTICLES[key])}
                    className={`px-2 py-1 rounded text-[10px] font-mono border ${
                      selectedArticle?.id === key 
                        ? "border-amber-400 bg-amber-400/10 text-amber-300" 
                        : "border-slate-800 hover:border-slate-700 hover:text-white"
                    }`}
                  >
                    {key.replace("school-admin-", "")}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* -------------------------------------------------------------
          INTERACTIVE TOUR TOOLTIP POPUP OVERLAY
          ------------------------------------------------------------- */}
      {activeTourIndex !== null && tourSteps[activeTourIndex] && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-white border-2 border-emerald-900 rounded-xl p-5 shadow-2xl relative text-slate-950 animate-fade-in">
            {/* Status indicators */}
            <div className="flex justify-between items-center mb-3 border-b border-slate-100 pb-2">
              <span className="text-[9px] uppercase font-mono bg-emerald-150 text-emerald-900 px-2.5 py-0.5 rounded-full border border-emerald-200/50 font-bold flex items-center gap-1 animate-pulse">
                <Compass size={10} />
                NyansaIQ Guided Walkthrough
              </span>
              <span className="text-[10px] font-mono font-extrabold text-slate-400">
                Step {activeTourIndex + 1} of {tourSteps.length}
              </span>
            </div>

            {/* Step info */}
            <div className="space-y-2.5">
              <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-emerald-700" />
                {tourSteps[activeTourIndex].title}
              </h3>
              
              <div className="bg-slate-50 rounded-lg p-2.5 border border-slate-100">
                <span className="text-[10px] uppercase font-mono font-bold text-slate-400 block mb-0.5">Focus Interface Target</span>
                <span className="text-xs font-bold text-emerald-900">{tourSteps[activeTourIndex].elementDescription}</span>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs leading-relaxed text-slate-600">
                  {tourSteps[activeTourIndex].explanation}
                </p>
                <div className="bg-amber-50 rounded p-2 text-[11px] leading-relaxed text-amber-900 border-l-2 border-amber-500 font-medium">
                  <strong>Why it matters:</strong> {tourSteps[activeTourIndex].importance}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-between items-center mt-5 pt-3 border-t border-slate-100 gap-2">
              <button
                onClick={endTour}
                className="text-xs text-slate-500 hover:text-slate-800 font-bold px-2 py-1"
              >
                Skip Tour
              </button>
              
              <div className="flex items-center gap-1.5">
                <button
                  onClick={prevStep}
                  disabled={activeTourIndex === 0}
                  className="text-xs text-slate-700 hover:bg-slate-100 disabled:opacity-40 font-bold px-3 py-1.5 rounded-lg transition border border-slate-200"
                >
                  Previous
                </button>
                <button
                  onClick={nextStep}
                  className="text-xs bg-emerald-950 hover:bg-emerald-900 text-white font-bold px-3 py-1.5 rounded-lg transition flex items-center gap-1"
                >
                  {activeTourIndex === tourSteps.length - 1 ? "Finish" : "Next Step"}
                  <ArrowRight size={12} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
