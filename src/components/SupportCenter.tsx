import React, { useState } from "react";
import { 
  HelpCircle, 
  BookOpen, 
  MessageSquare, 
  ShieldCheck, 
  FileText, 
  Plus, 
  Trash2, 
  User, 
  Activity, 
  Heart, 
  Sparkles,
  ArrowRight,
  Clock,
  Briefcase,
  Star,
  CheckCircle2,
  Lock,
  Compass
} from "lucide-react";
import { SupportTicket } from "../types";

interface SupportCenterProps {
  tickets: SupportTicket[];
  schoolId: string;
  schoolName: string;
  onAddTicket: (ticket: Omit<SupportTicket, "id" | "createdAt">) => void;
  onAddReply: (ticketId: string, reply: { sender: "School Admin" | "Super Admin"; message: string }) => void;
}

export const SupportCenter: React.FC<SupportCenterProps> = ({
  tickets,
  schoolId,
  schoolName,
  onAddTicket,
  onAddReply
}) => {
  const [activeTab, setActiveTab] = useState<"tickets" | "faq" | "privacy" | "terms">("tickets");
  
  // Ticket Form States
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState<SupportTicket["category"]>("Technical");
  const [priority, setPriority] = useState<"Low" | "Medium" | "High">("Medium");
  const [isNewTicketOpen, setIsNewTicketOpen] = useState(false);

  // Ticket Reply Form
  const [replyMessage, setReplyMessage] = useState("");
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);

  const filteredTickets = tickets.filter(t => t.schoolId === schoolId);
  const selectedTicket = tickets.find(t => t.id === selectedTicketId);

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !message) return;

    onAddTicket({
      schoolId,
      schoolName,
      subject,
      message,
      category,
      status: "Open",
      priority,
      replies: []
    });

    setSubject("");
    setMessage("");
    setCategory("Technical");
    setPriority("Medium");
    setIsNewTicketOpen(false);
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicketId || !replyMessage) return;

    onAddReply(selectedTicketId, {
      sender: "School Admin",
      message: replyMessage
    });

    setReplyMessage("");
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-6 text-xs" id="support-center">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-100 pb-3 flex-wrap gap-3">
        <div>
          <h3 className="font-display font-bold text-slate-900 text-base flex items-center gap-1.5">
            <Compass className="text-emerald-800" size={18} />
            Support Center & Compliance Hub
          </h3>
          <p className="text-slate-500 text-[11px]">Initiate support tickets, read Ghana jurisdiction legal frameworks, study WAEC privacy compliances, and browse documentation.</p>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
          {(["tickets", "faq", "privacy", "terms"] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-1 px-3 rounded-md font-bold text-[11px] uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === tab
                  ? "bg-white text-emerald-800 shadow-3xs"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {tab === "tickets" ? "Tickets" : tab === "faq" ? "FAQ" : tab === "privacy" ? "Privacy" : "Terms"}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "tickets" && (
        /* TAB 1: SUPPORT TICKET SYSTEM */
        <div className="space-y-6">
          <div className="flex justify-between items-center flex-wrap gap-3 border-b border-slate-100 pb-2.5">
            <h4 className="font-bold text-slate-800 text-xs uppercase font-mono tracking-wider flex items-center gap-1.5">
              <MessageSquare size={14} className="text-emerald-800" />
              Active Institutional Tickets
            </h4>

            <button
              onClick={() => setIsNewTicketOpen(!isNewTicketOpen)}
              className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-1 px-3 rounded-lg flex items-center gap-1.5 cursor-pointer shadow-3xs transition"
            >
              <Plus size={13} />
              {isNewTicketOpen ? "Close Ticket Form" : "Open Support Ticket"}
            </button>
          </div>

          {isNewTicketOpen && (
            <form onSubmit={handleCreateTicket} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3.5 animate-fade-in">
              <h5 className="font-bold text-slate-900 text-sm">provision support ticket</h5>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="block font-bold text-slate-700">Ticket Subject</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={e => setSubject(e.target.value)}
                    placeholder="e.g. Projector synchronization failure in Library Lab"
                    className="w-full bg-white border border-slate-200 rounded p-1.5 focus:outline-none"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-bold text-slate-700">Category</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as any)}
                    className="w-full bg-white border border-slate-200 rounded p-1.5"
                  >
                    <option value="Technical">Technical Failure</option>
                    <option value="Billing">Billing & Subscription</option>
                    <option value="Feature Request">Feature Suggestion</option>
                    <option value="General">General Inquiry</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block font-bold text-slate-700">Priority Standing</label>
                  <select
                    value={priority}
                    onChange={e => setPriority(e.target.value as any)}
                    className="w-full bg-white border border-slate-200 rounded p-1.5"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-slate-700">Detailed Context Message</label>
                <textarea
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Describe the failure, hardware IDs, and error logs in details..."
                  rows={3}
                  className="w-full bg-white border border-slate-200 rounded p-2 text-slate-700 focus:outline-none"
                  required
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsNewTicketOpen(false)}
                  className="bg-white border border-slate-200 text-slate-600 font-bold py-1 px-3 rounded cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-1 px-4 rounded cursor-pointer"
                >
                  File Ticket
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Tickets directory list */}
            <div className="lg:col-span-5 border border-slate-200 rounded-xl overflow-hidden h-[340px] flex flex-col bg-white">
              <div className="divide-y divide-slate-150 overflow-y-auto flex-1">
                {filteredTickets.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 font-medium">No open tickets filed for your school.</div>
                ) : (
                  filteredTickets.map(t => {
                    const isSelected = t.id === selectedTicketId;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setSelectedTicketId(t.id)}
                        className={`w-full text-left p-3.5 transition-all block border-l-4 cursor-pointer ${
                          isSelected 
                            ? "bg-emerald-50/70 border-emerald-800" 
                            : "border-transparent hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex justify-between items-start mb-1 gap-1">
                          <span className="font-bold text-slate-900 truncate max-w-[150px]">{t.subject}</span>
                          <span className={`px-1.5 py-0.2 rounded font-mono font-bold text-[8.5px] uppercase tracking-wider ${
                            t.status === "Open" ? "bg-rose-100 text-rose-800" :
                            t.status === "Pending" ? "bg-amber-100 text-amber-800" :
                            "bg-slate-150 text-slate-700"
                          }`}>
                            {t.status}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-[9px] text-slate-500">
                          <span className="font-bold">Priority: <strong className={t.priority === "High" ? "text-rose-700 font-bold" : "text-slate-600 font-bold"}>{t.priority}</strong></span>
                          <span>Staff: <strong className="text-slate-700">{t.assignedStaff || "Allocating..."}</strong></span>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Ticket active chat thread */}
            <div className="lg:col-span-7">
              {selectedTicket ? (
                <div className="border border-slate-200 rounded-xl p-4.5 space-y-4 bg-white shadow-3xs h-[340px] flex flex-col justify-between">
                  
                  <div className="flex justify-between border-b border-slate-100 pb-2.5 flex-wrap gap-2 shrink-0">
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs leading-none">{selectedTicket.subject}</h4>
                      <p className="text-[9px] text-slate-400 mt-1 font-mono">CATEGORY: {selectedTicket.category} | PRIORITY: {selectedTicket.priority}</p>
                    </div>
                    {selectedTicket.resolutionTime && (
                      <span className="text-[9px] text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-150 shrink-0 self-center">
                        Resolved in: {selectedTicket.resolutionTime}
                      </span>
                    )}
                  </div>

                  {/* Thread message logs */}
                  <div className="flex-1 overflow-y-auto space-y-3 my-2 pr-1">
                    <div className="bg-slate-50 border border-slate-150 rounded-lg p-2.5 space-y-1 max-w-[85%] text-[10.5px]">
                      <div className="flex justify-between font-bold text-slate-700">
                        <span>Original request:</span>
                        <span className="font-mono text-slate-400">filed</span>
                      </div>
                      <p className="text-slate-600 font-medium leading-relaxed">{selectedTicket.message}</p>
                    </div>

                    {selectedTicket.replies.map(rep => (
                      <div 
                        key={rep.id} 
                        className={`max-w-[85%] rounded-lg p-2.5 text-[10.5px] leading-relaxed ${
                          rep.sender === "Super Admin" 
                            ? "bg-slate-100 text-slate-700 border border-slate-150 mr-auto" 
                            : "bg-emerald-800 text-white ml-auto"
                        }`}
                      >
                        <p className="font-bold mb-0.5">{rep.sender}</p>
                        <p className="font-medium">{rep.message}</p>
                        <span className="block text-[8px] text-right mt-1 opacity-60">{rep.timestamp}</span>
                      </div>
                    ))}
                  </div>

                  {/* Reply Form */}
                  <form onSubmit={handleSendReply} className="flex gap-2 pt-2 border-t border-slate-150 shrink-0">
                    <input
                      type="text"
                      value={replyMessage}
                      onChange={e => setReplyMessage(e.target.value)}
                      placeholder="Add comments or responses to NyansaiQ specialists..."
                      className="flex-1 bg-slate-50 border border-slate-200 rounded px-2.5 py-1.5 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-1 px-4.5 rounded-lg cursor-pointer"
                    >
                      Reply
                    </button>
                  </form>

                </div>
              ) : (
                <div className="text-center p-12 text-slate-400 border border-slate-200 rounded-xl h-[340px] flex flex-col justify-center bg-white">
                  <MessageSquare className="text-slate-300 mx-auto mb-2" size={32} />
                  <p className="font-medium">Please select a support ticket from the registry to view details and correspondence.</p>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {activeTab === "faq" && (
        /* TAB 2: FAQ & KNOWLEDGE BASE */
        <div className="space-y-4">
          <h4 className="font-bold text-slate-800 text-xs uppercase font-mono tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-2">
            <BookOpen size={14} className="text-emerald-800" />
            NyansaiQ Administration Knowledge Base FAQs
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 border border-slate-150 rounded-xl p-4 space-y-1.5">
              <span className="font-bold text-slate-900 text-[11px] block">1. How are continuous assessments synchronized with WAEC BECE aggregates?</span>
              <p className="text-slate-600 text-[10.5px] leading-relaxed">
                Our AI continuously compiles and cross-references continuous assessment test parameters against historical WAEC grading boundaries, outputting an overall mock readiness rate and predicting likely aggregate scores.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-150 rounded-xl p-4 space-y-1.5">
              <span className="font-bold text-slate-900 text-[11px] block">2. Can I configure custom weighting for institutional subjects?</span>
              <p className="text-slate-600 text-[10.5px] leading-relaxed">
                Yes. Under Subject Management System, custom subjects can be provisions and allotted specific weights (e.g., 50% for ICT vs 100% for core sciences) which automatically sync with academic report card computation formulas.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-150 rounded-xl p-4 space-y-1.5">
              <span className="font-bold text-slate-900 text-[11px] block">3. What does conflict detection in Pathway B Timetabling cover?</span>
              <p className="text-slate-600 text-[10.5px] leading-relaxed">
                The automatic scheduler monitors classroom double-bookings, teacher scheduling overlaps, and room resource clashes simultaneously, flagging a high-contrast warn badge preventing invalid deployment blocks.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-150 rounded-xl p-4 space-y-1.5">
              <span className="font-bold text-slate-900 text-[11px] block">4. How is the secure data policy for AI parent consults enforced?</span>
              <p className="text-slate-600 text-[10.5px] leading-relaxed">
                We employ strict tokenizers which deny the parent AI chat module any interface with financial ledgers, bills, or invoices. Guardians only consult pure academic growth and home routines guides.
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === "privacy" && (
        /* TAB 3: PRIVACY POLICY */
        <div className="space-y-4 max-w-4xl mx-auto bg-slate-50 border border-slate-150 rounded-xl p-6 h-[400px] overflow-y-auto">
          <h4 className="font-display font-bold text-slate-900 text-sm flex items-center gap-1.5 border-b border-slate-200 pb-2.5">
            <Lock className="text-emerald-800" size={16} />
            SaaS Platform Privacy Policy (Ghana & Int'l)
          </h4>
          
          <div className="space-y-4 text-slate-600 leading-relaxed text-[11px]">
            <p><strong>Effective Date: June 26, 2026</strong></p>
            
            <p>
              This Privacy Policy describes how this School Management SaaS Platform ("we", "us", "our") collects, uses, processes, and protects personal data pertaining to schools, students, guardians, and educators. This platform is operated in strict compliance with the <strong>Ghana Data Protection Act, 2012 (Act 843)</strong>, supervised by the Data Protection Commission (DPC), and international standards including the <strong>General Data Protection Regulation (GDPR)</strong>.
            </p>

            <h5 className="font-bold text-slate-900 text-[11.5px] pt-1">1. Data Categories We Process</h5>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Student Academic Indicators:</strong> Continuous assessment scores, term mock results, attendance percentages, behavioral remarks, and predicted aggregates.</li>
              <li><strong>Guardian Details:</strong> Legal names, contact telephone numbers (notification synchronization), and verified email credentials.</li>
              <li><strong>Educator Performance Data:</strong> Attendance rates, syllabus completion records, homework submission volumes, and continuous professional development histories.</li>
            </ul>

            <h5 className="font-bold text-slate-900 text-[11.5px] pt-1">2. Core Processing Principles</h5>
            <p>
              In accordance with Ghana Act 843, data processing is strictly limited to legal academic reporting, school-wide scheduling logistics, and predictive risk recovery. Under no circumstances is personal data sold, rented, or repurposed for third-party commercial campaigns.
            </p>

            <h5 className="font-bold text-slate-900 text-[11.5px] pt-1">3. AI Safety and Data Masking</h5>
            <p>
              All conversational AI analytics engines employ deep token filters. Any financial records, outstanding school bills, or ledger invoices are completely masked from AI memory contexts, preventing accidental disclosures during guardian academic queries.
            </p>

            <h5 className="font-bold text-slate-900 text-[11.5px] pt-1">4. Data Rights & Correction</h5>
            <p>
              Subject to verified school administrator authentication, guardians and educators retain complete rights to access, inspect, or request correction of stored profile indexes. Inquiries can be filed directly to the school administration desk or escalated via our Live Support Ticket system.
            </p>
          </div>
        </div>
      )}

      {activeTab === "terms" && (
        /* TAB 4: TERMS OF SERVICE */
        <div className="space-y-4 max-w-4xl mx-auto bg-slate-50 border border-slate-150 rounded-xl p-6 h-[400px] overflow-y-auto">
          <h4 className="font-display font-bold text-slate-900 text-sm flex items-center gap-1.5 border-b border-slate-200 pb-2.5">
            <FileText className="text-emerald-800" size={16} />
            SaaS Platform Terms of Service (Ghana Jurisdictional Details)
          </h4>
          
          <div className="space-y-4 text-slate-600 leading-relaxed text-[11px]">
            <p><strong>Effective Date: June 26, 2026</strong></p>

            <p>
              By accessing, deploying, or utilizing our School Management SaaS Platform ("Platform"), you agree to be bound by these Terms of Service. These terms constitute a legally binding agreement between the school administration on behalf of their institution ("Subscriber") and us.
            </p>

            <h5 className="font-bold text-slate-900 text-[11.5px] pt-1">1. Ghanaian Jurisdictional Governing Law</h5>
            <p>
              These Terms, their interpretation, and any legal disputes arising from the provision of our SaaS services shall be governed solely by and construed in accordance with the <strong>laws of the Republic of Ghana</strong>. Any legal action, suit, or proceeding shall be resolved exclusively within the jurisdiction of the <strong>High Court of Accra</strong>.
            </p>

            <h5 className="font-bold text-slate-900 text-[11.5px] pt-1">2. Service Level Agreement (SLA) & Credits</h5>
            <p>
              We commit to delivering a minimum of <strong>99.9% uptime</strong> across central databases, timetable synchronizers, and report generator engines. In the event of persistent infrastructure failures dropping below 99.5% in any calendar term, Subscribers shall be eligible for SLA service credits equivalent to 10% of their monthly platform fee.
            </p>

            <h5 className="font-bold text-slate-900 text-[11.5px] pt-1">3. Billing, Subscription Fees & Refunds</h5>
            <p>
              Platform subscriptions are billed on a fixed term-by-term basis. Payment options include verified Ghana Mobile Money (MTN, Telecel, AirtelTigo) or direct bank transfer. Subscriptions are non-refundable after academic week 2 of any term, unless the platform fails to provide essential services outlined under the uptime SLA.
            </p>

            <h5 className="font-bold text-slate-900 text-[11.5px] pt-1">4. AI-Generated Analytics Disclaimers</h5>
            <p>
              NyansaiQ AI-generated academic forecasts, predicted BECE aggregates, and continuous recommendations are predictive tools designed to assist educators. They <strong>do not guarantee</strong> specific academic outcomes or actual WAEC examination scores. Subscribers acknowledge that educational outcomes depend ultimately on classroom and home engagement.
            </p>
          </div>
        </div>
      )}

    </div>
  );
};
