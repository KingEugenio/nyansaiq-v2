import React, { useState } from "react";
import { 
  Building2, 
  Search, 
  Plus, 
  Trash2, 
  AlertTriangle, 
  CheckCircle, 
  Pause, 
  Play, 
  Archive, 
  DollarSign, 
  Calendar, 
  Percent, 
  FileText, 
  Users, 
  HardHat, 
  LifeBuoy, 
  MessageSquare, 
  Send, 
  Activity, 
  Database,
  Lock,
  Gift,
  Clock,
  Download
} from "lucide-react";
import { School, BillingInvoice, SupportTicket, BroadcastAnnouncement, AuditLog, Branch } from "../types";
import { SaaSRevenueChart, SaasTiersChart } from "./AnalyticsCharts";
import { 
  StudentRegistersSkeleton,
  BillingSkeleton,
  DashboardSkeleton,
  GradeCorrectionsSkeleton,
  TableSkeleton
} from "./SkeletonLoader";

interface SuperAdminViewProps {
  schools: School[];
  branches: Branch[];
  invoices: BillingInvoice[];
  tickets: SupportTicket[];
  announcements: BroadcastAnnouncement[];
  audits: AuditLog[];
  onRegisterSchool: (name: string, location: string, plan: "Basic" | "Premium" | "Pro") => void;
  onUpdateSchoolStatus: (id: string, status: School["subscriptionStatus"]) => void;
  onUpdateSchoolSubscription: (id: string, updates: Partial<School>) => void;
  onAddTicketReply: (ticketId: string, replyMessage: string) => void;
  onAddGlobalAnnouncement: (title: string, message: string, type: "maintenance" | "emergency" | "general") => void;
  onSwitchToSchool: (schoolId: string) => void;
  onDeleteSchool: (schoolId: string) => void;
}

