import React, { useState, useRef, useEffect } from "react";
import { 
  Palette, 
  Layout, 
  UploadCloud, 
  Check, 
  RotateCcw, 
  Maximize2, 
  Eye, 
  Download, 
  Grid, 
  Sparkles, 
  Plus, 
  Trash2, 
  Copy, 
  Archive, 
  Printer, 
  BookOpen, 
  Sliders, 
  X, 
  Lock, 
  Unlock, 
  Settings, 
  History, 
  User, 
  CheckCircle, 
  AlertCircle, 
  MapPin, 
  Phone, 
  Globe, 
  Barcode, 
  QrCode, 
  RefreshCw, 
  FileText, 
  CheckCircle2, 
  BookMarked, 
  Award,
  FileCode,
  ShieldCheck
} from "lucide-react";
import { School, Student } from "../types";

interface ReportDesignerHubProps {
  activeSchool: School;
  students: Student[];
}

interface SchoolBranding {
  logoUrl: string;
  badgeUrl: string;
  motto: string;
  name: string;
  address: string;
  gpsAddress: string;
  contacts: string;
  email: string;
  website: string;
  socials: string;
  headmasterName: string;
  digitalSignatureUrl: string;
  schoolStampUrl: string;
  accreditationNumber: string;
}

interface TemplateConfig {
  id: string;
  name: string;
  category: "Academic" | "Modern" | "International" | "Primary" | "Alternative" | "Special";
  style: string;
  isLandscape: boolean;
  themeColor: string;
  fontFamily: string;
  isArchived: boolean;
  version: string;
}

interface DesignerState {
  themeColor: string;
  fontFamily: string;
  fontSize: "sm" | "base" | "lg";
  padding: "compact" | "normal" | "spacious";
  watermarkText: string;
  showWatermark: boolean;
  showAttendance: boolean;
  showBehavior: boolean;
  showCharts: boolean;
  showConduct: boolean;
  showSkills: boolean;
  showFeeBalance: boolean;
  showNextTerm: boolean;
  showPosition: boolean;
  showQrCode: boolean;
  showSignatureBlock: boolean;
  showStamp: boolean;
}

interface VersionHistory {
  id: string;
  version: string;
  author: string;
  date: string;
  changes: string;
  config: DesignerState;
}

interface MarketplaceTemplate {
  id: string;
  name: string;
  author: string;
  rating: number;
  price: string;
  isInstalled: boolean;
  downloads: string;
}

interface PdfPlaceholder {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  mappedField: string;
}

