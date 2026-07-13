import React, { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Shield, 
  FileText, 
  Printer, 
  Search, 
  ArrowUpRight, 
  Scale, 
  CheckCircle2, 
  Lock, 
  UserCheck, 
  AlertTriangle, 
  Calendar, 
  Globe, 
  Database,
  Building2
} from "lucide-react";

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: "privacy" | "terms";
}

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen,
  onClose,
  initialTab = "privacy"
}) => {
  const [activeTab, setActiveTab] = useState<"privacy" | "terms">(initialTab);
  const [searchQuery, setSearchQuery] = useState("");
  const contentContainerRef = useRef<HTMLDivElement>(null);

  // Sync state if initialTab changes when opened
  React.useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setSearchQuery("");
    }
  }, [isOpen, initialTab]);

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert("Please allow popups to print the document.");
      return;
    }

    const title = activeTab === "privacy" ? "NyansaIQ Privacy Policy" : "NyansaIQ Terms of Use";
    const bodyHtml = document.getElementById(activeTab === "privacy" ? "print-privacy-content" : "print-terms-content")?.innerHTML || "";

    printWindow.document.write(`
      <html>
        <head>
          <title>${title}</title>
          <style>
            body {
              font-family: 'Inter', system-ui, -apple-system, sans-serif;
              color: #1e293b;
              line-height: 1.6;
              padding: 40px;
              max-width: 800px;
              margin: 0 auto;
            }
            h1 { color: #064e3b; border-bottom: 2px solid #064e3b; padding-bottom: 10px; font-size: 28px; }
            h2 { color: #0f172a; margin-top: 30px; font-size: 20px; border-bottom: 1px solid #e2e8f0; padding-bottom: 5px; }
            h3 { color: #334155; font-size: 16px; margin-top: 20px; }
            p, li { font-size: 14px; color: #334155; }
            ul { padding-left: 20px; }
            li { margin-bottom: 8px; }
            hr { border: 0; border-top: 1px solid #e2e8f0; margin: 30px 0; }
            .meta { color: #64748b; font-size: 12px; margin-bottom: 30px; font-style: italic; }
            .disclaimer { background: #fffbeb; border-left: 4px solid #f59e0b; padding: 15px; margin: 20px 0; border-radius: 4px; }
          </style>
        </head>
        <body>
          <h1>${title}</h1>
          <div class="meta">Effective Date: July 10, 2026 | Last Updated: July 10, 2026</div>
          ${bodyHtml}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element && contentContainerRef.current) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Structured Privacy Policy sections for search & index
  const privacySections = useMemo(() => [
    {
      id: "p-intro",
      title: "1. Introduction",
      keywords: "introduction platform ghana law act 843 governance multi tenant",
      content: (
        <div className="space-y-3">
          <p>
            <strong>NyansaIQ</strong> ("we", "us", "our", or "the Platform") is an AI-powered Education Intelligence Platform designed to help schools manage academic operations, student information, communication, reporting, and educational insights.
          </p>
          <p>
            This Privacy Policy explains how NyansaIQ collects, uses, stores, protects, and shares personal information when schools, administrators, teachers, parents, and students use our platform.
          </p>
          <div className="bg-emerald-50 border-l-4 border-emerald-800 p-3 rounded-r-lg text-[11px] leading-relaxed text-emerald-950">
            <span className="font-bold block uppercase tracking-wider text-[9px] text-emerald-800 mb-1">Ghana Law Alignment</span>
            NyansaIQ operates in accordance with the laws of Ghana, including the <strong>Data Protection Act, 2012 (Act 843)</strong> and other applicable Ghanaian laws relating to electronic services, cybersecurity, and data protection.
          </div>
          <p>
            By using NyansaIQ, you acknowledge that you have read and understood this Privacy Policy.
          </p>
        </div>
      )
    },
    {
      id: "p-controller",
      title: "2. Data Controller",
      keywords: "data controller responsibility authority school admin representative",
      content: (
        <div className="space-y-3">
          <p>The entity responsible for processing personal data through NyansaIQ is:</p>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 font-mono text-[11px] text-slate-800 space-y-1">
            <div className="flex justify-between"><span className="text-slate-400">Company Name:</span> <strong>NyansaIQ Technologies Ltd.</strong></div>
            <div className="flex justify-between"><span className="text-slate-400">Brand:</span> <strong>NyansaIQ</strong></div>
            <div className="flex justify-between"><span className="text-slate-400">Address:</span> <strong>12 Sankara Interchange, Ring Road Central, Accra, Ghana</strong></div>
            <div className="flex justify-between"><span className="text-slate-400">Email:</span> <strong>privacy@nyansaiq.com</strong></div>
          </div>
          <p>
            Schools using NyansaIQ remain responsible for ensuring that they have lawful authority to provide student, parent, teacher, and staff information to the platform.
          </p>
        </div>
      )
    },
    {
      id: "p-collect",
      title: "3. Information We Collect",
      keywords: "information collect school student parent guardian teacher staff account technical ip",
      content: (
        <div className="space-y-4">
          <p>NyansaIQ collects information necessary to provide education management services.</p>
          
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
              <span className="bg-emerald-100 text-emerald-800 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold">3.1</span>
              School Information
            </h4>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>School name and registration details</li>
              <li>School address, contact numbers, and official emails</li>
              <li>School branding materials (logo, color schemes, themes)</li>
              <li>Academic calendar information and configurations</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
              <span className="bg-emerald-100 text-emerald-800 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold">3.2</span>
              Student Information
            </h4>
            <p>Schools may provide student information including:</p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600 grid grid-cols-1 md:grid-cols-2 gap-x-4">
              <li>Full name, date of birth, and gender</li>
              <li>Student identification numbers / Index Numbers</li>
              <li>Class assigned and academic history</li>
              <li>Examination results & Mock continuous assessments</li>
              <li>Attendance and disciplinary records</li>
              <li>Teacher comments and learning progress metrics</li>
              <li>Associated parent or guardian details</li>
            </ul>
            <p className="text-[10px] text-slate-400 italic">Student information is processed only for educational management purposes.</p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
              <span className="bg-emerald-100 text-emerald-800 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold">3.3</span>
              Parent and Guardian Information
            </h4>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>Parent/guardian names and relationships</li>
              <li>Mobile numbers (used for direct SMS receipts & alerts)</li>
              <li>Email addresses and general correspondence history</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
              <span className="bg-emerald-100 text-emerald-800 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold">3.4</span>
              Teacher and Staff Information
            </h4>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>Names, contact details, and system codes</li>
              <li>Specializations, class rosters, and assignments</li>
              <li>Attendance and performance-related tracking metrics</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
              <span className="bg-emerald-100 text-emerald-800 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold">3.5</span>
              Account & Technical Information
            </h4>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>Usernames, hashed credentials, and role permissions</li>
              <li>IP addresses, device metadata, browser versions, and login timestamps</li>
              <li>System activity logs and security alerts</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: "p-use",
      title: "4. How We Use Personal Information",
      keywords: "use information provide management report card continuous communication sms insights",
      content: (
        <div className="space-y-2">
          <p>NyansaIQ uses collected information to:</p>
          <ul className="list-decimal pl-5 space-y-1 text-slate-600">
            <li>Provide robust school management and grading services.</li>
            <li>Manage student records, grades, and cumulative registers.</li>
            <li>Generate analytical academic reports and automated report card printing.</li>
            <li>Support real-time SMS and in-app communications between schools and parents.</li>
            <li>Provide machine-learning generated outcomes predictions (BECE aggregate forecasts).</li>
            <li>Identify academic risks, recommend targeted student interventions, and support counseling.</li>
            <li>Maintain overall system security, audit trails, and multi-tenant isolation rules.</li>
            <li>Deliver responsive customer support and troubleshoot platform performance.</li>
          </ul>
        </div>
      )
    },
    {
      id: "p-ai",
      title: "5. Artificial Intelligence Usage",
      keywords: "artificial intelligence ai risk recommendation model prediction bece waec limit judgment",
      content: (
        <div className="space-y-3">
          <p>NyansaIQ includes artificial intelligence features designed to analyze educational information.</p>
          <div className="border border-slate-150 rounded-lg p-3 bg-slate-50 space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-amber-800 block">AI Analysis Domains</span>
            <ul className="list-disc pl-5 space-y-1 text-slate-600 text-[11px]">
              <li><strong>Academic Performance:</strong> Continuous terminal grading scores.</li>
              <li><strong>Attendance Patterns:</strong> Behavioral absenteeism indices.</li>
              <li><strong>Trends:</strong> Subject-by-subject learning velocity.</li>
            </ul>
          </div>
          
          <div className="bg-amber-50 border-l-4 border-amber-500 p-3 rounded-r-lg text-[11px] leading-relaxed text-amber-950 space-y-1">
            <span className="font-bold flex items-center gap-1 text-[10px] uppercase text-amber-800">
              <AlertTriangle size={12} />
              Important AI Limitations & Disclaimers
            </span>
            <p>
              AI-generated information is intended to support educators and decision-making. AI predictions <strong>do not replace teachers&apos; professional judgement</strong>, are not guaranteed outcomes, and should never be used as the sole basis for high-stakes decisions (such as student promotion, admission, or exclusion).
            </p>
          </div>
        </div>
      )
    },
    {
      id: "p-children",
      title: "6. Children's Privacy",
      keywords: "children minor safeguard school authority consent marketing advertisement",
      content: (
        <div className="space-y-2">
          <p>NyansaIQ processes information relating to students, including minors.</p>
          <p>Student data is processed strictly under the authority of the school, for legitimate educational purposes, and with appropriate safeguards.</p>
          <p>Schools are responsible for ensuring appropriate consent and lawful collection of student information before submitting data to NyansaIQ.</p>
          <p className="font-semibold text-slate-800">We do not knowingly collect children&apos;s information for advertising or commercial profiling purposes.</p>
        </div>
      )
    },
    {
      id: "p-ownership",
      title: "7. Data Ownership",
      keywords: "data ownership sell student school transfer export commercial",
      content: (
        <div className="space-y-2">
          <p><strong>Schools retain full ownership of their educational data.</strong></p>
          <p>NyansaIQ:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>Does not sell student or parent data.</li>
            <li>Does not sell school information or roster directories.</li>
            <li>Does not use school data for third-party advertising campaigns.</li>
            <li>Does not transfer ownership of school records to any external brokers.</li>
          </ul>
          <p>Schools may request export of their data in structured formats subject to verification and applicable agreements.</p>
        </div>
      )
    },
    {
      id: "p-sharing",
      title: "8. Data Sharing",
      keywords: "data sharing service provider host database auth sms email legal court ghana",
      content: (
        <div className="space-y-2">
          <p>NyansaIQ may share information only when necessary:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li><strong>Service Providers:</strong> We use trusted providers for cloud hosting, databases, user authentication, SMS delivery, and technical analytics. These providers must maintain stringent confidentiality covenants.</li>
            <li><strong>Legal Requirements:</strong> We may disclose information when required by Ghanaian law, court orders, or government regulators.</li>
          </ul>
        </div>
      )
    },
    {
      id: "p-security",
      title: "9. Data Security",
      keywords: "data security encryption role access control auth audit log",
      content: (
        <div className="space-y-2">
          <p>NyansaIQ implements security measures including:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>Strict role-based access control (RBAC) to isolate accounts.</li>
            <li>End-to-end encryption for sensitive database operations.</li>
            <li>Secure credential hashing and API keys management.</li>
            <li>Immutable audit logging to track administrative actions.</li>
            <li>Session timeouts and IP detection algorithms.</li>
          </ul>
          <p className="text-slate-500 italic">Users are responsible for protecting their login credentials and avoiding sharing account access.</p>
        </div>
      )
    },
    {
      id: "p-multi",
      title: "10. Multi-School Data Protection",
      keywords: "multi school tenant isolate segment logical separation environment parent",
      content: (
        <div className="space-y-2">
          <p>NyansaIQ operates as a multi-tenant platform.</p>
          <p><strong>Each school environment is logically separated and segmented.</strong> Users can only access information permitted by their assigned role and school code.</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-500">
            <li>Parents can only view their specific child&apos;s records.</li>
            <li>Teachers can only view roster lists for classes they instruct.</li>
            <li>School administrators manage their own school&apos;s data partitions.</li>
          </ul>
        </div>
      )
    },
    {
      id: "p-rights",
      title: "13. User Rights Under Ghana Data Protection Law",
      keywords: "rights ghana data protection act 2012 act 843 access correction delete object",
      content: (
        <div className="space-y-2">
          <p>Under Ghana&apos;s <strong>Data Protection Act, 2012 (Act 843)</strong>, individuals have rights including:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>Access to personal information processed by the platform.</li>
            <li>Requesting correction of inaccurate or outdated scholastic records.</li>
            <li>Objecting to processing of personal data for commercial profiling.</li>
            <li>Requesting deletion of records when lawful retention limits are reached.</li>
          </ul>
          <p>To exercise these rights, please contact the NyansaIQ Privacy Team at <strong>privacy@nyansaiq.com</strong>.</p>
        </div>
      )
    }
  ], []);

  // Structured Terms of Use sections for search & index
  const termsSections = useMemo(() => [
    {
      id: "t-agree",
      title: "1. Agreement",
      keywords: "agreement govern access platform terms of use accept",
      content: (
        <div className="space-y-2">
          <p>These Terms of Use ("Terms") govern your access and use of NyansaIQ.</p>
          <p>By accessing or using NyansaIQ, you agree to these Terms in full.</p>
          <p className="font-semibold text-rose-800">If you do not agree to these Terms, you must immediately stop using the platform.</p>
        </div>
      )
    },
    {
      id: "t-about",
      title: "2. About NyansaIQ",
      keywords: "about platform tools student academic attendance parent bece predictor",
      content: (
        <div className="space-y-2">
          <p>NyansaIQ is an Education Intelligence Platform that provides schools with tools for:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>Student profile and academic rosters management.</li>
            <li>Continuous Terminal grading, mock entries, and BECE aggregate projections.</li>
            <li>Attendance tracking and disciplinary logs.</li>
            <li>Official report card compiling and parent SMS message routing.</li>
            <li>Multi-branch educational analytics and diagnostic billing tools.</li>
          </ul>
        </div>
      )
    },
    {
      id: "t-accounts",
      title: "3. User Accounts",
      keywords: "accounts security username credentials password permission school",
      content: (
        <div className="space-y-2">
          <p>Users must:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>Provide accurate and truthful information during registration.</li>
            <li>Maintain total confidentiality of account credentials.</li>
            <li>Report any suspected security compromise or leak immediately.</li>
          </ul>
          <p>Schools remain solely responsible for the actions of users to whom they delegate administrative permissions.</p>
        </div>
      )
    },
    {
      id: "t-school-resp",
      title: "4. School Responsibilities",
      keywords: "school responsibility permission upload student accuracy confidentiality",
      content: (
        <div className="space-y-2">
          <p>Schools using NyansaIQ agree to:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>Obtain necessary permissions before uploading personal student or parent information.</li>
            <li>Ensure the strict accuracy of all entered Continuous Assessment grades.</li>
            <li>Protect student confidentiality and train teachers on proper RBAC controls.</li>
          </ul>
          <p className="font-medium text-emerald-950">Schools remain responsible for educational decisions and students standings.</p>
        </div>
      )
    },
    {
      id: "t-acceptable",
      title: "5. Acceptable Use",
      keywords: "acceptable use unauthorized modify upload malware abuse violation",
      content: (
        <div className="space-y-2">
          <p>Users are strictly forbidden from:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>Attempting unauthorized access to other tenant databases.</li>
            <li>Modifying system infrastructure, stylesheets, or API structures.</li>
            <li>Uploading harmful files, malware, or inappropriate materials.</li>
            <li>Abusing the SMS communication gateway with non-educational broadcasts.</li>
          </ul>
          <p className="text-rose-600 font-semibold">Violation of these rules may result in immediate account suspension or termination.</p>
        </div>
      )
    },
    {
      id: "t-ownership",
      title: "6. Data & IP Ownership",
      keywords: "ownership data record intellectual property copyright software design",
      content: (
        <div className="space-y-2">
          <p><strong>Schools own their educational records, rosters, and grades.</strong></p>
          <p>NyansaIQ owns:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>All platform software, algorithms, and source code.</li>
            <li>System architecture, database designs, and APIs.</li>
            <li>User interface designs, color palettes, and logos.</li>
            <li>Proprietary predictive modeling engines (BECE outcomes intelligence).</li>
          </ul>
          <p>No part of NyansaIQ may be copied, reverse engineered, or redistributed without written permission.</p>
        </div>
      )
    },
    {
      id: "t-billing",
      title: "7. Subscription & Billing",
      keywords: "subscription billing pricing payment basic premium pro enterprise ghana",
      content: (
        <div className="space-y-2">
          <p>Some NyansaIQ features require active paid subscriptions (Basic, Premium, Pro, or Enterprise).</p>
          <p>Pricing may change with prior notification, and all payments must be settled in accordance with the billing terms and cycles.</p>
          <div className="bg-slate-50 border border-slate-200 rounded p-3 font-mono text-[10px] text-slate-500">
            Note: All subscription fees are billed in Ghanaian Cedi (GH₵) or dollar equivalents, as designated in the agreement.
          </div>
        </div>
      )
    },
    {
      id: "t-refund",
      title: "8. Refund Policy",
      keywords: "refund subscription payment consumer protection ghana consumer",
      content: (
        <div className="space-y-2">
          <p>Refund requests will be considered according to:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>The terms of your specific institutional subscription agreement.</li>
            <li>Particular billing circumstances (such as billing errors).</li>
            <li>Ghanaian consumer protection laws and regulations.</li>
          </ul>
          <p>Fees already disbursed for delivered services during a billing period are non-refundable.</p>
        </div>
      )
    },
    {
      id: "t-ai-disclaimer",
      title: "9. AI Features Disclaimer",
      keywords: "ai disclaimer artificial intelligence errors prediction outcome recommendation",
      content: (
        <div className="space-y-2">
          <p>NyansaIQ uses artificial intelligence models to provide outcome predictions and learning suggestions.</p>
          <p>Users explicitly acknowledge that:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>AI outcomes are based on statistical indicators and may contain errors.</li>
            <li>Predictions are estimates, not guaranteed BECE or WAEC results.</li>
            <li>AI-powered tools must not replace professional pedagogical judgment.</li>
          </ul>
        </div>
      )
    },
    {
      id: "t-liability",
      title: "13. Limitation of Liability",
      keywords: "liability limit damage negligence indirect school decision",
      content: (
        <div className="space-y-2">
          <p>NyansaIQ provides administrative and predictive assistance tools. We are not liable for:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>Scholastic decisions or student disciplinary actions made by schools.</li>
            <li>Incorrect grades or continuous assessments uploaded by teachers.</li>
            <li>System outages caused by national grid failures, internet bottlenecks, or third-party telecommunications network breakdowns in Ghana.</li>
          </ul>
        </div>
      )
    },
    {
      id: "t-compliance",
      title: "16. Compliance With Ghana Laws",
      keywords: "compliance law ghana data protection act 2012 act 843 electronic transactions act 772 cybersecurity act 1038",
      content: (
        <div className="space-y-2">
          <p>These Terms are governed by the laws of the Republic of Ghana. Applicable laws include:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li><strong>Data Protection Act, 2012 (Act 843)</strong></li>
            <li><strong>Electronic Transactions Act, 2008 (Act 772)</strong></li>
            <li><strong>Cybersecurity Act, 2020 (Act 1038)</strong></li>
          </ul>
        </div>
      )
    }
  ], []);

  // Filter sections by search query
  const filteredPrivacySections = useMemo(() => {
    if (!searchQuery.trim()) return privacySections;
    const query = searchQuery.toLowerCase();
    return privacySections.filter(
      sec => 
        sec.title.toLowerCase().includes(query) || 
        sec.keywords.includes(query)
    );
  }, [searchQuery, privacySections]);

  const filteredTermsSections = useMemo(() => {
    if (!searchQuery.trim()) return termsSections;
    const query = searchQuery.toLowerCase();
    return termsSections.filter(
      sec => 
        sec.title.toLowerCase().includes(query) || 
        sec.keywords.includes(query)
    );
  }, [searchQuery, termsSections]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
        
        {/* Modal container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden text-slate-700"
        >
          
          {/* TOP BAR / HEADER */}
          <div className="bg-emerald-950 text-white px-6 py-4 flex items-center justify-between border-b border-emerald-900">
            <div className="flex items-center gap-3">
              <div className="bg-amber-400 p-2 rounded-xl text-slate-950 shadow-inner">
                {activeTab === "privacy" ? <Shield size={20} /> : <FileText size={20} />}
              </div>
              <div>
                <h2 className="text-md font-display font-extrabold tracking-tight flex items-center gap-2">
                  NyansaIQ Legal & Governance Hub
                  <span className="bg-emerald-900 text-amber-300 text-[9px] font-mono px-2 py-0.5 rounded border border-amber-400/20">Act 843 Compliant</span>
                </h2>
                <p className="text-[10px] text-emerald-200">Legal agreements, terms, and data protection structures.</p>
              </div>
            </div>
            
            <button 
              onClick={onClose}
              className="p-1.5 rounded-lg bg-emerald-900/40 hover:bg-emerald-900/80 text-emerald-100 hover:text-white transition cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* SUB-HEADER / TAB SELECTOR & OPERATIONS */}
          <div className="bg-slate-50 border-b border-slate-150 px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Tabs */}
            <div className="flex gap-2 w-full md:w-auto">
              <button
                onClick={() => { setActiveTab("privacy"); setSearchQuery(""); }}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  activeTab === "privacy"
                    ? "bg-emerald-800 text-white shadow-sm"
                    : "bg-white hover:bg-slate-100 text-slate-600 border border-slate-200"
                }`}
              >
                <Shield size={14} />
                Privacy Policy
              </button>
              <button
                onClick={() => { setActiveTab("terms"); setSearchQuery(""); }}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  activeTab === "terms"
                    ? "bg-emerald-800 text-white shadow-sm"
                    : "bg-white hover:bg-slate-100 text-slate-600 border border-slate-200"
                }`}
              >
                <FileText size={14} />
                Terms of Use
              </button>
            </div>

            {/* Search and Action items */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              
              {/* Search input */}
              <div className="relative w-full md:w-64">
                <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder={`Search ${activeTab === "privacy" ? "privacy" : "terms"} sections...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-xs pl-9 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-800"
                />
              </div>

              {/* Print Button */}
              <button
                onClick={handlePrint}
                className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shrink-0 transition cursor-pointer"
                title="Print full document"
              >
                <Printer size={14} />
                <span className="hidden sm:inline">Print PDF</span>
              </button>
            </div>
          </div>

          {/* MAIN DOCUMENT GRID */}
          <div className="flex-1 flex overflow-hidden">
            
            {/* Table of Contents (Left side - visible on desktop) */}
            <div className="w-64 border-r border-slate-150 bg-slate-50 p-4 overflow-y-auto hidden lg:block text-xs">
              <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-slate-400 block mb-3">
                Document Sections
              </span>
              <div className="space-y-1">
                {activeTab === "privacy" ? (
                  filteredPrivacySections.map(sec => (
                    <button
                      key={sec.id}
                      onClick={() => scrollToSection(sec.id)}
                      className="w-full text-left px-2.5 py-1.5 rounded hover:bg-slate-100 text-slate-600 hover:text-emerald-800 transition block truncate"
                    >
                      {sec.title}
                    </button>
                  ))
                ) : (
                  filteredTermsSections.map(sec => (
                    <button
                      key={sec.id}
                      onClick={() => scrollToSection(sec.id)}
                      className="w-full text-left px-2.5 py-1.5 rounded hover:bg-slate-100 text-slate-600 hover:text-emerald-800 transition block truncate"
                    >
                      {sec.title}
                    </button>
                  ))
                )}

                {activeTab === "privacy" && filteredPrivacySections.length === 0 && (
                  <span className="text-slate-400 italic block text-center py-4">No sections match filter.</span>
                )}
                {activeTab === "terms" && filteredTermsSections.length === 0 && (
                  <span className="text-slate-400 italic block text-center py-4">No sections match filter.</span>
                )}
              </div>
            </div>

            {/* Document Text Body */}
            <div 
              ref={contentContainerRef}
              className="flex-1 p-6 md:p-8 overflow-y-auto text-xs leading-relaxed space-y-8 scroll-smooth"
            >
              
              {/* Document Metadata banner */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono uppercase font-bold tracking-widest text-emerald-800 block">Governance Statement</span>
                  <strong className="text-slate-900 text-sm font-display font-bold">
                    {activeTab === "privacy" ? "NyansaIQ Privacy Policy" : "NyansaIQ Terms of Use"}
                  </strong>
                  <p className="text-[10px] text-slate-400 leading-none">Compliant with the Ghana Data Protection Commission principles.</p>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono bg-white px-2.5 py-1 rounded border border-slate-200">
                  <Calendar size={12} className="text-amber-500" />
                  <span>Effective: July 10, 2026</span>
                </div>
              </div>

              {/* actual mapped content */}
              <div className="space-y-8">
                {activeTab === "privacy" ? (
                  filteredPrivacySections.map(sec => (
                    <div key={sec.id} id={sec.id} className="scroll-mt-6 border-b border-slate-100 pb-6 last:border-b-0">
                      <h3 className="font-display font-bold text-slate-900 text-sm mb-3 text-emerald-950 border-l-2 border-amber-400 pl-2">
                        {sec.title}
                      </h3>
                      <div className="text-slate-600 pl-2.5">
                        {sec.content}
                      </div>
                    </div>
                  ))
                ) : (
                  filteredTermsSections.map(sec => (
                    <div key={sec.id} id={sec.id} className="scroll-mt-6 border-b border-slate-100 pb-6 last:border-b-0">
                      <h3 className="font-display font-bold text-slate-900 text-sm mb-3 text-emerald-950 border-l-2 border-amber-400 pl-2">
                        {sec.title}
                      </h3>
                      <div className="text-slate-600 pl-2.5">
                        {sec.content}
                      </div>
                    </div>
                  ))
                )}

                {activeTab === "privacy" && filteredPrivacySections.length === 0 && (
                  <div className="p-12 text-center text-slate-400">
                    <Search size={28} className="mx-auto mb-2 text-slate-300" />
                    <p className="italic font-medium">No privacy sections matching &quot;{searchQuery}&quot; found.</p>
                    <button onClick={() => setSearchQuery("")} className="text-xs text-emerald-800 font-bold mt-2 hover:underline">Clear Search Filter</button>
                  </div>
                )}
                {activeTab === "terms" && filteredTermsSections.length === 0 && (
                  <div className="p-12 text-center text-slate-400">
                    <Search size={28} className="mx-auto mb-2 text-slate-300" />
                    <p className="italic font-medium">No Terms of Use sections matching &quot;{searchQuery}&quot; found.</p>
                    <button onClick={() => setSearchQuery("")} className="text-xs text-emerald-800 font-bold mt-2 hover:underline">Clear Search Filter</button>
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* BOTTOM REGULATORY SHIELD FOOTER */}
          <div className="bg-slate-50 border-t border-slate-150 px-6 py-3 flex flex-col sm:flex-row justify-between items-center gap-3 text-[10px] text-slate-500 font-sans">
            <span className="flex items-center gap-1.5 font-medium">
              <Scale size={12} className="text-emerald-800" />
              NyansaIQ Compliance Framework &bull; Republic of Ghana Data Protection Authority Registry
            </span>
            <span className="font-mono text-[9px] bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded font-semibold border border-emerald-200">
              SECURED CORE v2.4
            </span>
          </div>

        </motion.div>

        {/* Hidden Container for high-quality raw printing layout */}
        <div className="hidden">
          <div id="print-privacy-content">
            <h2>1. Introduction</h2>
            <p>NyansaIQ (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;, or &quot;the Platform&quot;) is an AI-powered Education Intelligence Platform designed to help schools manage academic operations, student information, communication, reporting, and educational insights.</p>
            <p>This Privacy Policy explains how NyansaIQ collects, uses, stores, protects, and shares personal information when schools, administrators, teachers, parents, and students use our platform.</p>
            <p>NyansaIQ operates in accordance with the laws of Ghana, including the Data Protection Act, 2012 (Act 843) and other applicable Ghanaian laws relating to electronic services, cybersecurity, and data protection.</p>
            <p>By using NyansaIQ, you acknowledge that you have read and understood this Privacy Policy.</p>
            
            <h2>2. Data Controller</h2>
            <p>The entity responsible for processing personal data through NyansaIQ is:</p>
            <ul>
              <li><strong>Company Name:</strong> NyansaIQ Technologies Ltd.</li>
              <li><strong>Brand:</strong> NyansaIQ</li>
              <li><strong>Address:</strong> 12 Sankara Interchange, Ring Road Central, Accra, Ghana</li>
              <li><strong>Email:</strong> privacy@nyansaiq.com</li>
            </ul>
            <p>Schools using NyansaIQ remain responsible for ensuring that they have lawful authority to provide student, parent, teacher, and staff information to the platform.</p>

            <h2>3. Information We Collect</h2>
            <h3>3.1 School Information</h3>
            <p>We may collect: School name, School registration details, School address, Contact information, School branding materials, Academic calendar information, School settings and configurations.</p>
            
            <h3>3.2 Student Information</h3>
            <p>Schools may provide student information including: Full name, Date of birth, Gender, Student identification numbers, Class information, Academic history, Examination results, Continuous assessment records, Attendance records, Behaviour records, Teacher comments, Learning progress information, Parent or guardian information. Student information is processed only for educational management purposes.</p>

            <h3>3.3 Parent and Guardian Information</h3>
            <p>We may collect: Parent/guardian names, Phone numbers, Email addresses, Relationship to student, Communication records.</p>

            <h3>3.4 Teacher and Staff Information</h3>
            <p>We may collect: Names, Contact information, Employment information provided by the school, Teaching assignments, Attendance records, Performance-related information generated within the platform.</p>

            <h3>3.5 Account Information</h3>
            <p>Users may provide: Username, Password credentials, Profile information, Role permissions.</p>

            <h3>3.6 Technical Information</h3>
            <p>We may automatically collect: IP address, Browser information, Device information, Login timestamps, System activity logs, Security events.</p>

            <h2>4. How We Use Personal Information</h2>
            <p>NyansaIQ uses collected information to: Provide school management services, Manage student records, Generate academic reports, Support communication between schools and parents, Improve educational decision-making, Provide AI-powered academic insights, Detect academic risks, Recommend interventions, Maintain system security, Provide customer support, Improve platform performance.</p>

            <h2>5. Artificial Intelligence Usage</h2>
            <p>NyansaIQ includes artificial intelligence features designed to analyse educational information. AI features may analyse: Academic performance, Attendance patterns, Subject performance trends, Assignment completion, Learning progress, Intervention history. AI may generate: Academic risk levels, Predicted performance insights, Recommended learning interventions, School improvement recommendations.</p>
            <div class="disclaimer">
              <strong>Important AI Limitations:</strong> AI-generated information is intended to support educators and decision-making. AI predictions: Do not replace teachers&apos; professional judgement, Are not guaranteed outcomes, Should not be used as the sole basis for decisions affecting a student&apos;s education. NyansaIQ does not make independent decisions about student promotion, punishment, admission, or exclusion.
            </div>

            <h2>6. Children&apos;s Privacy</h2>
            <p>NyansaIQ processes information relating to students, including minors. Student data is processed: Under the authority of the school, For legitimate educational purposes, With appropriate safeguards. Schools are responsible for ensuring appropriate consent and lawful collection of student information before submitting data to the platform. We do not knowingly collect children&apos;s information for advertising purposes.</p>

            <h2>7. Data Ownership</h2>
            <p>Schools retain ownership of their educational data. NyansaIQ: Does not sell student data, Does not sell school information, Does not use school data for advertising, Does not transfer ownership of school records. Schools may request export of their data subject to verification and applicable agreements.</p>

            <h2>8. Data Sharing</h2>
            <p>NyansaIQ may share information only when necessary: Service Providers (Hosting, Database, Authentication, Analytics, Email, Communications) or Legal Requirements (Ghanaian law, court orders, government regulatory requirements).</p>

            <h2>9. Data Security</h2>
            <p>NyansaIQ implements security measures including: Role-based access control, Authentication controls, Database security policies, Encryption where appropriate, Security monitoring, Audit logging, Access restrictions. Users are responsible for protecting their login credentials.</p>

            <h2>10. Multi-School Data Protection</h2>
            <p>NyansaIQ operates as a multi-tenant platform. Each school environment is logically separated. Users can only access information permitted by their assigned role. Parents can only view their child&apos;s information, teachers can only access permitted academic information, and school administrators manage their own school&apos;s data.</p>

            <h2>11. Cookies and Tracking Technologies</h2>
            <p>NyansaIQ may use cookies and similar technologies to: Maintain user sessions, Improve user experience, Enhance security, Analyse platform performance.</p>

            <h2>12. Data Retention</h2>
            <p>We retain information only for as long as necessary to provide services and comply with legal obligations.</p>

            <h2>13. User Rights Under Ghana Data Protection Law</h2>
            <p>Under Ghana&apos;s Data Protection Act, individuals may have rights including: Access to personal information, Request correction of inaccurate information, Object to certain processing, Request deletion where applicable, Request information about how data is processed. Requests should be submitted to privacy@nyansaiq.com.</p>

            <h2>14. Data Breach Notification</h2>
            <p>If NyansaIQ becomes aware of a security incident affecting personal information, we will investigate and take reasonable steps to: Contain the incident, Protect affected information, Notify relevant parties where required, Implement corrective measures.</p>

            <h2>15. International Data Transfers</h2>
            <p>Where services require international infrastructure providers, information may be processed outside Ghana. NyansaIQ will take reasonable steps to ensure appropriate protection of personal information.</p>

            <h2>16. Policy Updates</h2>
            <p>We may update this Privacy Policy periodically. Changes will be communicated through platform notifications, website announcements, or email.</p>
          </div>

          <div id="print-terms-content">
            <h2>1. Agreement</h2>
            <p>These Terms of Use (&quot;Terms&quot;) govern your access and use of NyansaIQ. By accessing or using NyansaIQ, you agree to these Terms. If you do not agree, you must stop using the platform.</p>

            <h2>2. About NyansaIQ</h2>
            <p>NyansaIQ is an Education Intelligence Platform that provides schools with tools for student management, academic records, attendance tracking, reporting, parent communication, AI-powered educational insights, and school analytics.</p>

            <h2>3. User Accounts</h2>
            <p>Users must: Provide accurate information, Maintain account security, Protect login credentials, Use the platform responsibly. Schools are responsible for managing user permissions.</p>

            <h2>4. School Responsibilities</h2>
            <p>Schools using NyansaIQ agree to: Obtain necessary permissions before uploading personal data, Ensure information submitted is accurate, Protect student confidentiality, Train users appropriately, Manage user access responsibly. Schools remain responsible for educational decisions.</p>

            <h2>5. Acceptable Use</h2>
            <p>Users must not: Attempt unauthorized access, Modify system infrastructure, Upload harmful files, Abuse communication features, Misuse student information, Circumvent security controls. Violation may result in suspension or termination.</p>

            <h2>6. Data Ownership</h2>
            <p>Schools own their educational records. NyansaIQ owns: Platform software, System architecture, Interface designs, AI technology, Documentation, and Branding. No part of NyansaIQ may be copied, reverse engineered, or redistributed without permission.</p>

            <h2>7. Subscription and Billing</h2>
            <p>Some NyansaIQ features may require paid subscriptions. Subscription plans may include: Basic, Premium, Professional, Enterprise. Pricing may change with notice. Payments must be made according to agreed billing terms.</p>

            <h2>8. Refund Policy</h2>
            <p>Refund requests will be considered according to subscription agreements, payment circumstances, and applicable Ghanaian consumer protection requirements.</p>

            <h2>9. AI Features Disclaimer</h2>
            <p>NyansaIQ uses artificial intelligence to provide insights. Users acknowledge: AI results may contain errors, Predictions are estimates, AI does not replace human judgement. Schools must review AI recommendations before taking action.</p>

            <h2>10. Service Availability</h2>
            <p>We aim to maintain reliable service but cannot guarantee continuous availability, zero downtime, or error-free operation. Maintenance, updates, or circumstances outside our control may affect availability.</p>

            <h2>11. Support Services</h2>
            <p>Support may include: Help centre, Documentation, Email support, Technical assistance, and Bug reporting. Support availability depends on the subscription plan.</p>

            <h2>12. Account Suspension and Termination</h2>
            <p>NyansaIQ may suspend accounts where users violate these Terms, create security risks, abuse the platform, or fail to meet payment obligations.</p>

            <h2>13. Limitation of Liability</h2>
            <p>NyansaIQ provides technology tools to assist schools. NyansaIQ is not responsible for educational decisions made by schools, incorrect information uploaded by users, decisions based solely on AI recommendations, or loss caused by unauthorized account access due to user negligence.</p>

            <h2>14. Intellectual Property</h2>
            <p>All NyansaIQ intellectual property remains owned by NyansaIQ or its licensors. Users receive a limited right to use the platform for educational purposes.</p>

            <h2>15. Confidentiality</h2>
            <p>Schools and NyansaIQ agree to protect confidential information obtained through the platform, including student records, operations, and security info.</p>

            <h2>16. Compliance With Ghana Laws</h2>
            <p>These Terms are governed by the laws of the Republic of Ghana, including the Data Protection Act, 2012 (Act 843), Electronic Transactions Act, 2008 (Act 772), and Cybersecurity Act, 2020 (Act 1038).</p>

            <h2>17. Changes To These Terms</h2>
            <p>NyansaIQ may update these Terms periodically. Continued use of the platform after changes means acceptance of updated Terms.</p>

            <h2>18. Contact</h2>
            <p>NyansaIQ Support Team. Email: support@nyansaiq.com. Website: https://nyansaiq.com. Address: 12 Sankara Interchange, Ring Road Central, Accra, Ghana.</p>
          </div>
        </div>

      </div>
    </AnimatePresence>
  );
};
