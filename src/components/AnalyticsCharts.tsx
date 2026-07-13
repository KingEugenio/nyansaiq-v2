import React, { useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";
import { Download, Filter, TrendingUp, Calendar, RefreshCw } from "lucide-react";

// Color definitions matching NyansaIQ theme
const COLORS = {
  emerald: ["#022c22", "#064e3b", "#0f766e", "#134e4a", "#115e59"],
  accents: ["#f59e0b", "#3b82f6", "#10b981", "#ef4444", "#8b5cf6", "#ec4899"],
  slate: ["#0f172a", "#1e293b", "#334155", "#475569", "#64748b"]
};

// Simple utility to download CSV data
const downloadCSV = (data: any[], filename: string) => {
  if (!data || !data.length) return;
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(","),
    ...data.map(row => headers.map(fieldName => JSON.stringify(row[fieldName])).join(","))
  ].join("\r\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// -------------------------------------------------------------
// 1. SaaS Revenue & Growth Chart (Super Admin)
// -------------------------------------------------------------
export const SaaSRevenueChart: React.FC = () => {
  const [timeframe, setTimeframe] = useState<"6m" | "1y">("6m");

  const fullData = [
    { name: "Jan 2026", revenue: 1400, schools: 4, outstanding: 250 },
    { name: "Feb 2026", revenue: 2150, schools: 5, outstanding: 250 },
    { name: "Mar 2026", revenue: 3200, schools: 8, outstanding: 500 },
    { name: "Apr 2026", revenue: 4500, schools: 11, outstanding: 750 },
    { name: "May 2026", revenue: 5800, schools: 14, outstanding: 1000 },
    { name: "Jun 2026", revenue: 7200, schools: 18, outstanding: 1200 },
    { name: "Jul 2026", revenue: 8900, schools: 22, outstanding: 1400 },
    { name: "Aug 2026", revenue: 10500, schools: 25, outstanding: 1600 },
    { name: "Sep 2026", revenue: 12400, schools: 29, outstanding: 1800 },
    { name: "Oct 2026", revenue: 14200, schools: 33, outstanding: 2000 },
    { name: "Nov 2026", revenue: 16100, schools: 36, outstanding: 2200 },
    { name: "Dec 2026", revenue: 18500, schools: 40, outstanding: 2500 }
  ];

  const chartData = timeframe === "6m" ? fullData.slice(0, 6) : fullData;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
        <div>
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
            <TrendingUp size={16} className="text-emerald-800" />
            SaaS Platform Revenue & Subscription Growth
          </h3>
          <p className="text-xs text-slate-500">Continuous billing, licensing renewals, and customer growth trends</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={timeframe}
            onChange={(e: any) => setTimeframe(e.target.value)}
            className="text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1.5 rounded-lg border-none focus:outline-none focus:ring-1 focus:ring-emerald-800 cursor-pointer"
          >
            <option value="6m">Last 6 Months</option>
            <option value="1y">Full Year Forecast</option>
          </select>
          <button
            onClick={() => downloadCSV(chartData, "SaaS_Revenue_Growth")}
            className="text-xs font-semibold bg-emerald-50 text-emerald-800 hover:bg-emerald-100 px-2.5 py-1.5 rounded-lg flex items-center gap-1"
          >
            <Download size={12} />
            CSV
          </button>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0f766e" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#0f766e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#64748b" }} stroke="#cbd5e1" />
            <YAxis tick={{ fontSize: 10, fill: "#64748b" }} stroke="#cbd5e1" />
            <Tooltip
              contentStyle={{ background: "#0f172a", borderRadius: "8px", color: "#fff", border: "none", fontSize: "11px" }}
              labelClassName="font-bold text-amber-400"
            />
            <Legend wrapperStyle={{ fontSize: "10px", marginTop: "10px" }} />
            <Area type="monotone" dataKey="revenue" name="SaaS Revenue (GH₵)" stroke="#0f766e" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
            <Line type="monotone" dataKey="outstanding" name="Outstanding (GH₵)" stroke="#f59e0b" strokeWidth={1.5} dot={{ r: 3 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// -------------------------------------------------------------
// 2. SaaS Tenant Subscription Tiers (Super Admin Donut)
// -------------------------------------------------------------
interface SaasTiersChartProps {
  schoolsCount: number;
  basicCount: number;
  premiumCount: number;
  proCount: number;
}

export const SaasTiersChart: React.FC<SaasTiersChartProps> = ({ schoolsCount, basicCount, premiumCount, proCount }) => {
  const data = [
    { name: "Pro Plan (GH₵1200)", value: proCount, color: "#064e3b" },
    { name: "Premium Plan (GH₵500)", value: premiumCount, color: "#0f766e" },
    { name: "Basic Plan (GH₵250)", value: basicCount, color: "#f59e0b" }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Subscription Tiers Breakdown</h3>
            <p className="text-xs text-slate-500">Distribution of schools across licensing brackets</p>
          </div>
          <button
            onClick={() => downloadCSV(data, "Subscription_Tiers_Breakdown")}
            className="p-1 rounded bg-slate-50 text-slate-400 hover:text-slate-600"
            title="Export CSV"
          >
            <Download size={14} />
          </button>
        </div>
      </div>

      <div className="h-44 w-full flex items-center justify-center relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={70}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ fontSize: "11px", background: "#1e293b", color: "#fff", borderRadius: "6px", border: "none" }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute text-center">
          <div className="text-xl font-extrabold text-slate-800">{schoolsCount}</div>
          <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Total Schools</div>
        </div>
      </div>

      <div className="space-y-1.5 mt-2">
        {data.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 font-medium text-slate-600">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              {item.name}
            </div>
            <span className="font-bold text-slate-900">
              {item.value} {item.value === 1 ? "school" : "schools"} ({schoolsCount ? Math.round((item.value / schoolsCount) * 100) : 0}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// -------------------------------------------------------------
// 3. School Fees Collection & Financial Forecasts (School Admin)
// -------------------------------------------------------------
interface SchoolFeeChartProps {
  paidAmount: number;
  unpaidAmount: number;
  overdueAmount: number;
  isPremiumOrPro: boolean;
}

export const SchoolFeeChart: React.FC<SchoolFeeChartProps> = ({ paidAmount, unpaidAmount, overdueAmount, isPremiumOrPro }) => {
  const [filter, setFilter] = useState<"status" | "method">("status");

  const dataStatus = [
    { name: "Fees Paid", amount: paidAmount, color: "#10b981" },
    { name: "Unpaid / Outstanding", amount: unpaidAmount, color: "#3b82f6" },
    { name: "Overdue Receivables", amount: overdueAmount, color: "#ef4444" }
  ];

  const dataMethod = [
    { name: "MTN Mobile Money", amount: paidAmount * 0.65, color: "#f59e0b" },
    { name: "Bank Transfer", amount: paidAmount * 0.25, color: "#3b82f6" },
    { name: "Cash Lodgments", amount: paidAmount * 0.1, color: "#10b981" }
  ];

  const currentData = filter === "status" ? dataStatus : dataMethod;
  const totalFinancialPool = paidAmount + unpaidAmount + overdueAmount;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
        <div>
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1">
            School Fee Recovery & Cashflow Ledger
          </h3>
          <p className="text-xs text-slate-500">Interactive financial ratios based on real student receipts</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setFilter("status")}
            className={`text-[10px] px-2.5 py-1 rounded font-bold transition-all ${
              filter === "status" ? "bg-emerald-950 text-white" : "bg-slate-100 hover:bg-slate-200 text-slate-600"
            }`}
          >
            Payment Status
          </button>
          <button
            onClick={() => setFilter("method")}
            className={`text-[10px] px-2.5 py-1 rounded font-bold transition-all ${
              filter === "method" ? "bg-emerald-950 text-white" : "bg-slate-100 hover:bg-slate-200 text-slate-600"
            }`}
          >
            MoMo vs Bank Gateway
          </button>
          <button
            onClick={() => downloadCSV(currentData, `School_Fee_Recovery_${filter}`)}
            className="p-1 rounded bg-slate-50 text-slate-400 hover:text-slate-600"
            title="Download CSV"
          >
            <Download size={13} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
        {/* KPI Panel */}
        <div className="md:col-span-2 space-y-3.5 border-r border-slate-100 pr-2">
          <div>
            <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Estimated Recovery Pool</div>
            <div className="text-2xl font-black text-slate-900 mt-0.5">GH₵ {totalFinancialPool.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Actual Value Recovered</div>
            <div className="text-xl font-black text-emerald-700 mt-0.5">GH₵ {paidAmount.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Unrealized Receivables</div>
            <div className="text-xl font-black text-rose-600 mt-0.5">GH₵ {(unpaidAmount + overdueAmount).toLocaleString()}</div>
          </div>
          <div>
            <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">School Health Indicator</div>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-600 h-full rounded-full transition-all duration-1000"
                  style={{ width: `${totalFinancialPool ? Math.round((paidAmount / totalFinancialPool) * 100) : 0}%` }}
                />
              </div>
              <span className="text-xs font-extrabold text-emerald-800">
                {totalFinancialPool ? Math.round((paidAmount / totalFinancialPool) * 100) : 0}%
              </span>
            </div>
          </div>
        </div>

        {/* Recharts Column */}
        <div className="md:col-span-3 h-52 w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={currentData} margin={{ top: 15, right: 10, left: -25, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 9, fill: "#64748b" }} stroke="#cbd5e1" />
              <YAxis tick={{ fontSize: 9, fill: "#64748b" }} stroke="#cbd5e1" />
              <Tooltip
                cursor={{ fill: "rgba(15, 118, 110, 0.05)" }}
                contentStyle={{ background: "#0f172a", borderRadius: "8px", color: "#fff", border: "none", fontSize: "10px" }}
              />
              <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                {currentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

// -------------------------------------------------------------
// 4. Student BECE Forecast Scores Chart (Teacher / Student)
// -------------------------------------------------------------
interface StudentScoresHistoryChartProps {
  studentName: string;
  scores: {
    Mathematics: { f1: number; f2: number; f3Mock: number };
    IntegratedScience: { f1: number; f2: number; f3Mock: number };
    EnglishLanguage: { f1: number; f2: number; f3Mock: number };
    SocialStudies: { f1: number; f2: number; f3Mock: number };
  };
}

export const StudentScoresHistoryChart: React.FC<StudentScoresHistoryChartProps> = ({ studentName, scores }) => {
  const [selectedSubject, setSelectedSubject] = useState<keyof typeof scores>("Mathematics");

  const subjData = scores[selectedSubject] || { f1: 75, f2: 75, f3Mock: 75 };

  const data = [
    { name: "Form 1 Terminal", score: subjData.f1, passing: 50, target: 85 },
    { name: "Form 2 Terminal", score: subjData.f2, passing: 50, target: 85 },
    { name: "Form 3 Mock Exam", score: subjData.f3Mock, passing: 50, target: 85 }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
        <div>
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
            <TrendingUp size={15} className="text-emerald-800" />
            Continuous Assessment (SBA) Trend & Forecast
          </h3>
          <p className="text-xs text-slate-500">Track {studentName}&apos;s marks over terms against target thresholds</p>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <select
            value={selectedSubject}
            onChange={(e: any) => setSelectedSubject(e.target.value)}
            className="text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 px-2 py-1.5 rounded-lg border-none focus:outline-none focus:ring-1 focus:ring-emerald-800"
          >
            {Object.keys(scores).map(subj => (
              <option key={subj} value={subj}>{subj.replace(/([A-Z])/g, " $1")}</option>
            ))}
          </select>
          <button
            onClick={() => downloadCSV(data, `${studentName}_${selectedSubject}_trend`)}
            className="p-1.5 rounded bg-slate-50 text-slate-400 hover:text-slate-600"
            title="Export CSV"
          >
            <Download size={13} />
          </button>
        </div>
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#64748b" }} stroke="#cbd5e1" />
            <YAxis tick={{ fontSize: 10, fill: "#64748b" }} stroke="#cbd5e1" domain={[0, 100]} />
            <Tooltip contentStyle={{ background: "#0f172a", borderRadius: "8px", color: "#fff", border: "none", fontSize: "11px" }} />
            <Legend wrapperStyle={{ fontSize: "10px", marginTop: "10px" }} />
            <Line type="monotone" dataKey="score" name="Continuous Assessment Score" stroke="#0f766e" strokeWidth={3} activeDot={{ r: 8 }} dot={{ r: 5 }} />
            <Line type="monotone" dataKey="target" name="Aggregate 1 Target (85%)" stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
            <Line type="monotone" dataKey="passing" name="WAEC Passing Line (50%)" stroke="#ef4444" strokeWidth={1.5} strokeDasharray="3 3" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// -------------------------------------------------------------
// 5. School Attendance Rate and Behavior Distribution (School Admin)
// -------------------------------------------------------------
interface SchoolAttendanceChartProps {
  studentsList: any[];
}

export const SchoolAttendanceChart: React.FC<SchoolAttendanceChartProps> = ({ studentsList }) => {
  // Group students by grade and calculate average attendance
  const gradeSummary = studentsList.reduce((acc: any, student) => {
    const grade = student.grade || "Unassigned";
    if (!acc[grade]) {
      acc[grade] = { total: 0, count: 0 };
    }
    acc[grade].total += student.attendancePercentage || 95;
    acc[grade].count += 1;
    return acc;
  }, {});

  const data = Object.keys(gradeSummary).map(grade => ({
    name: grade,
    attendance: Math.round(gradeSummary[grade].total / gradeSummary[grade].count),
    target: 95
  })).sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="font-bold text-slate-900 text-sm">Attendance Metrics by Grade</h3>
          <p className="text-xs text-slate-500">Form level averages compared to WAEC SLA targets (95%)</p>
        </div>
        <button
          onClick={() => downloadCSV(data, "School_Attendance_by_Grade")}
          className="p-1 rounded bg-slate-50 text-slate-400 hover:text-slate-600"
          title="Export CSV"
        >
          <Download size={13} />
        </button>
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#64748b" }} stroke="#cbd5e1" />
            <YAxis tick={{ fontSize: 10, fill: "#64748b" }} stroke="#cbd5e1" domain={[50, 100]} />
            <Tooltip contentStyle={{ background: "#0f172a", borderRadius: "8px", color: "#fff", border: "none", fontSize: "11px" }} />
            <Legend wrapperStyle={{ fontSize: "10px", marginTop: "10px" }} />
            <Bar dataKey="attendance" name="Average Attendance Rate (%)" fill="#0f766e" radius={[4, 4, 0, 0]} barSize={35} />
            <Line type="monotone" dataKey="target" name="School Compliance Bar" stroke="#f59e0b" strokeWidth={2} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