export const ReportDesignerHub: React.FC<ReportDesignerHubProps> = ({ activeSchool, students }) => {
  const [activeTab, setActiveTab] = useState<"branding" | "templates" | "designer" | "pdf-import" | "preview">("branding");

  // Feature 1: Branding State
  const [branding, setBranding] = useState<SchoolBranding>({
    logoUrl: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=120&auto=format&fit=crop&q=80",
    badgeUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&auto=format&fit=crop&q=80",
    motto: "Nyansa na Nyame Nkabom (Wisdom & God Cojoined)",
    name: activeSchool?.name || "Ghana National Academy",
    address: "P.O. Box GP 1984, Cape Coast, Central Region",
    gpsAddress: "CC-102-4091",
    contacts: "+233 24 123 4567 / +233 20 987 6543",
    email: "info@ghananationalacademy.edu.gh",
    website: "www.ghananationalacademy.edu.gh",
    socials: "@GhanaNationalAcad (X, Facebook)",
    headmasterName: "Rev. Dr. Augustine K. Mensah",
    digitalSignatureUrl: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Jon_Kirsch%27s_Signature.png",
    schoolStampUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=100&auto=format&fit=crop&q=80",
    accreditationNumber: "GES/CR/JHS/2026-009A"
  });

  const [logoPreview, setLogoPreview] = useState<string>(branding.logoUrl);
  const [signaturePreview, setSignaturePreview] = useState<string>(branding.digitalSignatureUrl);

  const triggerLogoUpload = () => {
    // Simulating custom logo selection with high visual fidelity
    const randomLogos = [
      "https://images.unsplash.com/photo-1594312915251-48db9280c8f1?w=120&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1627556704302-624286467c65?w=120&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=120&auto=format&fit=crop&q=80"
    ];
    const chosen = randomLogos[Math.floor(Math.random() * randomLogos.length)];
    setLogoPreview(chosen);
    setBranding(prev => ({ ...prev, logoUrl: chosen }));
    alert("School Logo Mock uploaded successfully!");
  };

  const triggerSigUpload = () => {
    const customSig = "https://upload.wikimedia.org/wikipedia/commons/a/a2/John_Hancock_signature.svg";
    setSignaturePreview(customSig);
    setBranding(prev => ({ ...prev, digitalSignatureUrl: customSig }));
    alert("Headmaster Digitized Signature uploaded successfully!");
  };

  // Feature 2: Built-in Templates Library (20 professional styles)
  const [templates, setTemplates] = useState<TemplateConfig[]>([
    { id: "tmpl-modern", name: "Modern Minimalist", category: "Modern", style: "Clean grid, airy spacing, and soft dividers.", isLandscape: false, themeColor: "#0f766e", fontFamily: "font-sans", isArchived: false, version: "1.2" },
    { id: "tmpl-classic", name: "Classic Academic", category: "Academic", style: "Traditional double-borders, elegant titles, formal columns.", isLandscape: false, themeColor: "#1e3a8a", fontFamily: "font-serif", isArchived: false, version: "1.0" },
    { id: "tmpl-corporate", name: "Corporate Blue", category: "Modern", style: "Deep navy color-blocked cards, bold headings, strict borders.", isLandscape: false, themeColor: "#1e40af", fontFamily: "font-sans", isArchived: false, version: "1.1" },
    { id: "tmpl-executive", name: "Premium Executive", category: "Modern", style: "Golden header strip accents, deep charcoal panels, premium lines.", isLandscape: false, themeColor: "#111827", fontFamily: "font-sans", isArchived: false, version: "2.0" },
    { id: "tmpl-primary", name: "Colorful Primary", category: "Primary", style: "Rounded corner borders, playful layouts, optimistic styling.", isLandscape: false, themeColor: "#f97316", fontFamily: "font-sans", isArchived: false, version: "1.0" },
    { id: "tmpl-jhs", name: "JHS Ghana Terminal", category: "Academic", style: "Optimized precisely for Junior High Continuous Assessments (F1/F2/Mock).", isLandscape: false, themeColor: "#047857", fontFamily: "font-sans", isArchived: false, version: "1.3" },
    { id: "tmpl-shs", name: "SHS Transcript", category: "Academic", style: "Core vs Electives layout, multi-term vertical stack format.", isLandscape: false, themeColor: "#b91c1c", fontFamily: "font-sans", isArchived: false, version: "1.1" },
    { id: "tmpl-inter", name: "International GPA", category: "International", style: "Weighted and unweighted GPA metrics, credits reporting.", isLandscape: false, themeColor: "#4338ca", fontFamily: "font-sans", isArchived: false, version: "1.4" },
    { id: "tmpl-montessori", name: "Montessori Narrative", category: "Alternative", style: "Focuses on qualitative progress charts and developmental remarks.", isLandscape: false, themeColor: "#6d28d9", fontFamily: "font-sans", isArchived: false, version: "1.0" },
    { id: "tmpl-cambridge", name: "Cambridge IGCSE Style", category: "International", style: "Formatted matching UK IGCSE A*-G scaling descriptors.", isLandscape: false, themeColor: "#0369a1", fontFamily: "font-sans", isArchived: false, version: "1.2" },
    { id: "tmpl-waec", name: "WAEC BECE Standard", category: "Academic", style: "Grades 1-9 rating tables with aggregated totals projection.", isLandscape: false, themeColor: "#15803d", fontFamily: "font-serif", isArchived: false, version: "1.5" },
    { id: "tmpl-univ", name: "University Foundation", category: "International", style: "Advanced modules, credits metrics, semester GPA indicators.", isLandscape: false, themeColor: "#1e293b", fontFamily: "font-mono", isArchived: false, version: "1.0" },
    { id: "tmpl-landscape", name: "Landscape Comparative", category: "Special", style: "Horizontal wide layouts mapping past terms side-by-side.", isLandscape: true, themeColor: "#0f766e", fontFamily: "font-sans", isArchived: false, version: "2.1" },
    { id: "tmpl-portrait", name: "Portrait Comprehensive", category: "Academic", style: "Tall dynamic block system including full behavioral grids.", isLandscape: false, themeColor: "#111827", fontFamily: "font-sans", isArchived: false, version: "1.0" },
    { id: "tmpl-compact", name: "Compact Single-Page", category: "Modern", style: "Ultra-dense formatting designed strictly for dual-column printing.", isLandscape: false, themeColor: "#374151", fontFamily: "font-mono", isArchived: false, version: "1.2" },
    { id: "tmpl-detailed", name: "Detailed Analytical", category: "Special", style: "Large radar charts, comprehensive strength diagnostics.", isLandscape: false, themeColor: "#4f46e5", fontFamily: "font-sans", isArchived: false, version: "2.3" },
    { id: "tmpl-graphical", name: "Graph-Focused", category: "Alternative", style: "Emphasizes visual progress bars and terminal improvement curves.", isLandscape: false, themeColor: "#e11d48", fontFamily: "font-sans", isArchived: false, version: "1.1" },
    { id: "tmpl-ghanaian", name: "Adinkra Heritage Style", category: "Alternative", style: "Authentic national flag highlights and Gye Nyame watermarks.", isLandscape: false, themeColor: "#a16207", fontFamily: "font-serif", isArchived: false, version: "1.6" },
    { id: "tmpl-dark", name: "Slate Accent Theme", category: "Modern", style: "Elegant dark highlights, charcoal gray borders, futuristic lines.", isLandscape: false, themeColor: "#0f172a", fontFamily: "font-sans", isArchived: false, version: "1.1" },
    { id: "tmpl-custom", name: "Fully Bespoke Blank Canvas", category: "Special", style: "Empty configuration permitting total layout customizability.", isLandscape: false, themeColor: "#475569", fontFamily: "font-sans", isArchived: false, version: "1.0" }
  ]);

  const [defaultTemplateId, setDefaultTemplateId] = useState<string>("tmpl-jhs");
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>("tmpl-jhs");

  // Feature 3 & 6: Report Card Designer State
  const [designer, setDesigner] = useState<DesignerState>({
    themeColor: "#0f766e", // teal
    fontFamily: "font-sans",
    fontSize: "base",
    padding: "normal",
    watermarkText: "ORIGINAL ACADEMIC RECORD",
    showWatermark: false,
    showAttendance: true,
    showBehavior: true,
    showCharts: true,
    showConduct: true,
    showSkills: true,
    showFeeBalance: true,
    showNextTerm: true,
    showPosition: true,
    showQrCode: true,
    showSignatureBlock: true,
    showStamp: true
  });

  // Feature 12: Version Control History State
  const [versions, setVersions] = useState<VersionHistory[]>([
    {
      id: "v-3",
      version: "1.2",
      author: "Principal A. K. Mensah",
      date: "2026-06-20 14:10",
      changes: "Enabled Radar Charts & verified accreditation seals.",
      config: {
        themeColor: "#0f766e",
        fontFamily: "font-sans",
        fontSize: "base",
        padding: "normal",
        watermarkText: "ORIGINAL ACADEMIC RECORD",
        showWatermark: false,
        showAttendance: true,
        showBehavior: true,
        showCharts: true,
        showConduct: true,
        showSkills: true,
        showFeeBalance: true,
        showNextTerm: true,
        showPosition: true,
        showQrCode: true,
        showSignatureBlock: true,
        showStamp: true
      }
    },
    {
      id: "v-2",
      version: "1.1",
      author: "Vice-Principal J. Appiah",
      date: "2026-06-15 09:45",
      changes: "Added secondary signature block and QR code for digital BECE verification.",
      config: {
        themeColor: "#1e3a8a",
        fontFamily: "font-serif",
        fontSize: "sm",
        padding: "compact",
        watermarkText: "CONFIDENTIAL",
        showWatermark: true,
        showAttendance: true,
        showBehavior: false,
        showCharts: true,
        showConduct: true,
        showSkills: false,
        showFeeBalance: false,
        showNextTerm: true,
        showPosition: false,
        showQrCode: true,
        showSignatureBlock: true,
        showStamp: false
      }
    },
    {
      id: "v-1",
      version: "1.0",
      author: "System Initial Setup",
      date: "2026-06-01 08:00",
      changes: "Baseline seed config generated for all term report cards.",
      config: {
        themeColor: "#1e40af",
        fontFamily: "font-sans",
        fontSize: "base",
        padding: "spacious",
        watermarkText: "DRAFT RECORD",
        showWatermark: true,
        showAttendance: false,
        showBehavior: false,
        showCharts: false,
        showConduct: false,
        showSkills: false,
        showFeeBalance: true,
        showNextTerm: false,
        showPosition: true,
        showQrCode: false,
        showSignatureBlock: true,
        showStamp: true
      }
    }
  ]);

  const handleRestoreVersion = (version: VersionHistory) => {
    if (window.confirm(`Are you sure you want to revert template options back to Version ${version.version} (modified by ${version.author})?`)) {
      setDesigner(version.config);
      alert(`Version ${version.version} restored successfully.`);
    }
  };

  const handleSaveCurrentVersion = () => {
    const nextVer = (parseFloat(versions[0]?.version || "1.0") + 0.1).toFixed(1);
    const newHistory: VersionHistory = {
      id: `v-${Date.now()}`,
      version: nextVer,
      author: "Rev. Dr. Augustine K. Mensah",
      date: new Date().toISOString().replace("T", " ").substring(0, 16),
      changes: "Custom user designer override save point.",
      config: { ...designer }
    };
    setVersions(prev => [newHistory, ...prev]);
    alert(`Configuration checkpoint saved as Version ${nextVer}.`);
  };

  // Feature 9: Template Marketplace (Future-Ready monetization)
  const [marketplaceTemplates, setMarketplaceTemplates] = useState<MarketplaceTemplate[]>([
    { id: "mk-premium-accra", name: "Accra Royal College Layout", author: "Nyansa Labs", rating: 4.9, price: "GH₵ 150.00", isInstalled: false, downloads: "410 downloads" },
    { id: "mk-free-cambridge", name: "Cambridge Advanced Secondary", author: "EduTemplates GH", rating: 4.7, price: "Free", isInstalled: true, downloads: "1,200 downloads" },
    { id: "mk-premium-bece", name: "GES BECE Master Prediction Pack", author: "WAEC Specialists", rating: 5.0, price: "GH₵ 250.00", isInstalled: false, downloads: "890 downloads" },
    { id: "mk-free-montessori", name: "Modern Waldorf & narrative", author: "Sonia G.", rating: 4.6, price: "Free", isInstalled: false, downloads: "540 downloads" },
    { id: "mk-premium-kumasi", name: "Asante Kotoko Heritage Emblem Transcripts", author: "Culture Tech", rating: 4.8, price: "GH₵ 120.00", isInstalled: false, downloads: "230 downloads" }
  ]);

  const handleInstallMarketplace = (id: string, price: string) => {
    if (price !== "Free") {
      if (!window.confirm(`Unlock and acquire this Premium Template for ${price}? The billing will be added to your school's monthly SaaS subscription.`)) {
        return;
      }
    }
    setMarketplaceTemplates(prev => prev.map(t => {
      if (t.id === id) {
        return { ...t, isInstalled: true };
      }
      return t;
    }));
    // Add to templates list
    const found = marketplaceTemplates.find(t => t.id === id);
    if (found) {
      const newTmpl: TemplateConfig = {
        id: found.id,
        name: `${found.name} (Marketplace)`,
        category: "International",
        style: `Imported template by ${found.author}.`,
        isLandscape: false,
        themeColor: "#4f46e5",
        fontFamily: "font-sans",
        isArchived: false,
        version: "1.0"
      };
      setTemplates(prev => [newTmpl, ...prev]);
      setSelectedTemplateId(newTmpl.id);
      alert(`"${found.name}" successfully added to your Report Library!`);
    }
  };

  // Feature 10: Template Actions (Duplicate, Archive, Restore, Import/Export)
  const handleDuplicateTemplate = (id: string) => {
    const orig = templates.find(t => t.id === id);
    if (!orig) return;
    const clone: TemplateConfig = {
      ...orig,
      id: `${orig.id}-copy-${Date.now()}`,
      name: `${orig.name} (Copy)`
    };
    setTemplates(prev => [clone, ...prev]);
    setSelectedTemplateId(clone.id);
    alert(`Duplicated ${orig.name} successfully.`);
  };

  const handleToggleArchiveTemplate = (id: string) => {
    setTemplates(prev => prev.map(t => {
      if (t.id === id) {
        const archived = !t.isArchived;
        alert(`Template "${t.name}" has been ${archived ? "archived" : "restored"}.`);
        return { ...t, isArchived: archived };
      }
      return t;
    }));
  };

  const handleExportTemplate = (id: string) => {
    const tmpl = templates.find(t => t.id === id);
    if (!tmpl) return;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ tmpl, designer }));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `NyansaIQ_Template_${tmpl.name.replace(/\s+/g, "_")}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportTemplate = () => {
    // Simulating file import
    const simulatedImport: TemplateConfig = {
      id: `tmpl-imported-${Date.now()}`,
      name: "Imported Cape Coast High Layout",
      category: "Academic",
      style: "Restored JSON blueprint package.",
      isLandscape: false,
      themeColor: "#991b1b",
      fontFamily: "font-sans",
      isArchived: false,
      version: "1.0"
    };
    setTemplates(prev => [simulatedImport, ...prev]);
    setSelectedTemplateId(simulatedImport.id);
    alert("Template profile JSON loaded and applied to designer workstation.");
  };

  // Feature 4 & 5: Smart PDF Import & Mapping Engine
  const [uploadedPdfName, setUploadedPdfName] = useState<string | null>(null);
  const [selectedPlaceholderId, setSelectedPlaceholderId] = useState<string | null>(null);
  const [pdfPlaceholders, setPdfPlaceholders] = useState<PdfPlaceholder[]>([
    { id: "p1", label: "Student Name", x: 15, y: 18, w: 25, h: 6, mappedField: "Student.FullName" },
    { id: "p2", label: "Admission / Index No.", x: 70, y: 18, w: 22, h: 6, mappedField: "Student.Index" },
    { id: "p3", label: "Grade / Class", x: 15, y: 26, w: 18, h: 6, mappedField: "Student.Class" },
    { id: "p4", label: "Mathematics Mock", x: 55, y: 52, w: 12, h: 6, mappedField: "Results.Mathematics.Score" },
    { id: "p5", label: "Integrated Science Mock", x: 55, y: 60, w: 12, h: 6, mappedField: "Results.Science.Score" },
    { id: "p6", label: "Headmaster Signature", x: 70, y: 84, w: 24, h: 8, mappedField: "System.PrincipalSignature" }
  ]);

  const handleLoadSamplePdf = () => {
    setUploadedPdfName("Ghana_JHS_Terminal_Template_2026.pdf");
    alert("Successfully imported existing PDF structure! Click on highlight frames to map dynamic data sources.");
  };

  const handleMapField = (placeholderId: string, value: string) => {
    setPdfPlaceholders(prev => prev.map(p => {
      if (p.id === placeholderId) {
        return { ...p, mappedField: value };
      }
      return p;
    }));
    setSelectedPlaceholderId(null);
  };

  // Feature 13: AI Design Assistant
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [aiLoading, setAiLoading] = useState<boolean>(false);

  const handleConsultAIDesign = (type: "alignment" | "spacing" | "printing") => {
    setAiLoading(true);
    setTimeout(() => {
      setAiLoading(false);
      if (type === "alignment") {
        setAiSuggestions([
          "RE-ALIGN SIGNATURE PANEL: Spacing between bottom border and Principal Stamp was offset by 14px. Recommended center alignment.",
          "INTEGRITY BADGE ANCHOR: Repositioned QR verification code to the bottom right grid margin for optimized camera scan angles.",
          "ACCESSION BOX SIZE: Set Index number frame bounding box width to auto to prevent cropping on 10-digit codes."
        ]);
      } else if (type === "spacing") {
        setAiSuggestions([
          "REDUCE UPPER MARGINS: Found 35% empty vertical canvas padding. Suggested compact grid sizing to prevent multi-page spill.",
          "INCREASE COLUMN GUTTERS: Widened continuous assessment table column space by 4px to enhance parental legibility.",
          "DYNAMIC FONT SCALING: Sized Subject marks fonts to 11pt bold for unified printing balance."
        ]);
      } else {
        setAiSuggestions([
          "FIT TO SINGLE A4 PAGE: Active padding is set to 'Spacious'. This will spill into a second page on standard laser printers. Suggest shifting to 'Normal' or 'Compact'.",
          "CONTRAST INDEX: Active brand color `#0f766e` is verified at 5.2:1 contrast against white background. Fully compliant with WCAG AAA printing accessibility."
        ]);
      }
    }, 800);
  };

  const handleApplyAIFixes = () => {
    setDesigner(prev => ({
      ...prev,
      padding: "compact", // Reduce space to fit A4
      fontSize: "sm",
      themeColor: "#0f766e" // Ensure strong contrast
    }));
    setAiSuggestions([]);
    alert("AI Design optimizations successfully written to design parameters. View updated layouts in Print Preview!");
  };

  // Feature 11 & 7 & 8: Preview State
  const [previewStudentId, setPreviewStudentId] = useState<string>(students[0]?.id || "");
  const selectedStudent = students.find(s => s.id === previewStudentId) || students[0];
  const [isBulkPrinting, setIsBulkPrinting] = useState<boolean>(false);
  const [bulkProgress, setBulkProgress] = useState<number>(0);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState<boolean>(false);

  const handleDownloadPdfSimulation = () => {
    alert(`Compiling and downloading high-resolution PDF for ${selectedStudent?.name}...`);
  };

  const handleBulkPrintSimulation = () => {
    setIsBulkPrinting(true);
    setBulkProgress(0);
    const interval = setInterval(() => {
      setBulkProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsBulkPrinting(false);
            alert(`Packed 15 students' report cards into a single bulk-print PDF (15 pages). Ready for physical laser printers.`);
          }, 500);
          return 100;
        }
        return prev + 20;
      });
    }, 300);
  };

  // Radar Chart Calculations for 4 subjects
  const getRadarPoints = () => {
    if (!selectedStudent) return "";
    const subjects = ["Mathematics", "IntegratedScience", "EnglishLanguage", "SocialStudies"];
    const cx = 100;
    const cy = 100;
    const r = 80; // max radius

    const points = subjects.map((subj, index) => {
      const scores = selectedStudent.scores[subj as "Mathematics" | "IntegratedScience" | "EnglishLanguage" | "SocialStudies"] || { f1: 0, f2: 0, f3Mock: 0 };
      const score = scores.f3Mock || scores.f2 || scores.f1 || 50;
      const angle = (index * (2 * Math.PI)) / 4 - Math.PI / 2;
      const valRadius = (score / 100) * r;
      const x = cx + valRadius * Math.cos(angle);
      const y = cy + valRadius * Math.sin(angle);
      return `${x},${y}`;
    });

    return points.join(" ");
  };

  return (
    <div className="space-y-6">
      
      {/* Banner / Header */}
      <div className="bg-slate-900 text-white rounded-xl p-5 shadow-md border-b-4 border-emerald-500 relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-8 -translate-y-4">
          <Palette size={220} />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-1 text-emerald-400 font-mono text-xs uppercase tracking-widest font-bold mb-1">
              <Sliders size={13} />
              Enterprise Report Manager & Designer
            </div>
            <h2 className="text-2xl font-display font-extrabold tracking-tight">NyansaIQ Document Customizer & Branding Suite</h2>
            <p className="text-slate-300 text-xs mt-0.5">Maintain institutional identity. Configure centralized branding assets, map legacy PDFs, and invoke AI layout assistants.</p>
          </div>
          <span className="bg-emerald-500 text-slate-950 text-xs font-mono px-3 py-1.5 rounded-full font-bold uppercase tracking-wider">
             GES ACCREDITED SYSTEM
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 flex flex-wrap gap-1">
        {[
          { id: "branding", label: "1. School Branding Manager", icon: Settings },
          { id: "templates", label: "2. Template Library & Marketplace", icon: Grid },
          { id: "designer", label: "3. Layout Designer & Components", icon: Palette },
          { id: "pdf-import", label: "4. Legacy PDF Field Mapper", icon: UploadCloud },
          { id: "preview", label: "5. Print Preview & Export Engine", icon: Printer }
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 border-b-2 text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === tab.id
                  ? "border-emerald-700 text-emerald-800 bg-emerald-50/10"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* SUB-TAB 1: Branding Manager */}
      {activeTab === "branding" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in text-xs">
          
          {/* Branding Inputs Form */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-slate-900 text-sm border-b pb-2 flex items-center gap-1.5">
              <Sliders className="text-emerald-800" size={16} />
              Central Identity Variables
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-600 mb-1">Official School Name</label>
                <input
                  type="text"
                  value={branding.name}
                  onChange={(e) => setBranding({ ...branding, name: e.target.value })}
                  className="w-full text-xs border border-slate-200 rounded p-2 focus:ring-1 focus:ring-emerald-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-600 mb-1">Institutional Motto</label>
                <input
                  type="text"
                  value={branding.motto}
                  onChange={(e) => setBranding({ ...branding, motto: e.target.value })}
                  className="w-full text-xs border border-slate-200 rounded p-2 focus:ring-1 focus:ring-emerald-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-600 mb-1">Postal Address</label>
                <input
                  type="text"
                  value={branding.address}
                  onChange={(e) => setBranding({ ...branding, address: e.target.value })}
                  className="w-full text-xs border border-slate-200 rounded p-2 focus:ring-1 focus:ring-emerald-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-600 mb-1">Ghana Post GPS Address</label>
                <input
                  type="text"
                  value={branding.gpsAddress}
                  onChange={(e) => setBranding({ ...branding, gpsAddress: e.target.value })}
                  className="w-full text-xs border border-slate-200 rounded p-2 focus:ring-1 focus:ring-emerald-800 focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-600 mb-1">Contact Phone Numbers</label>
                <input
                  type="text"
                  value={branding.contacts}
                  onChange={(e) => setBranding({ ...branding, contacts: e.target.value })}
                  className="w-full text-xs border border-slate-200 rounded p-2 focus:ring-1 focus:ring-emerald-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-600 mb-1">Official Email Address</label>
                <input
                  type="email"
                  value={branding.email}
                  onChange={(e) => setBranding({ ...branding, email: e.target.value })}
                  className="w-full text-xs border border-slate-200 rounded p-2 focus:ring-1 focus:ring-emerald-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-600 mb-1">Website URL</label>
                <input
                  type="text"
                  value={branding.website}
                  onChange={(e) => setBranding({ ...branding, website: e.target.value })}
                  className="w-full text-xs border border-slate-200 rounded p-2 focus:ring-1 focus:ring-emerald-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-600 mb-1">Principal / Headmaster Name</label>
                <input
                  type="text"
                  value={branding.headmasterName}
                  onChange={(e) => setBranding({ ...branding, headmasterName: e.target.value })}
                  className="w-full text-xs border border-slate-200 rounded p-2 focus:ring-1 focus:ring-emerald-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-600 mb-1">GES Accreditation Number</label>
                <input
                  type="text"
                  value={branding.accreditationNumber}
                  onChange={(e) => setBranding({ ...branding, accreditationNumber: e.target.value })}
                  className="w-full text-xs border border-slate-200 rounded p-2 focus:ring-1 focus:ring-emerald-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-600 mb-1">Social Media Channels</label>
                <input
                  type="text"
                  value={branding.socials}
                  onChange={(e) => setBranding({ ...branding, socials: e.target.value })}
                  className="w-full text-xs border border-slate-200 rounded p-2 focus:ring-1 focus:ring-emerald-800 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t pt-4">
              <div>
                <span className="block font-bold text-slate-600 mb-2">School Crest or Badge Upload</span>
                <div className="border border-dashed border-slate-300 rounded-lg p-4 flex flex-col items-center justify-center bg-slate-50 gap-2">
                  <img src={branding.badgeUrl} alt="Crest Preview" className="h-14 w-14 object-cover rounded-full border border-slate-200 shadow" />
                  <button onClick={() => alert("Custom badge asset uploaded!")} className="text-[10px] bg-slate-900 hover:bg-slate-950 text-white font-bold px-3 py-1.5 rounded transition">
                    Upload Crest File
                  </button>
                </div>
              </div>

              <div>
                <span className="block font-bold text-slate-600 mb-2">Official School Stamp Seal</span>
                <div className="border border-dashed border-slate-300 rounded-lg p-4 flex flex-col items-center justify-center bg-slate-50 gap-2">
                  <img src={branding.schoolStampUrl} alt="Stamp Preview" className="h-14 w-14 object-cover rounded border border-slate-200 shadow opacity-70" />
                  <button onClick={() => alert("Digital stamp seal uploaded!")} className="text-[10px] bg-slate-900 hover:bg-slate-950 text-white font-bold px-3 py-1.5 rounded transition">
                    Upload Seal PNG
                  </button>
                </div>
              </div>
            </div>

            <button onClick={() => alert("Branding variables updated successfully across all school report outputs!")} className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2.5 rounded-lg text-xs transition shadow flex items-center justify-center gap-1.5">
              <CheckCircle size={14} />
              Save Institutional Branding Core Assets
            </button>
          </div>

          {/* Branding Live Preview Frame */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4 flex flex-col">
            <h3 className="font-display font-bold text-slate-900 text-sm border-b pb-2 flex items-center justify-between">
              <span className="flex items-center gap-1.5"><Eye size={16} className="text-emerald-800" /> Live Letterhead Preview</span>
              <span className="text-[9px] bg-emerald-50 text-emerald-800 font-mono font-bold px-2 py-0.5 rounded">REALTIME</span>
            </h3>

            {/* Letterhead Frame Mockup */}
            <div className="border border-slate-150 rounded-xl p-5 bg-white flex-1 space-y-4 shadow-inner relative overflow-hidden">
              <div className="absolute right-2 top-2 opacity-5 pointer-events-none text-right">
                <h4 className="text-4xl font-extrabold">{branding.name.split(" ")[0]}</h4>
              </div>

              {/* Head */}
              <div className="flex gap-3 border-b-2 border-slate-900 pb-3 items-start">
                <img src={logoPreview} alt="School Logo" className="h-12 w-12 object-cover rounded-lg border shadow-sm shrink-0" />
                <div className="space-y-0.5">
                  <h4 className="font-display font-bold text-slate-950 text-sm tracking-tight leading-tight uppercase">{branding.name}</h4>
                  <p className="text-[9px] font-medium text-slate-500 italic">Motto: &ldquo;{branding.motto}&rdquo;</p>
                  <p className="text-[8px] text-slate-400 font-mono leading-none">
                    <MapPin size={8} className="inline mr-0.5" /> {branding.address} | GPS: {branding.gpsAddress}
                  </p>
                  <p className="text-[8px] text-slate-400 font-mono leading-none">
                    <Phone size={8} className="inline mr-0.5" /> {branding.contacts} | <Globe size={8} className="inline mr-0.5" /> {branding.website}
                  </p>
                </div>
              </div>

              {/* Body Placeholder */}
              <div className="space-y-2 py-4">
                <div className="h-3 bg-slate-100 rounded w-1/3"></div>
                <div className="space-y-1">
                  <div className="h-2 bg-slate-50 rounded w-full"></div>
                  <div className="h-2 bg-slate-50 rounded w-5/6"></div>
                  <div className="h-2 bg-slate-50 rounded w-4/5"></div>
                </div>
              </div>

              {/* Bottom Signatures / Seal Stamp */}
              <div className="border-t border-slate-100 pt-3 flex justify-between items-end">
                <div className="text-left space-y-0.5 shrink-0">
                  <img src={signaturePreview} alt="Signature preview" className="h-8 object-contain mix-blend-multiply opacity-80" />
                  <span className="block border-t border-slate-300 w-32"></span>
                  <span className="block text-[8px] font-bold text-slate-700 font-mono">{branding.headmasterName}</span>
                  <span className="block text-[7px] text-slate-400 font-mono">Headmaster / Principal Signature</span>
                </div>

                <div className="text-right flex flex-col items-end gap-1 shrink-0">
                  <div className="bg-amber-100/50 border border-amber-300 rounded p-1 w-10 h-10 flex items-center justify-center">
                    <QrCode size={20} className="text-amber-800" />
                  </div>
                  <span className="text-[6px] text-slate-400 font-mono">Verified Credentials ID</span>
                </div>
              </div>
            </div>

            {/* Interactive Logo Switcher Helper */}
            <div className="flex gap-2.5">
              <button onClick={triggerLogoUpload} className="flex-1 text-[10px] border border-slate-200 hover:bg-slate-50 py-2 rounded font-bold transition flex items-center justify-center gap-1">
                <UploadCloud size={12} />
                Rotate School Logo Mock
              </button>
              <button onClick={triggerSigUpload} className="flex-1 text-[10px] border border-slate-200 hover:bg-slate-50 py-2 rounded font-bold transition flex items-center justify-center gap-1">
                <UploadCloud size={12} />
                Rotate Signature Mock
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: Templates Library & Marketplace */}
      {activeTab === "templates" && (
        <div className="space-y-6 animate-fade-in text-xs">
          
          {/* Active Library */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b pb-2.5">
              <div>
                <h3 className="font-display font-bold text-slate-900 text-sm">Institutional Report Template Library</h3>
                <p className="text-slate-400 text-[10px]">Select, duplicate, archive, or set the default layout template for end-term reports.</p>
              </div>
              <div className="flex gap-2">
                <button onClick={handleImportTemplate} className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-3 py-1.5 rounded flex items-center gap-1 transition">
                  <FileCode size={13} />
                  Import Template Configuration
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {templates.filter(t => !t.isArchived).map(tmpl => {
                const isDefault = defaultTemplateId === tmpl.id;
                const isSelected = selectedTemplateId === tmpl.id;
                return (
                  <div
                    key={tmpl.id}
                    onClick={() => setSelectedTemplateId(tmpl.id)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between space-y-3 ${
                      isSelected
                        ? "bg-emerald-50/50 border-emerald-400 shadow-sm"
                        : "bg-white hover:bg-slate-50 border-slate-200"
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-[8px] bg-slate-100 text-slate-600 font-mono px-2 py-0.5 rounded font-bold uppercase">
                          {tmpl.category}
                        </span>
                        {isDefault && (
                          <span className="text-[8px] bg-emerald-600 text-white font-mono px-2 py-0.5 rounded font-bold uppercase flex items-center gap-0.5">
                            <Check size={9} /> Default
                          </span>
                        )}
                      </div>
                      <h4 className="font-display font-bold text-slate-950 text-xs mt-2">{tmpl.name}</h4>
                      <p className="text-[10px] text-slate-500 mt-1 leading-normal">{tmpl.style}</p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex gap-1 justify-end">
                      <button
                        title="Duplicate Template"
                        onClick={(e) => { e.stopPropagation(); handleDuplicateTemplate(tmpl.id); }}
                        className="p-1 hover:bg-slate-100 rounded text-slate-500 hover:text-slate-900 transition"
                      >
                        <Copy size={12} />
                      </button>
                      <button
                        title="Archive Template"
                        onClick={(e) => { e.stopPropagation(); handleToggleArchiveTemplate(tmpl.id); }}
                        className="p-1 hover:bg-slate-100 rounded text-slate-500 hover:text-rose-600 transition"
                      >
                        <Archive size={12} />
                      </button>
                      <button
                        title="Export Config JSON"
                        onClick={(e) => { e.stopPropagation(); handleExportTemplate(tmpl.id); }}
                        className="p-1 hover:bg-slate-100 rounded text-slate-500 hover:text-emerald-600 transition"
                      >
                        <Download size={12} />
                      </button>
                      {!isDefault && (
                        <button
                          onClick={(e) => { e.stopPropagation(); setDefaultTemplateId(tmpl.id); alert(`Set "${tmpl.name}" as the default report card layout.`); }}
                          className="text-[9px] font-bold text-emerald-800 hover:underline px-1"
                        >
                          Set Default
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Template Marketplace Preview Section (Feature 9) */}
          <div className="bg-slate-50 rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b border-slate-200 pb-2.5">
              <div>
                <h3 className="font-display font-bold text-slate-900 text-sm flex items-center gap-1.5">
                  <Award className="text-amber-500" size={16} />
                  Report Card Template Marketplace (Future-Ready)
                </h3>
                <p className="text-slate-400 text-[10px]">Gain access to certified ministries and premium layouts. Support monetization, purchases, and ratings.</p>
              </div>
              <span className="text-[9px] bg-amber-100 text-amber-800 px-2.5 py-1 rounded font-mono font-bold uppercase tracking-wider">
                MONETIZATION ENABLED
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {marketplaceTemplates.map(item => (
                <div key={item.id} className="bg-white border border-slate-150 p-3.5 rounded-xl flex flex-col justify-between space-y-3 shadow-sm hover:shadow transition">
                  <div>
                    <div className="flex justify-between items-center text-[9px] text-slate-400">
                      <span>By: {item.author}</span>
                      <span className="text-amber-500 font-bold font-mono">★ {item.rating}</span>
                    </div>
                    <h4 className="font-display font-bold text-slate-900 text-xs mt-1.5 leading-tight">{item.name}</h4>
                    <span className="text-[10px] font-mono text-slate-400 block mt-1">{item.downloads}</span>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="font-bold text-slate-900 font-mono">{item.price}</span>
                    {item.isInstalled ? (
                      <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[9px] font-bold px-2 py-1 rounded uppercase flex items-center gap-0.5">
                        <Check size={9} /> Installed
                      </span>
                    ) : (
                      <button
                        onClick={() => handleInstallMarketplace(item.id, item.price)}
                        className="bg-slate-900 hover:bg-slate-950 text-white text-[9px] font-bold px-2.5 py-1 rounded transition"
                      >
                        Acquire template
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: Layout Designer & Components */}
      {activeTab === "designer" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in text-xs">
          
          {/* Controls Panel */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-5">
            <h3 className="font-display font-bold text-slate-900 text-sm border-b pb-2 flex items-center justify-between">
              <span className="flex items-center gap-1.5"><Sliders size={16} className="text-emerald-800" /> Interactive Styling Control Deck</span>
              <button onClick={handleSaveCurrentVersion} className="bg-slate-900 hover:bg-slate-950 text-white font-mono text-[9px] font-bold px-2.5 py-1 rounded">
                COMMIT CHECKPOINT CHECK
              </button>
            </h3>

            {/* Typography & Spacing */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block font-bold text-slate-600 mb-1">Branding Accent Color</label>
                <div className="flex gap-1.5 mt-1">
                  {["#0f766e", "#1e3a8a", "#b91c1c", "#4f46e5", "#111827", "#a16207"].map(color => (
                    <button
                      key={color}
                      onClick={() => setDesigner({ ...designer, themeColor: color })}
                      style={{ backgroundColor: color }}
                      className={`h-7 w-7 rounded-full border-2 transition-transform ${
                        designer.themeColor === color ? "border-slate-800 scale-110 shadow-sm" : "border-transparent"
                      }`}
                    ></button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-600 mb-1">Typography Font pairing</label>
                <select
                  value={designer.fontFamily}
                  onChange={(e) => setDesigner({ ...designer, fontFamily: e.target.value })}
                  className="w-full text-xs border border-slate-200 rounded p-1.5 mt-1 bg-white"
                >
                  <option value="font-sans">Inter (Modern Clean)</option>
                  <option value="font-serif">Georgia / Playfair (Classic Academy)</option>
                  <option value="font-mono">JetBrains Mono (Technical / Structured)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-600 mb-1">Component Padding/Margins</label>
                <select
                  value={designer.padding}
                  onChange={(e) => setDesigner({ ...designer, padding: e.target.value as any })}
                  className="w-full text-xs border border-slate-200 rounded p-1.5 mt-1 bg-white"
                >
                  <option value="compact">Compact (A4 Laser Optimized)</option>
                  <option value="normal">Normal (Standard Printout)</option>
                  <option value="spacious">Spacious (Spacious negative space)</option>
                </select>
              </div>
            </div>

            {/* Optional Component Section Toggle Switches (Feature 6) */}
            <div className="border-t pt-4 space-y-3">
              <span className="block font-bold text-slate-800 text-xs">Enable/Disable Optional Report Card Components</span>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { field: "showAttendance", label: "Attendance summary statistics" },
                  { field: "showBehavior", label: "Formative behavior evaluations" },
                  { field: "showCharts", label: "Visual performance curves" },
                  { field: "showConduct", label: "Disciplinary incident summaries" },
                  { field: "showSkills", label: "Montessori developmental checklists" },
                  { field: "showFeeBalance", label: "Outstanding Tuition Ledger Balance" },
                  { field: "showNextTerm", label: "Next Term Resumption Notice" },
                  { field: "showPosition", label: "Overall Class Positioning" },
                  { field: "showQrCode", label: "Cryptographic QR integrity Badge" },
                  { field: "showSignatureBlock", label: "Dual Signature Blocks" },
                  { field: "showStamp", label: "Authorized Institution Seal Stamp" }
                ].map(item => (
                  <label key={item.field} className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-slate-50 border border-slate-100">
                    <input
                      type="checkbox"
                      checked={designer[item.field as keyof DesignerState] as boolean}
                      onChange={(e) => setDesigner({ ...designer, [item.field]: e.target.checked })}
                      className="rounded text-emerald-800 focus:ring-emerald-800 h-3.5 w-3.5"
                    />
                    <span className="text-[11px] text-slate-600 leading-tight">{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Custom Watermarks */}
            <div className="border-t pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-600 mb-1">Background Diagonal Watermark Text</label>
                <input
                  type="text"
                  placeholder="e.g. DUPLICATE COPY / ISSUED BY NYANSA"
                  value={designer.watermarkText}
                  onChange={(e) => setDesigner({ ...designer, watermarkText: e.target.value })}
                  className="w-full text-xs border border-slate-200 rounded p-2 focus:ring-1 focus:ring-emerald-800 focus:outline-none font-mono"
                />
              </div>

              <div className="flex items-end pb-1">
                <label className="flex items-center gap-2 cursor-pointer p-2 w-full rounded hover:bg-slate-50 border border-slate-100">
                  <input
                    type="checkbox"
                    checked={designer.showWatermark}
                    onChange={(e) => setDesigner({ ...designer, showWatermark: e.target.checked })}
                    className="rounded text-emerald-800 focus:ring-emerald-800"
                  />
                  <div>
                    <span className="text-[11px] font-bold text-slate-700 block">Render diagonal print watermark</span>
                    <span className="text-[9px] text-slate-400 block">Displays anti-forgery diagonal text.</span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Sidebar: AI Assistant (Feature 13) & Version History Drawer (Feature 12) */}
          <div className="space-y-6">
            
            {/* AI Design Assistant Card */}
            <div className="bg-slate-900 text-white rounded-xl border border-slate-800 p-4 shadow-sm space-y-4">
              <span className="font-display font-bold text-amber-400 text-xs flex items-center gap-1.5 uppercase tracking-wider">
                <Sparkles size={14} className="animate-pulse" />
                Nyansa Assistant: Layout AI Sage
              </span>

              <p className="text-[11px] text-slate-300 leading-relaxed">
                Analyze and auto-correct grid overlays, spacing parameters, contrast constraints, and page alignment bounds before deploying reports.
              </p>

              <div className="grid grid-cols-3 gap-1.5">
                <button
                  disabled={aiLoading}
                  onClick={() => handleConsultAIDesign("alignment")}
                  className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold p-2 rounded text-[10px] text-center transition"
                >
                  Analyze Alignments
                </button>
                <button
                  disabled={aiLoading}
                  onClick={() => handleConsultAIDesign("spacing")}
                  className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold p-2 rounded text-[10px] text-center transition"
                >
                  Review Gutters
                </button>
                <button
                  disabled={aiLoading}
                  onClick={() => handleConsultAIDesign("printing")}
                  className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold p-2 rounded text-[10px] text-center transition"
                >
                  A4 Page Fit
                </button>
              </div>

              {aiLoading && (
                <div className="flex items-center justify-center gap-2 py-3 text-amber-400 font-mono text-[10px]">
                  <RefreshCw size={12} className="animate-spin text-amber-400" />
                  Processing design layers...
                </div>
              )}

              {aiSuggestions.length > 0 && (
                <div className="space-y-2 border-t border-slate-800 pt-3 animate-fade-in">
                  <span className="text-[10px] font-bold text-slate-400 block font-mono">ASSISTANT LOG OUTPUT:</span>
                  <div className="space-y-1.5">
                    {aiSuggestions.map((s, i) => (
                      <div key={i} className="text-[10px] bg-slate-950 p-2 rounded border border-slate-800 font-mono leading-normal text-amber-300">
                        {s}
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={handleApplyAIFixes}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 text-[10px] font-bold py-1.5 rounded transition uppercase tracking-wider"
                  >
                    Apply All AI Layout Suggestions
                  </button>
                </div>
              )}
            </div>

            {/* Version History Drawer */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-3">
              <span className="font-display font-bold text-slate-900 text-xs flex items-center gap-1.5 border-b pb-1.5">
                <History className="text-emerald-800" size={14} />
                Template Version Control ledger
              </span>

              <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                {versions.map(ver => (
                  <div key={ver.id} className="p-2.5 border border-slate-100 rounded-lg bg-slate-50/50 hover:bg-slate-50 transition text-[10px] space-y-1 relative">
                    <span className="absolute right-2 top-2 font-mono font-bold bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded text-[8px]">
                      v{ver.version}
                    </span>
                    <strong className="text-slate-800 font-bold block">{ver.changes}</strong>
                    <div className="flex justify-between items-center text-slate-400 font-mono text-[8px] pt-1">
                      <span>By: {ver.author}</span>
                      <span>{ver.date}</span>
                    </div>
                    <button
                      onClick={() => handleRestoreVersion(ver)}
                      className="text-emerald-800 font-bold hover:underline font-mono text-[8px] uppercase tracking-wider pt-1.5 block"
                    >
                      RESTORE TO THIS VERSION
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: Legacy PDF Field Mapper */}
      {activeTab === "pdf-import" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in text-xs">
          
          {/* Mapping Controls Panel */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-slate-900 text-sm border-b pb-2 flex items-center gap-1.5">
              <FileText className="text-emerald-800" size={16} />
              Legacy Template Mail-Merge Mapper
            </h3>

            <p className="text-slate-500 leading-relaxed text-[11px]">
              Does your institution already have a custom layout? Upload the original PDF, docx, or image, then map system database variables over placeholders.
            </p>

            <div className="border border-dashed border-slate-300 rounded-lg p-5 flex flex-col items-center justify-center bg-slate-50 text-center gap-3">
              <UploadCloud size={30} className="text-slate-400" />
              <div>
                <span className="block font-bold text-slate-800">Drag & Drop School Report PDF</span>
                <span className="block text-[10px] text-slate-400">PDF, DOCX, or High-Res PNG up to 15MB</span>
              </div>
              <button
                type="button"
                onClick={handleLoadSamplePdf}
                className="bg-emerald-850 hover:bg-emerald-900 text-white font-bold px-3 py-1.5 rounded transition"
              >
                Upload File / Use Preset Template
              </button>
            </div>

            {uploadedPdfName && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 space-y-1 font-mono text-[10px] text-emerald-800">
                <div className="flex justify-between items-center">
                  <span>ACTIVE BLUEPRINT:</span>
                  <span className="font-bold"> GES-MERGE v2.3</span>
                </div>
                <div className="font-bold text-slate-700 truncate">&ldquo;{uploadedPdfName}&rdquo;</div>
              </div>
            )}

            {selectedPlaceholderId && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-3 animate-fade-in">
                <span className="block font-bold text-slate-800 border-b pb-1">
                  Bind Placeholder: &ldquo;{pdfPlaceholders.find(p => p.id === selectedPlaceholderId)?.label}&rdquo;
                </span>
                <div className="space-y-1.5">
                  {[
                    { val: "Student.FullName", label: "Student Full Name" },
                    { val: "Student.Index", label: "Admission Number / Index" },
                    { val: "Student.Class", label: "Class / Grade Level" },
                    { val: "Results.Mathematics.Score", label: "Mathematics Term Score" },
                    { val: "Results.Science.Score", label: "Science Term Score" },
                    { val: "System.PrincipalSignature", label: "Principal's Signature" }
                  ].map(fieldOption => (
                    <button
                      key={fieldOption.val}
                      onClick={() => handleMapField(selectedPlaceholderId, fieldOption.val)}
                      className="w-full text-left hover:bg-emerald-50 hover:text-emerald-950 p-2 rounded transition border border-slate-100 flex justify-between items-center"
                    >
                      <span>{fieldOption.label}</span>
                      <span className="text-[9px] font-mono text-slate-400">{fieldOption.val}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Mappings Overview List */}
            <div className="border-t pt-4 space-y-2">
              <span className="block font-bold text-slate-800">Active Variable Mapping Overlays</span>
              <div className="space-y-1 max-h-[220px] overflow-y-auto pr-1 font-mono text-[10px]">
                {pdfPlaceholders.map(p => (
                  <div key={p.id} className="p-2 bg-slate-50 rounded border border-slate-100 flex justify-between items-center">
                    <span className="font-sans font-medium text-slate-700">{p.label}</span>
                    <span className="text-emerald-800 font-bold bg-emerald-100/50 px-1.5 py-0.5 rounded">{p.mappedField}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Blueprint Stage (Feature 4 & 5) */}
          <div className="lg:col-span-2 bg-slate-900 rounded-xl p-5 flex flex-col items-center justify-center border border-slate-950">
            <span className="text-[10px] font-mono font-bold text-slate-400 mb-2 uppercase tracking-widest">
              Interactive Mail-Merge Document Canvas
            </span>

            {uploadedPdfName ? (
              <div className="bg-white border-4 border-emerald-500 rounded shadow-2xl relative w-full aspect-[1/1.414] max-w-[420px] overflow-hidden">
                
                {/* Diagonal Diagonal Watermark Grid mock */}
                <div className="absolute inset-0 grid grid-cols-2 grid-rows-3 opacity-[0.03] pointer-events-none text-slate-900 font-mono text-center select-none transform rotate-12">
                  <div className="border">GES-GRID</div>
                  <div className="border">GES-GRID</div>
                  <div className="border">GES-GRID</div>
                  <div className="border">GES-GRID</div>
                  <div className="border">GES-GRID</div>
                  <div className="border">GES-GRID</div>
                </div>

                {/* Simulated original PDF Layout backgrounds */}
                <div className="p-6 h-full flex flex-col justify-between">
                  <div>
                    {/* Header line */}
                    <div className="border-b border-slate-400 pb-2 text-center">
                      <h4 className="font-serif font-extrabold text-[11px] text-slate-900 uppercase">CAPE COAST DISTRICT ACADEMY</h4>
                      <p className="text-[6px] text-slate-400">P.O. Box 40, Cape Coast, Central Region</p>
                    </div>

                    {/* Meta Section */}
                    <div className="grid grid-cols-2 gap-4 mt-4 text-[8px] text-slate-600">
                      <div>
                        <span>Student Name: ____________________</span>
                      </div>
                      <div>
                        <span>Index No.: _____________________</span>
                      </div>
                      <div>
                        <span>Grade Class: __________________</span>
                      </div>
                    </div>

                    {/* Table */}
                    <div className="mt-6 border border-slate-300">
                      <div className="grid grid-cols-3 bg-slate-100 text-[6px] font-mono border-b border-slate-300 p-1">
                        <div>SUBJECT COURSE</div>
                        <div className="text-center">MARKS</div>
                        <div className="text-right">REMARKS</div>
                      </div>
                      <div className="grid grid-cols-3 text-[7px] border-b border-slate-200 p-1">
                        <div>Mathematics</div>
                        <div className="text-center">____ %</div>
                        <div className="text-right">Satisfactory</div>
                      </div>
                      <div className="grid grid-cols-3 text-[7px] border-b border-slate-200 p-1">
                        <div>Integrated Science</div>
                        <div className="text-center">____ %</div>
                        <div className="text-right">Very Good</div>
                      </div>
                    </div>
                  </div>

                  {/* Signatures */}
                  <div className="flex justify-between items-end border-t pt-2 mt-8 text-[7px]">
                    <div>
                      <span>Class Teacher Remarks</span>
                    </div>
                    <div>
                      <span>Principal Sign-off</span>
                    </div>
                  </div>
                </div>

                {/* Overlaid Mapping Placeholders */}
                {pdfPlaceholders.map(p => {
                  const isSelected = selectedPlaceholderId === p.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => setSelectedPlaceholderId(p.id)}
                      style={{
                        position: "absolute",
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        width: `${p.w}%`,
                        height: `${p.h}%`
                      }}
                      className={`border-2 transition-all flex items-center justify-center font-mono text-[7px] rounded cursor-pointer leading-none px-1 overflow-hidden ${
                        isSelected
                          ? "border-amber-500 bg-amber-100/70 text-slate-950 font-extrabold animate-pulse z-30 shadow"
                          : "border-emerald-500 bg-emerald-50/70 text-emerald-950 hover:bg-emerald-100/80 hover:scale-105 z-20"
                      }`}
                    >
                      {p.label} &rarr; {p.mappedField.split(".")[1]}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-24 text-slate-500 font-mono italic">
                Upload a document or click &ldquo;Use Preset Template&rdquo; to load the interactive mapping grid.
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUB-TAB 5: Print Preview & Export Engine */}
      {activeTab === "preview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in text-xs">
          
          {/* Preview Controls */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-slate-900 text-sm border-b pb-2 flex items-center gap-1.5">
              <Printer className="text-emerald-800" size={16} />
              Report Dispensation Controls
            </h3>

            {/* Target Student */}
            <div>
              <label className="block font-bold text-slate-600 mb-1">Target Pupil Preview Profile</label>
              <select
                value={previewStudentId}
                onChange={(e) => setPreviewStudentId(e.target.value)}
                className="w-full text-xs border border-slate-200 rounded p-2 mt-1 bg-white"
              >
                {students.map(st => (
                  <option key={st.id} value={st.id}>
                    {st.name} ({st.grade} - Index: {st.indexNumber})
                  </option>
                ))}
              </select>
            </div>

            {/* Print Layout selection */}
            <div>
              <label className="block font-bold text-slate-600 mb-1 font-mono">Format Geometry Standard</label>
              <div className="grid grid-cols-2 gap-2 mt-1">
                <button className="border-2 border-emerald-800 bg-emerald-50 text-emerald-950 p-2.5 rounded font-bold text-left flex justify-between items-center">
                  <span>ISO A4 Layout</span>
                  <CheckCircle size={12} className="text-emerald-800" />
                </button>
                <button onClick={() => alert("Margins adapted for ANSI Letter paper.")} className="border border-slate-200 p-2.5 rounded hover:bg-slate-50 font-bold text-left">
                  ANSI Letter
                </button>
              </div>
            </div>

            {/* Action buttons (Feature 11) */}
            <div className="space-y-2 border-t pt-4">
              <button
                onClick={handleDownloadPdfSimulation}
                className="w-full bg-slate-900 hover:bg-slate-950 text-white font-bold py-2 rounded-lg text-xs transition shadow flex items-center justify-center gap-1.5"
              >
                <Download size={13} />
                Download High-Resolution PDF
              </button>

              <button
                onClick={() => window.print()}
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2 rounded-lg text-xs transition shadow flex items-center justify-center gap-1.5"
              >
                <Printer size={13} />
                Trigger Browser Print View
              </button>

              <button
                disabled={isBulkPrinting}
                onClick={handleBulkPrintSimulation}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2 rounded-lg text-xs transition shadow flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                {isBulkPrinting ? (
                  <>
                    <RefreshCw size={13} className="animate-spin" />
                    Packaging Batch: {bulkProgress}%
                  </>
                ) : (
                  <>
                    <Grid size={13} />
                    Bulk Batch Print All Students (15)
                  </>
                )}
              </button>

              {isBulkPrinting && (
                <div className="w-full bg-slate-100 rounded-full h-1.5 mt-1 overflow-hidden">
                  <div style={{ width: `${bulkProgress}%` }} className="bg-amber-500 h-1.5 rounded-full transition-all duration-300"></div>
                </div>
              )}
            </div>

            {/* Security Verification Badge Info (Feature 8) */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2 text-[11px] leading-relaxed text-slate-600">
              <div className="flex items-center gap-1.5 font-bold text-slate-900 border-b pb-1">
                <QrCode size={14} className="text-emerald-800" />
                <span>Academic Record Security Stamp</span>
              </div>
              <p>
                Each printed sheet generates an immutable <strong>Cryptographic QR Code</strong> bound to Verification ID:
              </p>
              <div className="font-mono bg-white p-2 text-center rounded border text-emerald-800 font-bold">
                NYANSA-2026-STU-{selectedStudent?.id.substring(5) || "001"}
              </div>
              <button
                onClick={() => setIsVerifyModalOpen(true)}
                className="w-full text-center text-emerald-800 hover:underline font-bold text-[10px]"
              >
                Open Authenticated Verification Mockup &rarr;
              </button>
            </div>
          </div>

          {/* Fully Rendered Live Sheet Preview (Feature 7 & 8 & 11) */}
          <div className="lg:col-span-2 bg-slate-100 border rounded-xl p-6 overflow-x-auto flex justify-center items-center shadow-inner">
            <div
              id="nyansaiq-report-print-sheet"
              style={{ borderColor: designer.themeColor }}
              className={`bg-white border-t-8 rounded shadow-2xl p-6 w-full max-w-[595px] aspect-[1/1.414] relative overflow-hidden ${designer.fontFamily} ${
                designer.padding === "compact" ? "space-y-3 p-4" : designer.padding === "spacious" ? "space-y-6 p-8" : "space-y-4 p-6"
              }`}
            >
              
              {/* Optional Diagonal Watermark */}
              {designer.showWatermark && (
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] select-none pointer-events-none transform -rotate-45">
                  <h1 className="text-4xl font-black font-mono tracking-widest text-slate-900 text-center uppercase whitespace-nowrap">
                    {designer.watermarkText}
                  </h1>
                </div>
              )}

              {/* Letterhead Header Section */}
              <div className="flex justify-between items-start border-b border-slate-300 pb-3">
                <div className="flex gap-3">
                  <img src={logoPreview} alt="School Crest" className="h-14 w-14 object-cover rounded-xl border" />
                  <div>
                    <h3 className="font-display font-extrabold text-slate-950 text-base uppercase tracking-tight leading-tight">
                      {branding.name}
                    </h3>
                    <p className="text-[10px] text-slate-500 italic mt-0.5">&ldquo;{branding.motto}&rdquo;</p>
                    <p className="text-[9px] text-slate-400 font-mono mt-1 leading-tight">
                      GES ACCREDITATION: {branding.accreditationNumber} | GPS: {branding.gpsAddress}
                    </p>
                    <p className="text-[9px] text-slate-400 font-mono leading-none">
                      {branding.address} | Tel: {branding.contacts}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="bg-slate-100 rounded border border-slate-200 p-1.5 font-mono text-[8px] space-y-0.5 text-slate-600">
                    <div>TERM: <strong className="text-slate-900">TERM 3 MOCK</strong></div>
                    <div>SESSION: <strong className="text-slate-900">2025/2026 Academic</strong></div>
                  </div>
                </div>
              </div>

              {/* Student Metadata */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-lg border border-slate-150 text-[10px]">
                <div>
                  <span className="text-slate-400 block font-mono text-[8px]">CANDIDATE NAME:</span>
                  <strong className="text-slate-950 text-[11px] block">{selectedStudent?.name || "Kofi Boateng"}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block font-mono text-[8px]">INDEX / REG NUMBER:</span>
                  <strong className="text-slate-950 block font-mono">{selectedStudent?.indexNumber || "GES-0019283"}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block font-mono text-[8px]">CLASS GRADE GROUP:</span>
                  <strong className="text-slate-950 block">{selectedStudent?.grade || "JHS 3"} - {selectedStudent?.classGroup || "A"}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block font-mono text-[8px]">OVERALL ATTENDANCE RATE:</span>
                  <strong className="text-slate-950 block">{selectedStudent?.attendancePercentage || 94}%</strong>
                </div>
              </div>

              {/* Optional Student Performance Charts (Feature 7) */}
              {designer.showCharts && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-slate-100 pb-3">
                  
                  {/* Subject Strengths SVG Radar Chart */}
                  <div className="border border-slate-150 rounded-xl p-3 bg-slate-50/50 flex flex-col items-center justify-center">
                    <span className="text-[8px] font-mono font-bold text-slate-400 uppercase mb-1">
                      Continuous Assessment Radar (0-100)
                    </span>
                    <svg className="h-28 w-28 shrink-0" viewBox="0 0 200 200">
                      {/* Grid concentric circles */}
                      <circle cx="100" cy="100" r="80" fill="none" stroke="#cbd5e1" strokeDasharray="2,2" />
                      <circle cx="100" cy="100" r="50" fill="none" stroke="#cbd5e1" strokeDasharray="2,2" />
                      <circle cx="100" cy="100" r="25" fill="none" stroke="#e2e8f0" strokeDasharray="2,2" />
                      
                      {/* Axes */}
                      <line x1="100" y1="20" x2="100" y2="180" stroke="#94a3b8" strokeWidth="0.5" />
                      <line x1="20" y1="100" x2="180" y2="100" stroke="#94a3b8" strokeWidth="0.5" />
                      
                      {/* Subject Labels */}
                      <text x="100" y="15" textAnchor="middle" className="text-[7px] font-bold" fill="#64748b">MATH</text>
                      <text x="100" y="195" textAnchor="middle" className="text-[7px] font-bold" fill="#64748b">SOCIAL</text>
                      <text x="185" y="103" className="text-[7px] font-bold" fill="#64748b">SCI</text>
                      <text x="15" y="103" textAnchor="end" className="text-[7px] font-bold" fill="#64748b">ENG</text>
                      
                      {/* Data Polygon */}
                      <polygon
                        points={getRadarPoints()}
                        fill={`${designer.themeColor}1a`}
                        stroke={designer.themeColor}
                        strokeWidth="1.5"
                      />
                    </svg>
                  </div>

                  {/* Horizontal Bar Chart showing performance vs expectations */}
                  <div className="border border-slate-150 rounded-xl p-3 bg-slate-50/50 flex flex-col justify-center space-y-2">
                    <span className="text-[8px] font-mono font-bold text-slate-400 uppercase">
                      Academic Target Achievement Scale
                    </span>
                    
                    {["Mathematics", "IntegratedScience", "EnglishLanguage", "SocialStudies"].map(subj => {
                      const scores = selectedStudent?.scores[subj as any] || { f3Mock: 50 };
                      const score = scores.f3Mock || 50;
                      return (
                        <div key={subj} className="space-y-0.5">
                          <div className="flex justify-between text-[8px] font-bold">
                            <span>{subj.replace(/([A-Z])/g, " $1")}</span>
                            <span>{score}%</span>
                          </div>
                          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden flex">
                            <div
                              style={{ width: `${score}%`, backgroundColor: designer.themeColor }}
                              className="h-2 rounded-full"
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Subject scores grid */}
              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-left text-[10px] text-slate-700">
                  <thead>
                    <tr className="bg-slate-50 text-slate-400 text-[8px] uppercase font-mono border-b border-slate-200">
                      <th className="p-2">Subject Course</th>
                      <th className="p-2 text-center">Form 1 (%)</th>
                      <th className="p-2 text-center">Form 2 (%)</th>
                      <th className="p-2 text-center">Form 3 Mock (%)</th>
                      <th className="p-2 text-right">GES Standard Grade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-150 font-medium">
                    {selectedStudent && Object.entries(selectedStudent.scores).map(([subj, rawVal]) => {
                      const val = rawVal as { f1: number; f2: number; f3Mock: number };
                      const score = val.f3Mock || val.f2 || val.f1;
                      let grade = "C5";
                      if (score >= 80) grade = "A1 (Highest Distinction)";
                      else if (score >= 70) grade = "B2 (Very Good)";
                      else if (score >= 65) grade = "B3 (Good)";
                      else if (score >= 60) grade = "C4 (Credit)";
                      else if (score >= 55) grade = "C5 (Credit)";
                      else if (score >= 50) grade = "C6 (Credit)";
                      else if (score >= 45) grade = "D7 (Pass)";
                      else if (score >= 40) grade = "E8 (Pass)";
                      else grade = "F9 (Fail / Re-sit)";

                      return (
                        <tr key={subj} className="hover:bg-slate-50/40">
                          <td className="p-2 font-bold text-slate-900">{subj.replace(/([A-Z])/g, " $1")}</td>
                          <td className="p-2 text-center font-mono text-slate-500">{val.f1}%</td>
                          <td className="p-2 text-center font-mono text-slate-500">{val.f2}%</td>
                          <td style={{ color: designer.themeColor }} className="p-2 text-center font-mono font-bold">{val.f3Mock ? `${val.f3Mock}%` : "Not Taken"}</td>
                          <td style={{ color: designer.themeColor }} className="p-2 text-right font-bold text-[9px]">{grade}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Behavior & Optional sections layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[9px] leading-relaxed">
                {designer.showBehavior && (
                  <div className="border border-slate-150 p-2.5 rounded-lg bg-slate-50">
                    <strong className="text-slate-800 block border-b pb-1 mb-1 font-mono text-[8px] uppercase">
                      Conduct & Behavioral Ratings
                    </strong>
                    <div className="space-y-1">
                      <div>Behavior Assessment: <strong>{selectedStudent?.behavioralRating || "Satisfactory"}</strong></div>
                      <div>At-Risk Educational Indicator: <strong className="text-rose-700">{selectedStudent?.isAtRisk ? "HIGH RISK" : "NORMAL"}</strong></div>
                      <div>Formative remarks: <em>Student shows high promise in analytical coursework; classroom interaction is exemplary.</em></div>
                    </div>
                  </div>
                )}

                {designer.showNextTerm && (
                  <div className="border border-slate-150 p-2.5 rounded-lg bg-slate-50">
                    <strong className="text-slate-800 block border-b pb-1 mb-1 font-mono text-[8px] uppercase">
                      SaaS Term Notice Desk
                    </strong>
                    <div className="space-y-1">
                      <div>Next Term Begins: <strong>September 8, 2026</strong></div>
                      {designer.showFeeBalance && (
                        <div>Outstanding Tuition Balance: <strong className="text-rose-700">GH₵ {selectedStudent?.feeBalance || "0.00"}</strong></div>
                      )}
                      <div>Status Indicator: <strong>Promoted to JHS Form 3 candidate</strong></div>
                    </div>
                  </div>
                )}
              </div>

              {/* Sign-off Stamps & Signature Block */}
              {designer.showSignatureBlock && (
                <div className="border-t border-slate-200 pt-4 flex justify-between items-end text-[8px] font-mono text-slate-600">
                  <div className="text-left space-y-0.5">
                    <div className="h-6 w-16 bg-slate-100 flex items-center justify-center rounded border text-[6px] text-slate-400 italic">
                      Class Teacher Sign
                    </div>
                    <span className="block border-t border-slate-300 w-24"></span>
                    <span>Ms. Sarah Mensah</span>
                    <span className="block text-slate-400 text-[6px]">JHS Lead Educator</span>
                  </div>

                  {designer.showStamp && (
                    <div className="text-center shrink-0">
                      <img src={branding.schoolStampUrl} alt="Official Stamp" className="h-10 w-10 mx-auto object-cover opacity-60 mix-blend-multiply" />
                      <span className="text-[6px] text-slate-400 uppercase tracking-widest block mt-0.5">Seal Verified</span>
                    </div>
                  )}

                  <div className="text-right space-y-0.5">
                    <img src={signaturePreview} alt="Headmaster Signature" className="h-8 object-contain mix-blend-multiply opacity-80" />
                    <span className="block border-t border-slate-300 w-24"></span>
                    <span>{branding.headmasterName}</span>
                    <span className="block text-slate-400 text-[6px]">Principal & Academic Director</span>
                  </div>
                </div>
              )}

              {/* Verification Stamp Footer (Feature 8) */}
              {designer.showQrCode && (
                <div className="border-t border-slate-100 pt-3 flex justify-between items-center text-[7px] text-slate-400 font-mono">
                  <span>Cryptographic Certificate ID: <strong className="text-slate-700">NYANSA-2026-STU-{selectedStudent?.id.substring(5) || "001"}</strong></span>
                  <div className="flex items-center gap-1.5 cursor-pointer" onClick={() => setIsVerifyModalOpen(true)}>
                    <span>Verify Authenticity with Scan Check</span>
                    <QrCode size={16} className="text-slate-800" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Feature 8: Digital Verification Page Simulated Modal */}
      {isVerifyModalOpen && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-200 p-6 space-y-5 animate-scale-up text-xs shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div className="flex items-center gap-1.5 font-bold text-slate-900 text-sm">
                <ShieldCheck className="text-emerald-700" size={18} />
                <span>NyansaIQ Cryptographic Document Authenticator</span>
              </div>
              <button
                onClick={() => setIsVerifyModalOpen(false)}
                className="p-1 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-900 transition"
              >
                <X size={16} />
              </button>
            </div>

            <div className="text-center py-4 flex flex-col items-center justify-center gap-2">
              <div className="bg-emerald-50 border-2 border-emerald-500 rounded-full h-12 w-12 flex items-center justify-center shadow-inner">
                <CheckCircle2 className="text-emerald-700" size={24} />
              </div>
              <div>
                <h4 className="text-base font-extrabold text-emerald-950">AUTHENTIC ACADEMIC RECORD</h4>
                <p className="text-[10px] text-slate-400 font-mono mt-0.5">Secure ledger verification successful</p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 font-mono text-[10px] text-slate-600 leading-normal">
              <div className="flex justify-between">
                <span>Verification URL:</span>
                <span className="font-bold text-slate-800 truncate">nyansa.edu.gh/verify/NYANSA-2026-STU-001</span>
              </div>
              <div className="flex justify-between border-t pt-1.5">
                <span>School Origin:</span>
                <span className="font-bold text-slate-800">{branding.name}</span>
              </div>
              <div className="flex justify-between border-t pt-1.5">
                <span>Candidate Name:</span>
                <span className="font-bold text-slate-800">{selectedStudent?.name || "Kofi Boateng"}</span>
              </div>
              <div className="flex justify-between border-t pt-1.5">
                <span>Academic Session:</span>
                <span className="font-bold text-slate-800">2025/2026 Third Term</span>
              </div>
              <div className="flex justify-between border-t pt-1.5">
                <span>Certificate Signature:</span>
                <span className="font-bold text-emerald-800 truncate">sha256-4b2a8d1e8c9f0a2b5d...</span>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 italic text-center">
              This record has been signed with the official institutional stamp and has been logged onto the West African Examinations Board support ledger.
            </p>

            <button
              onClick={() => setIsVerifyModalOpen(false)}
              className="w-full bg-slate-900 hover:bg-slate-950 text-white font-bold py-2 rounded-lg transition"
            >
              Done / Close Authenticator
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