export const SuperAdminView: React.FC<SuperAdminViewProps> = ({
  schools,
  branches,
  invoices,
  tickets,
  announcements,
  audits,
  onRegisterSchool,
  onUpdateSchoolStatus,
  onUpdateSchoolSubscription,
  onAddTicketReply,
  onAddGlobalAnnouncement,
  onSwitchToSchool,
  onDeleteSchool
}) => {
  const [activeSubTab, setActiveSubTab] = useState<"schools" | "subscriptions" | "revenue" | "analytics" | "support">("schools");

  const [isTabLoading, setIsTabLoading] = useState(false);
  const [loadingTab, setLoadingTab] = useState<string>("schools");

  const handleTabChange = (tabId: typeof activeSubTab) => {
    if (tabId === activeSubTab) return;
    setIsTabLoading(true);
    setLoadingTab(tabId);
    setTimeout(() => {
      setActiveSubTab(tabId);
      setIsTabLoading(false);
    }, 450);
  };

  const renderTabSkeleton = (tabId: string) => {
    switch (tabId) {
      case "schools":
        return <StudentRegistersSkeleton />;
      case "subscriptions":
      case "revenue":
        return <BillingSkeleton />;
      case "analytics":
        return <DashboardSkeleton />;
      case "support":
        return <GradeCorrectionsSkeleton />;
      default:
        return <TableSkeleton />;
    }
  };
  
  // Platform management states
  const [searchQuery, setSearchQuery] = useState("");
  const [newSchoolName, setNewSchoolName] = useState("");
  const [newSchoolLocation, setNewSchoolLocation] = useState("");
  const [newSchoolPlan, setNewSchoolPlan] = useState<"Basic" | "Premium" | "Pro">("Basic");
  const [isDeletingId, setIsDeletingId] = useState<string | null>(null);

  // Subscription manager states
  const [selectedSchoolId, setSelectedSchoolId] = useState<string>(schools[0]?.id || "");
  const [discountVal, setDiscountVal] = useState<number>(0);
  const [daysToExtend, setDaysToExtend] = useState<number>(30);
  const [promoCode, setPromoCode] = useState("");

  // Support desk states
  const [selectedTicketId, setSelectedTicketId] = useState<string>(tickets[0]?.id || "");
  const [replyText, setReplyText] = useState("");
  const [globalAnnTitle, setGlobalAnnTitle] = useState("");
  const [globalAnnMessage, setGlobalAnnMessage] = useState("");
  const [globalAnnType, setGlobalAnnType] = useState<"maintenance" | "emergency" | "general">("maintenance");

  // Filtering schools
  const filteredSchools = schools.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.code.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedSchool = schools.find(s => s.id === selectedSchoolId) || schools[0];

  // Calculated SaaS stats
  const totalSchools = schools.length;
  const activeSubscribers = schools.filter(s => s.subscriptionStatus === "Active").length;
  const freeTrials = schools.filter(s => s.subscriptionStatus === "Trial").length;
  const suspendedSchools = schools.filter(s => s.subscriptionStatus === "Suspended").length;
  const totalStudents = branches.reduce((acc, b) => acc + b.studentCount, 0);
  const totalTeachers = branches.reduce((acc, b) => acc + b.teacherCount, 0);

  // Financial statistics
  const totalRevenueCollected = invoices.filter(i => i.status === "Paid").reduce((acc, i) => acc + i.amount, 0);
  const outstandingRevenue = invoices.filter(i => i.status === "Unpaid" || i.status === "Overdue").reduce((acc, i) => acc + i.amount, 0);
  const monthlyRecurringRevenue = schools.reduce((acc, s) => {
    if (s.subscriptionStatus !== "Active") return acc;
    const rate = s.subscriptionPlan === "Pro" ? 1200 : s.subscriptionPlan === "Premium" ? 500 : 250;
    return acc + rate;
  }, 0);
  const annualRecurringRevenue = monthlyRecurringRevenue * 12;

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSchoolName || !newSchoolLocation) return;
    onRegisterSchool(newSchoolName, newSchoolLocation, newSchoolPlan);
    setNewSchoolName("");
    setNewSchoolLocation("");
  };

  const handleApplyDiscount = () => {
    if (!selectedSchoolId) return;
    onUpdateSchoolSubscription(selectedSchoolId, { discountPercentage: discountVal });
    alert(`Applied ${discountVal}% discount to ${selectedSchool.name}`);
  };

  const handleExtendSubscription = () => {
    if (!selectedSchoolId) return;
    const currentExpiry = new Date(selectedSchool.expiryDate);
    currentExpiry.setDate(currentExpiry.getDate() + Number(daysToExtend));
    onUpdateSchoolSubscription(selectedSchoolId, { 
      expiryDate: currentExpiry.toISOString(),
      renewalDate: currentExpiry.toISOString(),
      subscriptionStatus: "Active"
    });
    alert(`Extended subscription for ${selectedSchool.name} by ${daysToExtend} days.`);
  };

  const handleTogglePause = () => {
    if (!selectedSchoolId) return;
    onUpdateSchoolSubscription(selectedSchoolId, { isPaused: !selectedSchool.isPaused });
  };

  const handleApplyPromo = () => {
    if (!selectedSchoolId || !promoCode) return;
    onUpdateSchoolSubscription(selectedSchoolId, { promotionalApplied: true, discountPercentage: 15 });
    setPromoCode("");
    alert(`Promotional code applied! granted 15% discount to ${selectedSchool.name}`);
  };

  const handleSendTicketReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicketId || !replyText.trim()) return;
    onAddTicketReply(selectedTicketId, replyText);
    setReplyText("");
  };

  const handleBroadcastingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!globalAnnTitle || !globalAnnMessage) return;
    onAddGlobalAnnouncement(globalAnnTitle, globalAnnMessage, globalAnnType);
    setGlobalAnnTitle("");
    setGlobalAnnMessage("");
    alert("Broadcasting successful across all connected multi-tenant browser windows!");
  };

  const downloadFinancialReport = () => {
    const dataString = JSON.stringify(invoices, null, 2);
    const blob = new Blob([dataString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "nyansaiq-financial-report-2026.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      
      {/* SaaS Global Statistics Banner */}
      <div className="bg-slate-900 text-white rounded-xl p-5 shadow-lg relative overflow-hidden border-b-4 border-amber-400">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-12 -translate-y-6">
          <Database size={250} />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-widest font-bold mb-1">
              <Activity size={14} className="animate-pulse text-rose-500" />
              Central Command Infrastructure Node
            </div>
            <h2 className="text-3xl font-display font-extrabold tracking-tight text-white">NyansaIQ Centralized SaaS Controller</h2>
            <p className="text-slate-300 text-xs mt-0.5">Manage multitenancy instances, custom subscription plans, Ghana-wide telemetry pipelines, and payment billing runs.</p>
          </div>
          <div className="bg-emerald-500/20 text-emerald-300 text-xs font-mono px-3.5 py-1.5 rounded-full font-bold uppercase tracking-wider flex items-center gap-2 border border-emerald-500/30">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            Node Status: Operational (3000)
          </div>
        </div>
      </div>

      {/* Bento Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex flex-col justify-between">
          <span className="text-slate-500 text-[10px] font-bold uppercase font-mono tracking-wider">Total Tenants</span>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-slate-900">{totalSchools}</span>
            <span className="text-[10px] text-emerald-600 font-bold font-mono">100% cloud</span>
          </div>
          <div className="mt-1 text-[9px] text-slate-400">Isolated containers</div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex flex-col justify-between">
          <span className="text-slate-500 text-[10px] font-bold uppercase font-mono tracking-wider">Active Subs</span>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-emerald-700">{activeSubscribers}</span>
            <span className="text-[10px] text-amber-500 font-bold font-mono">{freeTrials} trial</span>
          </div>
          <div className="mt-1 text-[9px] text-slate-400">{suspendedSchools} suspended instances</div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex flex-col justify-between">
          <span className="text-slate-500 text-[10px] font-bold uppercase font-mono tracking-wider">Total Pupils</span>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-slate-900">{totalStudents}</span>
            <span className="text-[10px] text-slate-400">/{totalTeachers} Staff</span>
          </div>
          <div className="mt-1 text-[9px] text-slate-400">Ghana academic database</div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex flex-col justify-between">
          <span className="text-slate-500 text-[10px] font-bold uppercase font-mono tracking-wider">Monthly MRR</span>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-indigo-700">GH₵{monthlyRecurringRevenue}</span>
          </div>
          <div className="mt-1 text-[9px] text-slate-400">ARR: GH₵{annualRecurringRevenue}</div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex flex-col justify-between col-span-2 lg:col-span-1">
          <span className="text-slate-500 text-[10px] font-bold uppercase font-mono tracking-wider">Platform Health</span>
          <div className="mt-2 flex items-center gap-1.5">
            <div className="flex -space-x-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 ring-2 ring-white"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 ring-2 ring-white"></span>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-700">99.98% uptime</span>
          </div>
          <div className="mt-1 text-[9px] text-slate-400">Latency: 42ms (West Africa)</div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="border-b border-slate-200 flex flex-wrap gap-1">
        {[
          { id: "schools", label: "School Tenants Manager", icon: Building2 },
          { id: "subscriptions", label: "SaaS Plan & Subscription Manager", icon: Lock },
          { id: "revenue", label: "Revenue & Invoice Ledger", icon: DollarSign },
          { id: "analytics", label: "Global Platform Analytics", icon: Activity },
          { id: "support", label: "Central Support & Alerts Hub", icon: LifeBuoy }
        ].map(t => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => handleTabChange(t.id as any)}
              className={`px-4 py-2.5 border-b-2 text-xs font-bold transition-all flex items-center gap-2 ${
                activeSubTab === t.id
                  ? "border-emerald-800 text-emerald-800 bg-emerald-50/20"
                  : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              }`}
            >
              <Icon size={14} />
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
          {/* Tab 1: Schools Tenant Manager */}
          {activeSubTab === "schools" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Tenant Provisioning Form */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4 h-fit">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Plus className="text-emerald-700" size={16} />
              <h3 className="font-display font-bold text-slate-900 text-sm">Provision New School Tenant</h3>
            </div>
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">School Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kumasi Science Academy"
                  value={newSchoolName}
                  onChange={(e) => setNewSchoolName(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded p-2 focus:ring-1 focus:ring-emerald-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Region/Location</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ashanti Region, Ghana"
                  value={newSchoolLocation}
                  onChange={(e) => setNewSchoolLocation(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded p-2 focus:ring-1 focus:ring-emerald-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Initial Subscription Tier</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {["Basic", "Premium", "Pro"].map((pl) => (
                    <button
                      key={pl}
                      type="button"
                      onClick={() => setNewSchoolPlan(pl as any)}
                      className={`py-1.5 rounded text-[11px] font-bold border transition-all ${
                        newSchoolPlan === pl
                          ? "bg-emerald-800 text-white border-emerald-800 shadow-sm"
                          : "bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200"
                      }`}
                    >
                      {pl}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-800 text-white text-xs font-bold py-2.5 rounded shadow hover:bg-emerald-900 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Building2 size={13} />
                Instantiate School Tenant
              </button>
            </form>

            <div className="bg-slate-50 rounded-lg p-3.5 border border-slate-100 text-[10px] text-slate-500 leading-relaxed">
              <span className="font-bold text-slate-700 block mb-0.5">SaaS Context Isolation Architecture</span>
              NyansaIQ maps every incoming API route or page component context dynamically by validating tenant identifiers in the requests. Data partitions are isolated.
            </div>
          </div>

          {/* Tenants List */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <Building2 className="text-emerald-800" size={18} />
                <h3 className="font-display font-bold text-slate-900 text-sm">Active Multi-Tenant Database Clusters</h3>
              </div>
              <div className="relative">
                <Search className="absolute left-2.5 top-2 text-slate-400" size={12} />
                <input
                  type="text"
                  placeholder="Search tenants..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-2.5 py-1 text-xs border border-slate-200 rounded w-48 focus:outline-none focus:ring-1 focus:ring-emerald-800"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead>
                  <tr className="text-[10px] text-slate-400 uppercase font-mono border-b border-slate-100 pb-2">
                    <th className="py-2 px-1">School Node</th>
                    <th className="py-2 px-1">Location</th>
                    <th className="py-2 px-1">Active Plan</th>
                    <th className="py-2 px-1">SaaS Status</th>
                    <th className="py-2 px-1">Admin Email</th>
                    <th className="py-2 px-1 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredSchools.map((sch) => (
                    <tr key={sch.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-3 px-1 font-bold text-slate-900">
                        <span className="flex items-center gap-1.5">
                          <span className={`w-2.5 h-2.5 rounded-full bg-${sch.logoColor === "emerald" ? "emerald" : sch.logoColor === "amber" ? "amber" : "blue"}-500`}></span>
                          {sch.name} <span className="text-[10px] text-slate-400 font-mono">({sch.code})</span>
                        </span>
                      </td>
                      <td className="py-3 px-1 text-slate-500">{sch.location}</td>
                      <td className="py-3 px-1">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          sch.subscriptionPlan === "Pro"
                            ? "bg-purple-100 text-purple-700"
                            : sch.subscriptionPlan === "Premium"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-100 text-slate-700"
                        }`}>
                          {sch.subscriptionPlan}
                        </span>
                      </td>
                      <td className="py-3 px-1">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          sch.subscriptionStatus === "Active"
                            ? "bg-emerald-100 text-emerald-800"
                            : sch.subscriptionStatus === "Trial"
                            ? "bg-indigo-100 text-indigo-800"
                            : sch.subscriptionStatus === "Suspended"
                            ? "bg-rose-100 text-rose-800"
                            : "bg-slate-100 text-slate-800"
                        }`}>
                          {sch.subscriptionStatus}
                        </span>
                      </td>
                      <td className="py-3 px-1 font-mono text-[10px] text-slate-400">{sch.adminEmail}</td>
                      <td className="py-3 px-1 text-right space-x-1.5 whitespace-nowrap">
                        <button
                          onClick={() => {
                            onSwitchToSchool(sch.id);
                          }}
                          className="text-indigo-600 hover:text-indigo-900 font-bold hover:underline text-[11px]"
                        >
                          Manage
                        </button>
                        {sch.subscriptionStatus === "Active" ? (
                          <button
                            onClick={() => onUpdateSchoolStatus(sch.id, "Suspended")}
                            className="text-amber-600 hover:text-amber-900 font-bold text-[11px]"
                            title="Suspend School Workspace Access"
                          >
                            Suspend
                          </button>
                        ) : (
                          <button
                            onClick={() => onUpdateSchoolStatus(sch.id, "Active")}
                            className="text-emerald-600 hover:text-emerald-900 font-bold text-[11px]"
                            title="Reactivate Access"
                          >
                            Activate
                          </button>
                        )}
                        <button
                          onClick={() => {
                            if (confirm(`Are you absolutely sure you want to permanently delete the entire isolated database node for ${sch.name}? This will purge student, billing, grade logs, and can NOT be undone.`)) {
                              onDeleteSchool(sch.id);
                            }
                          }}
                          className="text-rose-600 hover:text-rose-900"
                          title="Purge School Workspace"
                        >
                          <Trash2 size={13} className="inline" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: SaaS Plan & Subscription Manager */}
      {activeSubTab === "subscriptions" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Selected School Subscription Details */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Lock className="text-amber-500" size={16} />
              <h3 className="font-display font-bold text-slate-900 text-sm">Workspace Billing Details</h3>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-1">Target Tenant Workspace</label>
              <select
                value={selectedSchoolId}
                onChange={(e) => setSelectedSchoolId(e.target.value)}
                className="w-full text-xs font-bold border border-slate-200 rounded p-2 focus:ring-1 focus:ring-emerald-800"
              >
                {schools.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.code})</option>
                ))}
              </select>
            </div>

            {selectedSchool && (
              <div className="space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs">
                <div className="flex justify-between items-center pb-2 border-b border-slate-200/60">
                  <span className="font-bold text-slate-700">Operational Tier:</span>
                  <span className="font-mono bg-amber-400 text-slate-950 font-bold px-2 py-0.5 rounded text-[10px] uppercase">
                    {selectedSchool.subscriptionPlan}
                  </span>
                </div>

                <div className="flex justify-between items-center pb-2 border-b border-slate-200/60">
                  <span className="font-bold text-slate-700">Sub Status:</span>
                  <span className="font-bold text-slate-900">{selectedSchool.subscriptionStatus}</span>
                </div>

                <div className="flex justify-between items-center pb-2 border-b border-slate-200/60">
                  <span className="font-bold text-slate-700">Renewal/Expiry Date:</span>
                  <span className="font-mono text-slate-600">{new Date(selectedSchool.expiryDate).toLocaleDateString()}</span>
                </div>

                <div className="flex justify-between items-center pb-2 border-b border-slate-200/60">
                  <span className="font-bold text-slate-700">Discount Rate:</span>
                  <span className="font-bold text-emerald-800">{selectedSchool.discountPercentage}%</span>
                </div>

                <div className="flex justify-between items-center pb-2 border-b border-slate-200/60">
                  <span className="font-bold text-slate-700">Promo Applied:</span>
                  <span className="font-mono">{selectedSchool.promotionalApplied ? "YES" : "NO"}</span>
                </div>

                <div className="flex justify-between items-center pb-2 border-b border-slate-200/60">
                  <span className="font-bold text-slate-700">Grace Period:</span>
                  <span className="font-mono">{selectedSchool.gracePeriodDays} days</span>
                </div>

                <div className="flex justify-between items-center pb-2 border-b border-slate-200/60">
                  <span className="font-bold text-slate-700">Tenant Resource Limits:</span>
                  <span className="font-mono text-slate-500">
                    {selectedSchool.studentLimit} students / {selectedSchool.storageLimitGb} GB
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-700">Instance Paused:</span>
                  <span className={`font-mono font-bold ${selectedSchool.isPaused ? "text-rose-600 animate-pulse" : "text-emerald-700"}`}>
                    {selectedSchool.isPaused ? "PAUSED" : "ACTIVE & EMITTING"}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Subscription Action Desk */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Gift className="text-emerald-700" size={18} />
              <h3 className="font-display font-bold text-slate-900 text-sm">Central Subscription Actions & Promo Desk</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Box A: Plan Upgrades & Expiry Extender */}
              <div className="space-y-4 border border-slate-100 p-4 rounded-xl bg-slate-50/50">
                <span className="font-bold text-xs text-slate-800 block flex items-center gap-1">
                  <Calendar size={13} className="text-emerald-800" />
                  Extend Expiry or Grant Promo Trial
                </span>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1">Days to Extend</label>
                    <input
                      type="number"
                      value={daysToExtend}
                      onChange={(e) => setDaysToExtend(Number(e.target.value))}
                      className="w-full text-xs border border-slate-200 rounded p-1.5 bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1">Update Tier Plan</label>
                    <select
                      value={selectedSchool?.subscriptionPlan}
                      onChange={(e) => onUpdateSchoolSubscription(selectedSchoolId, { subscriptionPlan: e.target.value as any })}
                      className="w-full text-xs border border-slate-200 rounded p-1.5 bg-white focus:outline-none"
                    >
                      <option value="Basic">Basic Plan</option>
                      <option value="Premium">Premium Plan</option>
                      <option value="Pro">Pro Plan</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleExtendSubscription}
                    className="flex-1 bg-emerald-800 hover:bg-emerald-950 text-white font-bold text-[11px] py-2 rounded cursor-pointer"
                  >
                    Authorize Extension
                  </button>
                  <button
                    onClick={handleTogglePause}
                    className={`px-3 py-2 rounded font-bold text-[11px] flex items-center justify-center gap-1 ${
                      selectedSchool?.isPaused
                        ? "bg-emerald-600 text-white hover:bg-emerald-700"
                        : "bg-amber-500 text-slate-950 hover:bg-amber-600"
                    }`}
                  >
                    {selectedSchool?.isPaused ? <Play size={11} /> : <Pause size={11} />}
                    {selectedSchool?.isPaused ? "Resume" : "Pause Sub"}
                  </button>
                </div>
              </div>

              {/* Box B: Discount Application & Voucher codes */}
              <div className="space-y-4 border border-slate-100 p-4 rounded-xl bg-slate-50/50">
                <span className="font-bold text-xs text-slate-800 block flex items-center gap-1">
                  <Percent size={13} className="text-amber-500" />
                  Grant Custom Tenant Discount
                </span>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">Discount Percentage (0 - 90%)</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min="0"
                      max="90"
                      value={discountVal}
                      onChange={(e) => setDiscountVal(Number(e.target.value))}
                      className="w-20 text-xs border border-slate-200 rounded p-1.5 bg-white focus:outline-none"
                    />
                    <button
                      onClick={handleApplyDiscount}
                      className="flex-1 bg-slate-800 hover:bg-slate-900 text-white font-bold text-[11px] py-1.5 rounded cursor-pointer"
                    >
                      Apply Discount Value
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">Apply Promotion Key</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. GHANA_EDTECH"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 text-xs border border-slate-200 rounded p-1.5 bg-white focus:outline-none placeholder-slate-400 font-mono"
                    />
                    <button
                      onClick={handleApplyPromo}
                      className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-[11px] px-3 py-1.5 rounded cursor-pointer"
                    >
                      Apply Promo
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Platform Resource Threshold Warning Indicator */}
            <div className="bg-slate-900 rounded-xl p-4 text-white flex flex-col md:flex-row justify-between items-center gap-4 border-l-4 border-amber-500">
              <div className="space-y-0.5 text-xs">
                <span className="font-bold text-amber-400 block">SaaS Storage quota warning threshold</span>
                <p className="text-slate-300 text-[11px]">System monitors live SQLite database nodes and assets folders. Threshold is auto-locked to 100 GB for premium.</p>
              </div>
              <div className="w-full md:w-1/3 bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: "31%" }}></div>
              </div>
              <span className="text-xs font-mono font-bold text-slate-200">31.7 GB Used / 100 GB quota</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Revenue & Invoice Ledger */}
      {activeSubTab === "revenue" && (
        <div className="space-y-6">
          
          {/* Revenue KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-slate-400 text-[10px] font-bold font-mono uppercase block">Total Generated</span>
                <p className="text-2xl font-display font-extrabold text-slate-900 mt-1">GH₵ {totalRevenueCollected + outstandingRevenue}</p>
                <span className="text-[10px] text-slate-400 mt-0.5 block">Sum of all billing cycles</span>
              </div>
              <div className="w-10 h-10 bg-indigo-50 text-indigo-700 flex items-center justify-center rounded-lg">
                <DollarSign size={20} />
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-slate-400 text-[10px] font-bold font-mono uppercase block">Collected Income</span>
                <p className="text-2xl font-display font-extrabold text-emerald-800 mt-1">GH₵ {totalRevenueCollected}</p>
                <span className="text-[10px] text-emerald-600 font-bold mt-0.5 block">MTN MoMo & Card receipts</span>
              </div>
              <div className="w-10 h-10 bg-emerald-50 text-emerald-700 flex items-center justify-center rounded-lg">
                <CheckCircle size={20} />
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-slate-400 text-[10px] font-bold font-mono uppercase block">Receivables (Dues)</span>
                <p className="text-2xl font-display font-extrabold text-rose-700 mt-1">GH₵ {outstandingRevenue}</p>
                <span className="text-[10px] text-rose-500 font-bold mt-0.5 block">Expired/Overdue pending runs</span>
              </div>
              <div className="w-10 h-10 bg-rose-50 text-rose-700 flex items-center justify-center rounded-lg">
                <AlertTriangle size={20} />
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-slate-400 text-[10px] font-bold font-mono uppercase block">Subscription Rate</span>
                <p className="text-2xl font-display font-extrabold text-slate-900 mt-1">75.5%</p>
                <span className="text-[10px] text-indigo-600 font-bold mt-0.5 block">Trial-to-paid conversion</span>
              </div>
              <div className="w-10 h-10 bg-slate-100 text-slate-700 flex items-center justify-center rounded-lg">
                <Percent size={20} />
              </div>
            </div>
          </div>

          {/* SaaS Revenue & Growth Chart */}
          <SaaSRevenueChart />

          {/* Invoices List */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 flex-wrap gap-2">
              <div>
                <h3 className="font-display font-bold text-slate-900 text-base">NyansaIQ Central Billing Ledger</h3>
                <p className="text-slate-500 text-xs mt-0.5">Real-time listing of subscription fee invoices issued to schools.</p>
              </div>
              <button
                onClick={downloadFinancialReport}
                className="bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs px-3.5 py-2 rounded-lg flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                <Download size={13} />
                Download Financial Report
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-[10px] uppercase font-mono border-b border-slate-150">
                    <th className="p-2.5">Invoice Number</th>
                    <th className="p-2.5">School Name</th>
                    <th className="p-2.5">Subscription Plan</th>
                    <th className="p-2.5">Billed Amount</th>
                    <th className="p-2.5">Payment Date</th>
                    <th className="p-2.5">Due Date</th>
                    <th className="p-2.5">Status</th>
                    <th className="p-2.5 text-right">Payment Gateway</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-slate-50/50">
                      <td className="p-2.5 font-mono font-bold text-slate-900">{inv.invoiceNumber}</td>
                      <td className="p-2.5 font-bold text-slate-900">{inv.schoolName}</td>
                      <td className="p-2.5">
                        <span className="font-bold text-slate-700">{inv.plan}</span>
                      </td>
                      <td className="p-2.5 font-mono font-bold">GH₵ {inv.amount}</td>
                      <td className="p-2.5 text-slate-500">
                        {inv.paidDate ? new Date(inv.paidDate).toLocaleString() : "—"}
                      </td>
                      <td className="p-2.5 text-slate-500">
                        {new Date(inv.dueDate).toLocaleDateString()}
                      </td>
                      <td className="p-2.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          inv.status === "Paid"
                            ? "bg-emerald-100 text-emerald-800"
                            : inv.status === "Overdue"
                            ? "bg-rose-100 text-rose-800 animate-pulse"
                            : "bg-slate-100 text-slate-800"
                        }`}>
                          {inv.status}
                        </span>
                      </td>
                      <td className="p-2.5 text-right text-slate-500 font-medium">
                        {inv.paymentMethod || <span className="text-slate-400 italic">Dues Pending</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Global Platform Analytics */}
      {activeSubTab === "analytics" && (() => {
        const basicCount = schools.filter(s => s.subscriptionPlan === "Basic").length;
        const premiumCount = schools.filter(s => s.subscriptionPlan === "Premium").length;
        const proCount = schools.filter(s => s.subscriptionPlan === "Pro").length;

        return (
          <div className="space-y-6 animate-fade-in">
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Box 0: Subscription tiers donut chart */}
              <SaasTiersChart 
                schoolsCount={schools.length} 
                basicCount={basicCount} 
                premiumCount={premiumCount} 
                proCount={proCount} 
              />
              
              {/* Box 1: Storage telemetry */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="font-display font-bold text-slate-900 text-sm">Tenant Database Telemetry</span>
                <span className="text-[10px] font-mono text-indigo-700">Live stats</span>
              </div>
              <div className="space-y-4 text-xs text-slate-600">
                {schools.map(s => {
                  const perc = Math.round((s.storageUsedGb / s.storageLimitGb) * 100);
                  return (
                    <div key={s.id} className="space-y-1">
                      <div className="flex justify-between font-medium">
                        <span className="font-bold text-slate-800">{s.name}</span>
                        <span className="font-mono text-slate-500">{s.storageUsedGb} GB / {s.storageLimitGb} GB ({perc}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${perc > 80 ? 'bg-rose-500' : perc > 50 ? 'bg-amber-400' : 'bg-emerald-500'}`} 
                          style={{ width: `${perc}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Box 2: Platforms Audit Log Stream */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Database className="text-slate-800" size={18} />
                  <span className="font-display font-bold text-slate-900 text-sm">Centralized Multi-Tenant Action Log (Audit)</span>
                </div>
                <span className="text-[10px] bg-slate-100 font-bold px-2 py-0.5 rounded text-slate-500 font-mono">Stream Live</span>
              </div>

              <div className="space-y-3.5 max-h-72 overflow-y-auto pr-1">
                {audits.map(log => (
                  <div key={log.id} className="text-xs flex justify-between gap-4 py-1.5 border-b border-slate-50">
                    <div>
                      <span className="font-bold text-slate-900 block flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-slate-900 rounded-full"></span>
                        {log.action}
                      </span>
                      <p className="text-slate-500 text-[11px] mt-0.5">{log.details}</p>
                      <span className="text-slate-400 text-[10px] font-mono">{log.userEmail}</span>
                    </div>
                    <span className="text-slate-400 font-mono text-[10px] text-right whitespace-nowrap">
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    })()}

      {/* Tab 5: Central Support & Alerts Hub */}
      {activeSubTab === "support" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
          
          {/* Support Tickets Queue */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <LifeBuoy className="text-emerald-700" size={18} />
                <span className="font-display font-bold text-slate-900 text-sm">Tenant Support Tickets</span>
              </div>
              <span className="text-[10px] font-mono font-bold bg-rose-100 text-rose-700 px-2 py-0.5 rounded">
                Pending: {tickets.filter(t => t.status !== "Resolved").length}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 max-h-[450px] overflow-y-auto pr-1">
              {tickets.map(ticket => (
                <button
                  key={ticket.id}
                  onClick={() => {
                    setSelectedTicketId(ticket.id);
                  }}
                  className={`p-3.5 rounded-lg border text-left transition-all space-y-2 ${
                    selectedTicketId === ticket.id
                      ? "bg-slate-50 border-slate-400"
                      : "bg-white hover:bg-slate-50 border-slate-150"
                  }`}
                >
                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">{ticket.schoolName}</span>
                      <h4 className="font-display font-bold text-slate-900 text-xs leading-snug">{ticket.subject}</h4>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                      ticket.status === "Open"
                        ? "bg-rose-100 text-rose-700"
                        : ticket.status === "Pending"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-emerald-100 text-emerald-700"
                    }`}>
                      {ticket.status}
                    </span>
                  </div>
                  <p className="text-slate-500 text-[11px] line-clamp-2 leading-relaxed">{ticket.message}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Ticket Response Panel & Global System Broadcast */}
          <div className="space-y-6">
            
            {/* Selected ticket discussion */}
            {selectedTicketId && (() => {
              const ticket = tickets.find(t => t.id === selectedTicketId);
              if (!ticket) return null;
              return (
                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                  <div className="border-b border-slate-100 pb-3">
                    <span className="text-[9px] text-slate-400 font-mono uppercase font-semibold">{ticket.schoolName} • {ticket.category} Ticket</span>
                    <h4 className="font-display font-bold text-slate-900 text-sm mt-0.5">{ticket.subject}</h4>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-lg text-xs text-slate-600 leading-relaxed border border-slate-100">
                    <strong className="text-slate-800 block mb-1">Original inquiry from School Admin:</strong>
                    {ticket.message}
                  </div>

                  {/* Replies stream */}
                  <div className="space-y-2.5 max-h-40 overflow-y-auto pr-1">
                    {ticket.replies.map(rep => (
                      <div key={rep.id} className={`p-2.5 rounded-lg text-xs ${
                        rep.sender === "Super Admin"
                          ? "bg-emerald-50/50 border border-emerald-100 ml-6 text-emerald-950"
                          : "bg-slate-100 border border-slate-200/50 mr-6 text-slate-800"
                      }`}>
                        <div className="flex justify-between text-[10px] font-semibold text-slate-500 mb-1 font-mono">
                          <span>{rep.sender}</span>
                          <span>{new Date(rep.timestamp).toLocaleTimeString()}</span>
                        </div>
                        <p className="leading-relaxed text-[11px]">{rep.message}</p>
                      </div>
                    ))}
                  </div>

                  {/* Reply Form */}
                  {ticket.status !== "Resolved" ? (
                    <form onSubmit={handleSendTicketReply} className="space-y-2">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          required
                          placeholder="Type customer support resolution reply..."
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          className="flex-1 text-xs border border-slate-200 rounded p-2 focus:ring-1 focus:ring-emerald-800 focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="bg-emerald-800 hover:bg-emerald-950 text-white font-bold text-xs px-3 py-2 rounded flex items-center gap-1 cursor-pointer"
                        >
                          <Send size={12} />
                          Send
                        </button>
                      </div>
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => onUpdateSchoolSubscription(ticket.schoolId, {})} // dummy to trigger re-render / mock resolve
                          className="text-[11px] text-emerald-700 font-bold hover:underline"
                          onClickCapture={() => {
                            ticket.status = "Resolved";
                            alert("Ticket status resolved successfully.");
                          }}
                        >
                          Mark Ticket Resolved
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="bg-emerald-50 text-emerald-800 p-3 rounded text-center text-xs font-bold border border-emerald-100">
                      ✅ This customer inquiry has been fully resolved.
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Global System Broadcast tool */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <MessageSquare className="text-amber-500" size={18} />
                <h3 className="font-display font-bold text-slate-900 text-sm">System Broadcast Transmitter</h3>
              </div>

              <form onSubmit={handleBroadcastingSubmit} className="space-y-3.5">
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <label className="block text-[10px] font-bold text-slate-500 mb-1">Broadcast Subject Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Security Upgrades Completed"
                      value={globalAnnTitle}
                      onChange={(e) => setGlobalAnnTitle(e.target.value)}
                      className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-800"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1">Category</label>
                    <select
                      value={globalAnnType}
                      onChange={(e) => setGlobalAnnType(e.target.value as any)}
                      className="w-full text-xs border border-slate-200 rounded p-1.5 focus:outline-none"
                    >
                      <option value="maintenance">Maintenance</option>
                      <option value="emergency">Emergency</option>
                      <option value="general">Updates</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">Broadcast Message Body</label>
                  <textarea
                    required
                    rows={2}
                    placeholder="This notification will display in-app on all school administrator, teacher, and student dashboards instantly."
                    value={globalAnnMessage}
                    onChange={(e) => setGlobalAnnMessage(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded p-2 focus:outline-none focus:ring-1 focus:ring-emerald-800"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="bg-slate-900 hover:bg-slate-950 text-white font-bold text-xs py-2 rounded-lg w-full flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send size={12} />
                  Transmit Global SaaS Notification
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
        </>
      )}
    </div>
  );
};
