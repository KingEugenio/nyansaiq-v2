import React, { useState } from "react";
import { 
  GraduationCap, 
  FileText, 
  AlertTriangle, 
  DollarSign, 
  CheckCircle, 
  Smartphone, 
  Search,
  Check,
  Send
} from "lucide-react";
import { Student, FeeReceipt, DisciplineIncident } from "../types";
import { StudentScoresHistoryChart } from "./AnalyticsCharts";
import { ParentSuccessDashboard } from "./ParentSuccessDashboard";
import { ProfileSkeleton } from "./SkeletonLoader";

interface ParentViewProps {
  students: Student[];
  fees: FeeReceipt[];
  incidents: DisciplineIncident[];
  activeSchoolId: string;
  onPayWardFees: (studentId: string, amount: number, method: string) => void;
}

export const ParentView: React.FC<ParentViewProps> = ({
  students,
  fees,
  incidents,
  activeSchoolId,
  onPayWardFees
}) => {
  const activeSchoolStudents = students.filter(s => s.schoolId === activeSchoolId);
  const [selectedWardId, setSelectedWardId] = useState<string>(activeSchoolStudents[0]?.id || "");

  const [isWardLoading, setIsWardLoading] = useState(false);

  const handleWardChange = (wardId: string) => {
    setIsWardLoading(true);
    setSelectedWardId(wardId);
    setTimeout(() => {
      setIsWardLoading(false);
    }, 450);
  };

  // MoMo payment simulation states
  const [payAmount, setPayAmount] = useState<string>("");
  const [payMethod, setPayMethod] = useState("MTN Mobile Money");
  const [payMomoNumber, setPayMomoNumber] = useState("+233 ");
  const [paymentDone, setPaymentDone] = useState(false);

  const currentWard = activeSchoolStudents.find(s => s.id === selectedWardId);
  const wardFees = fees.filter(f => f.schoolId === activeSchoolId && f.studentId === selectedWardId);
  const wardIncidents = incidents.filter(i => i.schoolId === activeSchoolId && i.studentId === selectedWardId);

  const handleMomoPaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentWard || !payAmount) return;
    const amountVal = Number(payAmount);
    onPayWardFees(currentWard.id, amountVal, payMethod);
    setPaymentDone(true);
    setPayAmount("");
    setTimeout(() => setPaymentDone(false), 5000);
    alert(`Fee payment processed successfully! GH₵${amountVal} applied to ${currentWard.name}'s balance.`);
  };

  return (
    <div className="space-y-6">
      
      {/* Child selector */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] text-slate-400 font-bold uppercase font-mono tracking-wider">Unified Guardian Portal Node</span>
          <div className="flex items-center gap-2 mt-1.5">
            <select
              value={selectedWardId}
              onChange={(e) => {
                handleWardChange(e.target.value);
              }}
              className="text-sm font-bold border border-slate-250 rounded p-1.5 focus:outline-none"
            >
              {activeSchoolStudents.map(st => (
                <option key={st.id} value={st.id}>{st.name} ({st.grade})</option>
              ))}
            </select>
          </div>
        </div>

        {currentWard && (
          <div className="flex gap-4 text-xs font-semibold text-slate-600 font-mono">
            <div>Student Index: <span className="text-slate-900 font-bold">{currentWard.indexNumber}</span></div>
            <div>Classroom: <span className="text-slate-900 font-bold">{currentWard.classGroup}</span></div>
            <div>Fee Balance Due: <span className="text-rose-600 font-bold">GH₵ {currentWard.feeBalance}</span></div>
          </div>
        )}
      </div>

      {isWardLoading ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse">
          <div className="lg:col-span-2 space-y-6">
            <ProfileSkeleton />
          </div>
          <div>
            <ProfileSkeleton />
          </div>
        </div>
      ) : currentWard ? (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Ward Grades & Continuous Assessment (Report Card) */}
            <div className="lg:col-span-2 space-y-6">
              
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
                <span className="font-display font-bold text-slate-900 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-2.5">
                  <FileText className="text-emerald-700" size={16} />
                  Ward Continuous Assessment & Terminal Mock Grades
                </span>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-600">
                    <thead>
                      <tr className="text-[10px] text-slate-400 uppercase font-mono border-b border-slate-100 pb-2">
                        <th className="py-2 px-1">Subject Course</th>
                        <th className="py-2 px-1 text-center">Form 1 (%)</th>
                        <th className="py-2 px-1 text-center">Form 2 (%)</th>
                        <th className="py-2 px-1 text-center">Form 3 Mock (%)</th>
                        <th className="py-2 px-1 text-right">BECE Equivalent Grade</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 font-medium">
                      {Object.entries(currentWard.scores).map(([subj, rawVal]) => {
                        const val = rawVal as { f1: number; f2: number; f3Mock: number };
                        const avg = val.f3Mock || val.f2 || val.f1;
                        let beceEquivalent = 9;
                        if (avg >= 80) beceEquivalent = 1;
                        else if (avg >= 70) beceEquivalent = 2;
                        else if (avg >= 60) beceEquivalent = 3;
                        else if (avg >= 50) beceEquivalent = 4;
                        else if (avg >= 45) beceEquivalent = 5;
                        else if (avg >= 40) beceEquivalent = 6;
                        else if (avg >= 35) beceEquivalent = 7;
                        else if (avg >= 30) beceEquivalent = 8;
                        
                        return (
                          <tr key={subj} className="hover:bg-slate-50/50">
                            <td className="py-3 px-1 font-bold text-slate-900">
                              {subj.replace(/([A-Z])/g, " $1")}
                            </td>
                            <td className="py-3 px-1 text-center font-mono text-slate-500">{val.f1}%</td>
                            <td className="py-3 px-1 text-center font-mono text-slate-500">{val.f2}%</td>
                            <td className="py-3 px-1 text-center font-mono text-slate-800 font-bold">
                              {val.f3Mock ? `${val.f3Mock}%` : "Not Taken"}
                            </td>
                            <td className="py-3 px-1 text-right font-mono font-bold text-indigo-800">
                              Grade {beceEquivalent}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Ward Continuous Assessment Score History Chart */}
              <StudentScoresHistoryChart 
                studentName={currentWard.name} 
                scores={currentWard.scores} 
              />

              {/* Discipline conduct Alerts Logs */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
                <span className="font-display font-bold text-slate-900 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-2.5">
                  <AlertTriangle className="text-rose-600 animate-pulse" size={16} />
                  Discipline, Conduct, & Class Attendance Notifications
                </span>

                <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
                  {wardIncidents.length > 0 ? (
                    wardIncidents.map(inc => (
                      <div key={inc.id} className="p-3 border border-slate-150 rounded-lg bg-slate-50/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs leading-relaxed">
                        <div>
                          <span className="text-[10px] font-mono text-slate-400 font-bold block">Incident Reported</span>
                          <h4 className="font-bold text-slate-900">{inc.incidentDescription}</h4>
                          <span className="text-[10px] text-slate-500 font-medium block mt-0.5">Reported by: {inc.reportedBy}</span>
                        </div>
                        <div className="text-right space-y-1">
                          <span className={`inline-block px-1.5 py-0.25 font-mono font-bold text-[9px] rounded uppercase ${
                            inc.status === "Pending" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-800"
                          }`}>
                            {inc.status}
                          </span>
                          <span className="text-[9px] text-slate-400 font-mono block">{new Date(inc.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-6 text-slate-400 text-xs italic">
                      Optimal behavior logged. No active disciplinary incidents recorded for this pupil.
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* MoMo School Fee Payment panel */}
            <div className="space-y-6">
              
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
                <span className="font-display font-bold text-slate-900 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-2.5">
                  <DollarSign className="text-emerald-700" size={16} />
                  Pay School Fees (Ghana Mobile Money)
                </span>

                <form onSubmit={handleMomoPaymentSubmit} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Select Payment Method</label>
                    <select
                      value={payMethod}
                      onChange={(e) => setPayMethod(e.target.value)}
                      className="w-full text-xs border border-slate-200 rounded p-2 focus:ring-1 focus:ring-emerald-800"
                    >
                      <option value="MTN Mobile Money">MTN Mobile Money (MoMo)</option>
                      <option value="Telecel Cash">Telecel Cash</option>
                      <option value="AirtelTigo Cash">AirtelTigo Cash</option>
                      <option value="Bank Card">Debit / Credit Card</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Mobile Money Phone Number</label>
                    <input
                      type="text"
                      required
                      value={payMomoNumber}
                      onChange={(e) => setPayMomoNumber(e.target.value)}
                      className="w-full text-xs border border-slate-200 rounded p-2 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Amount to pay (GH₵)</label>
                    <input
                      type="number"
                      required
                      min="10"
                      placeholder={`e.g. ${currentWard.feeBalance}`}
                      value={payAmount}
                      onChange={(e) => setPayAmount(e.target.value)}
                      className="w-full text-xs border border-slate-200 rounded p-2 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs py-2 rounded shadow transition-all cursor-pointer flex items-center justify-center gap-1"
                  >
                    <Smartphone size={13} />
                    Authorize Fee Transaction
                  </button>
                </form>

                {paymentDone && (
                  <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg p-3 text-center text-xs font-bold animate-pulse">
                    🎉 Transaction successful! Inbound MoMo payload mapped to ward fees balance ledger.
                  </div>
                )}
              </div>

              {/* Outbound Transaction receipts */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
                <span className="font-display font-bold text-slate-900 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-2.5">
                  <CheckCircle className="text-emerald-700" size={16} />
                  MoMo Transaction Receipt History
                </span>

                <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1 text-xs">
                  {wardFees.length > 0 ? (
                    wardFees.map(rec => (
                      <div key={rec.id} className="p-2.5 border border-slate-150 rounded-lg bg-slate-50/50 flex justify-between items-center font-medium">
                        <div>
                          <span className="font-bold text-slate-900">GH₵ {rec.amountPaid}</span>
                          <span className="text-[10px] text-slate-400 block font-mono">Receipt: {rec.receiptNumber}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-slate-500 block font-mono">{rec.paymentMethod}</span>
                          <span className="text-[9px] text-slate-400 font-mono block">{new Date(rec.paymentDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-6 text-slate-400 text-xs italic">
                      No transactions receipts found for this ward profile.
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>

          {/* Feature 4: NyansaiQ Parent Success Advisor & AI Companion */}
          <ParentSuccessDashboard student={currentWard} />

        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-slate-400 text-xs italic">
          No active pupil ward accounts mapped to this parent profile.
        </div>
      )}
    </div>
  );
};
