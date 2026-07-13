import React from "react";

/**
 * NyansaIQ Intelligent Education Platform Skeletons
 * High-fidelity, zero-layout-shift (CLS) skeleton loading states
 * Automatically supports light & dark modes with GPU accelerated transitions
 */

// Global Animation helper styles to put in-line or use tailwind classes
const shimmerClass = "relative overflow-hidden before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_2s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent";

// 1. Root Dashboard Skeleton
export const DashboardSkeleton: React.FC = () => {
  return (
    <div className="space-y-6 animate-pulse" role="status" aria-busy="true" aria-label="Loading workspace dashboard">
      <span className="sr-only">Loading dashboard metrics and statistics...</span>
      
      {/* Top Welcome / Header Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-100/70 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/60">
        <div className="space-y-2.5 w-full md:w-1/2">
          <div className="h-6 bg-slate-300 dark:bg-slate-800 rounded-lg w-3/4"></div>
          <div className="h-3.5 bg-slate-200 dark:bg-slate-850 rounded-md w-1/2"></div>
        </div>
        <div className="h-10 bg-slate-300 dark:bg-slate-800 rounded-xl w-32 shrink-0"></div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 space-y-4"
          >
            <div className="flex justify-between items-center">
              <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded-md w-16"></div>
              <div className="h-8 w-8 bg-slate-100 dark:bg-slate-900 rounded-xl"></div>
            </div>
            <div className="space-y-2">
              <div className="h-7 bg-slate-300 dark:bg-slate-800 rounded-lg w-2/3"></div>
              <div className="h-3 bg-slate-100 dark:bg-slate-900 rounded-md w-1/2"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Bento Layout: Charts & List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Large Chart Area */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 space-y-6">
          <div className="flex justify-between items-center">
            <div className="space-y-2 w-1/3">
              <div className="h-4 bg-slate-300 dark:bg-slate-800 rounded-md w-full"></div>
              <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded-md w-2/3"></div>
            </div>
            <div className="flex gap-2">
              <div className="h-7 w-16 bg-slate-100 dark:bg-slate-900 rounded-lg"></div>
              <div className="h-7 w-16 bg-slate-100 dark:bg-slate-900 rounded-lg"></div>
            </div>
          </div>
          {/* Simulated Chart gridlines */}
          <div className="h-64 border-b border-l border-slate-100 dark:border-slate-900 flex items-end justify-between px-4 pb-2">
            {[30, 45, 60, 25, 70, 55, 90, 40, 80, 50].map((h, idx) => (
              <div
                key={idx}
                style={{ height: `${h}%` }}
                className="w-8 bg-slate-200/80 dark:bg-slate-800/80 rounded-t-md"
              ></div>
            ))}
          </div>
        </div>

        {/* Side Panel Activities */}
        <div className="bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 space-y-6">
          <div className="h-4 bg-slate-300 dark:bg-slate-800 rounded-md w-1/2"></div>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex gap-3 items-start border-b border-slate-50 dark:border-slate-900/50 pb-3 last:border-0 last:pb-0">
                <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-800 shrink-0"></div>
                <div className="space-y-2 w-full">
                  <div className="h-3.5 bg-slate-200 dark:bg-slate-850 rounded-md w-4/5"></div>
                  <div className="h-2.5 bg-slate-150 dark:bg-slate-900 rounded-md w-2/5"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// 2. Table / List View Skeleton
export const TableSkeleton: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 p-6 space-y-6 animate-pulse" role="status" aria-busy="true" aria-label="Loading data ledger">
      <span className="sr-only">Loading records ledger...</span>
      {/* Top filters */}
      <div className="flex justify-between items-center gap-4">
        <div className="h-9 bg-slate-200 dark:bg-slate-850 rounded-xl w-64"></div>
        <div className="flex gap-2">
          <div className="h-9 bg-slate-100 dark:bg-slate-900 rounded-xl w-24"></div>
          <div className="h-9 bg-slate-100 dark:bg-slate-900 rounded-xl w-24"></div>
        </div>
      </div>

      {/* Simulated Table */}
      <div className="overflow-hidden border border-slate-100 dark:border-slate-900 rounded-xl">
        <div className="bg-slate-50 dark:bg-slate-900 px-4 py-3 border-b border-slate-100 dark:border-slate-900 flex justify-between">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-3.5 bg-slate-300 dark:bg-slate-800 rounded-md w-1/6"></div>
          ))}
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-900/60">
          {[1, 2, 3, 4, 5, 6].map((rowIdx) => (
            <div key={rowIdx} className="px-4 py-4 flex justify-between items-center">
              <div className="flex items-center gap-2.5 w-1/6">
                <div className="h-7 w-7 rounded-full bg-slate-200 dark:bg-slate-800"></div>
                <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded-md w-16"></div>
              </div>
              <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded-md w-1/6"></div>
              <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded-md w-1/6"></div>
              <div className="h-3 bg-slate-150 dark:bg-slate-900 rounded-md w-1/6"></div>
              <div className="h-6 bg-slate-200 dark:bg-slate-850 rounded-lg w-20"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 3. AI / Chat Dialog Skeleton
export const AISkeleton: React.FC = () => {
  return (
    <div className="flex gap-3 max-w-[85%] mr-auto animate-pulse" role="status" aria-busy="true" aria-label="NyansaIQ AI Engine reasoning">
      <span className="sr-only">AI intelligence module processing data insights...</span>
      <div className="w-8 h-8 rounded-full bg-indigo-600 shrink-0 flex items-center justify-center text-white text-[10px] font-extrabold shadow">AI</div>
      <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 p-4 rounded-2xl rounded-tl-none space-y-3.5 w-full">
        <div className="space-y-2">
          <div className="h-3.5 bg-slate-300 dark:bg-slate-800 rounded-md w-11/12"></div>
          <div className="h-3.5 bg-slate-300 dark:bg-slate-800 rounded-md w-full"></div>
          <div className="h-3.5 bg-slate-200 dark:bg-slate-850 rounded-md w-4/5"></div>
        </div>
        <div className="flex gap-3 border-t border-slate-100 dark:border-slate-850 pt-3">
          <div className="h-14 bg-slate-100 dark:bg-slate-800 rounded-xl w-1/2"></div>
          <div className="h-14 bg-slate-100 dark:bg-slate-800 rounded-xl w-1/2"></div>
        </div>
        <div className="h-3 bg-slate-150 dark:bg-slate-900 rounded-md w-1/3"></div>
      </div>
    </div>
  );
};

// 4. Student Portfolio / Profile Skeleton
export const ProfileSkeleton: React.FC = () => {
  return (
    <div className="space-y-6 animate-pulse" role="status" aria-busy="true" aria-label="Loading student profile dossier">
      <span className="sr-only">Compiling academic history and BECE outcomes projections...</span>
      
      {/* Profile Header */}
      <div className="bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 flex flex-col md:flex-row gap-6 items-center">
        <div className="h-20 w-20 rounded-full bg-slate-300 dark:bg-slate-800 shrink-0"></div>
        <div className="space-y-2.5 w-full text-center md:text-left">
          <div className="h-5 bg-slate-300 dark:bg-slate-800 rounded-lg w-48 mx-auto md:mx-0"></div>
          <div className="h-3.5 bg-slate-200 dark:bg-slate-850 rounded-md w-36 mx-auto md:mx-0"></div>
          <div className="h-3 bg-slate-150 dark:bg-slate-900 rounded-md w-64 mx-auto md:mx-0"></div>
        </div>
      </div>

      {/* Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 space-y-4">
          <div className="h-4 bg-slate-300 dark:bg-slate-800 rounded-md w-1/3 border-b pb-1"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex justify-between">
                <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded-md w-24"></div>
                <div className="h-3 bg-slate-300 dark:bg-slate-800 rounded-md w-32"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 space-y-4">
          <div className="h-4 bg-slate-300 dark:bg-slate-800 rounded-md w-1/3"></div>
          <div className="h-32 bg-slate-100 dark:bg-slate-900/60 rounded-xl"></div>
        </div>
      </div>
    </div>
  );
};

// 5. Student Registers & Admissions Form Skeleton
export const StudentRegistersSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse" role="status" aria-busy="true" aria-label="Loading student registers">
      {/* Admissions register Form Column */}
      <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200/60 dark:border-slate-800/60 p-5 space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-900 pb-3">
          <div className="h-5 w-5 rounded bg-slate-200 dark:bg-slate-800"></div>
          <div className="h-4 bg-slate-300 dark:bg-slate-800 rounded w-2/3"></div>
        </div>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="space-y-1.5">
              <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded w-1/3"></div>
              <div className="h-8 bg-slate-100 dark:bg-slate-900 rounded w-full"></div>
            </div>
          ))}
          <div className="h-9 bg-slate-300 dark:bg-slate-800 rounded-lg w-full mt-4"></div>
        </div>
      </div>

      {/* Student list Roster Column */}
      <div className="lg:col-span-2 bg-white dark:bg-slate-950 rounded-xl border border-slate-200/60 dark:border-slate-800/60 p-5 space-y-4">
        <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-900 pb-3">
          <div className="h-4 bg-slate-300 dark:bg-slate-800 rounded w-1/3"></div>
          <div className="h-7 bg-slate-100 dark:bg-slate-900 rounded-lg w-44"></div>
        </div>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((row) => (
            <div key={row} className="p-3 border border-slate-100 dark:border-slate-900 rounded-lg flex justify-between items-center">
              <div className="flex items-center gap-2.5 w-1/3">
                <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-800"></div>
                <div className="space-y-1.5 w-32">
                  <div className="h-3 bg-slate-300 dark:bg-slate-800 rounded"></div>
                  <div className="h-2.5 bg-slate-150 dark:bg-slate-900 rounded w-3/4"></div>
                </div>
              </div>
              <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded w-16"></div>
              <div className="h-5 bg-slate-200 dark:bg-slate-850 rounded w-24"></div>
              <div className="h-5 bg-slate-100 dark:bg-slate-900 rounded w-8"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 6. Faculty & Staff Cards Skeleton
export const FacultyStaffSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse" role="status" aria-busy="true" aria-label="Loading faculty list">
      {/* Registration form left column */}
      <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200/60 dark:border-slate-800/60 p-5 space-y-4">
        <div className="h-4 bg-slate-300 dark:bg-slate-850 rounded w-1/2 mb-2"></div>
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="space-y-1">
              <div className="h-3 bg-slate-150 dark:bg-slate-900 rounded w-24"></div>
              <div className="h-8 bg-slate-50 dark:bg-slate-900 rounded w-full"></div>
            </div>
          ))}
          <div className="h-9 bg-slate-300 dark:bg-slate-800 rounded-lg w-full"></div>
        </div>
      </div>

      {/* Faculty Cards right column */}
      <div className="lg:col-span-2 space-y-4">
        <div className="h-4 bg-slate-300 dark:bg-slate-850 rounded w-1/4 mb-3"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white dark:bg-slate-950 rounded-xl border border-slate-150 dark:border-slate-850 p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded bg-slate-200 dark:bg-slate-800"></div>
                <div className="space-y-1.5 w-full">
                  <div className="h-3.5 bg-slate-300 dark:bg-slate-850 rounded w-3/4"></div>
                  <div className="h-2.5 bg-slate-200 dark:bg-slate-900 rounded w-1/2"></div>
                </div>
              </div>
              <div className="border-t border-slate-100 dark:border-slate-900 pt-2.5 space-y-2">
                <div className="h-2.5 bg-slate-150 dark:bg-slate-900 rounded w-4/5"></div>
                <div className="h-2.5 bg-slate-150 dark:bg-slate-900 rounded w-2/3"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 7. Role Based Access (RBAC) Matrix Skeleton
export const RBACSkeleton: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200/60 dark:border-slate-800/60 p-5 space-y-5 animate-pulse" role="status" aria-busy="true" aria-label="Loading platform security protocols">
      <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-900 pb-3">
        <div className="space-y-1.5 w-1/3">
          <div className="h-4 bg-slate-300 dark:bg-slate-800 rounded"></div>
          <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded w-2/3"></div>
        </div>
        <div className="h-8 bg-slate-100 dark:bg-slate-900 rounded w-36"></div>
      </div>

      <div className="space-y-3.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex justify-between items-center p-3 border border-slate-100 dark:border-slate-900/60 rounded-xl">
            <div className="space-y-1 w-1/2">
              <div className="h-3.5 bg-slate-300 dark:bg-slate-800 rounded w-1/3"></div>
              <div className="h-2.5 bg-slate-150 dark:bg-slate-900 rounded w-3/4"></div>
            </div>
            <div className="h-5 w-10 bg-slate-200 dark:bg-slate-850 rounded-full"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 8. Billing, Subscription & Invoices Skeleton
export const BillingSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse" role="status" aria-busy="true" aria-label="Loading SaaS accounting details">
      {/* Subscription cards stack */}
      <div className="space-y-5">
        <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-150 p-4 space-y-3">
          <div className="h-4 bg-slate-300 dark:bg-slate-800 rounded w-1/2"></div>
          <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded w-3/4"></div>
          <div className="space-y-2 pt-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-7 bg-slate-50 dark:bg-slate-900 rounded w-full border border-slate-100"></div>
            ))}
          </div>
        </div>
      </div>

      {/* MOMO billing simulator & Invoice Table */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200/60 dark:border-slate-800/60 p-5 space-y-4">
          <div className="h-4 bg-slate-300 dark:bg-slate-800 rounded w-1/3 pb-1 border-b"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
            <div className="h-10 bg-slate-50 dark:bg-slate-900 rounded"></div>
            <div className="h-10 bg-slate-50 dark:bg-slate-900 rounded"></div>
            <div className="h-10 bg-slate-50 dark:bg-slate-900 rounded"></div>
          </div>
          <div className="h-9 bg-slate-300 dark:bg-slate-800 rounded w-full"></div>
        </div>

        {/* Ledger Table */}
        <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200/60 dark:border-slate-800/60 p-5 space-y-3">
          <div className="h-4 bg-slate-300 dark:bg-slate-800 rounded w-1/4"></div>
          <div className="h-32 bg-slate-50 dark:bg-slate-900/60 rounded"></div>
        </div>
      </div>
    </div>
  );
};

// 9. AI Student Interventions Board Skeleton
export const AIInterventionsSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse" role="status" aria-busy="true" aria-label="Analyzing student continuous academic risks">
      {/* Student active risks listing */}
      <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 p-4 space-y-4 h-fit">
        <div className="h-4 bg-slate-300 dark:bg-slate-800 rounded w-2/3 border-b pb-2"></div>
        <div className="space-y-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-3 bg-slate-50 dark:bg-slate-900 border rounded-lg space-y-2">
              <div className="flex justify-between">
                <div className="h-3 bg-slate-300 rounded w-1/2"></div>
                <div className="h-2.5 bg-slate-200 rounded w-12"></div>
              </div>
              <div className="h-2.5 bg-slate-150 rounded w-1/3"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Ongoing active intervention plans */}
      <div className="lg:col-span-2 bg-white dark:bg-slate-950 rounded-xl border border-slate-200/60 dark:border-slate-800/60 p-5 space-y-5">
        <div className="flex justify-between items-center border-b pb-2">
          <div className="h-4 bg-slate-300 dark:bg-slate-850 rounded w-1/3"></div>
          <div className="h-6 bg-slate-100 rounded w-20"></div>
        </div>
        <div className="space-y-4">
          {[1, 2].map((idx) => (
            <div key={idx} className="p-4 border rounded-xl space-y-3">
              <div className="flex justify-between items-start">
                <div className="space-y-1.5 w-1/2">
                  <div className="h-3.5 bg-slate-300 dark:bg-slate-800 rounded"></div>
                  <div className="h-2.5 bg-slate-150 dark:bg-slate-900 rounded w-2/3"></div>
                </div>
                <div className="h-7 bg-slate-100 rounded w-24"></div>
              </div>
              <div className="grid grid-cols-4 gap-2 border-t pt-3">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="p-2 bg-slate-50 dark:bg-slate-900 rounded text-center space-y-1.5">
                    <div className="h-2 bg-slate-200 rounded mx-auto w-10"></div>
                    <div className="h-2 bg-slate-150 rounded mx-auto w-16"></div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 10. School Health Index Diagnostician Skeleton
export const SchoolHealthSkeleton: React.FC = () => {
  return (
    <div className="space-y-6 animate-pulse" role="status" aria-busy="true" aria-label="Calculating School Performance Indices">
      <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200/60 p-5 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2.5 text-center md:text-left w-full md:w-2/3">
          <div className="h-5 bg-slate-300 dark:bg-slate-800 rounded w-1/2"></div>
          <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded w-3/4"></div>
        </div>
        {/* Big circular health score gauge */}
        <div className="h-24 w-24 rounded-full border-4 border-slate-200/80 dark:border-slate-800 flex items-center justify-center shrink-0">
          <div className="h-16 w-16 bg-slate-100 rounded-full"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white dark:bg-slate-950 p-4 rounded-xl border border-slate-150 space-y-3">
            <div className="h-3.5 bg-slate-300 dark:bg-slate-800 rounded w-1/2"></div>
            <div className="h-2 bg-slate-100 dark:bg-slate-900 rounded w-full"></div>
            <div className="space-y-1.5 pt-2">
              <div className="h-2.5 bg-slate-150 dark:bg-slate-900 rounded w-3/4"></div>
              <div className="h-2.5 bg-slate-150 dark:bg-slate-900 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 11. Custom Subjects & School Timetable Planners Skeleton
export const SubjectsTimetableSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse" role="status" aria-busy="true" aria-label="Loading subject matrices">
      <div className="bg-white dark:bg-slate-950 p-5 rounded-xl border border-slate-200 space-y-4">
        <div className="h-4 bg-slate-300 dark:bg-slate-800 rounded w-2/3 border-b pb-2"></div>
        <div className="space-y-3">
          <div className="h-8 bg-slate-50 rounded"></div>
          <div className="h-8 bg-slate-50 rounded"></div>
          <div className="h-8 bg-slate-50 rounded"></div>
          <div className="h-9 bg-slate-300 rounded w-full mt-4"></div>
        </div>
      </div>

      <div className="lg:col-span-2 bg-white dark:bg-slate-950 p-5 rounded-xl border border-slate-200/60 space-y-4">
        <div className="h-4 bg-slate-300 rounded w-1/3"></div>
        <div className="grid grid-cols-5 gap-2.5">
          {[1, 2, 3, 4, 5].map((day) => (
            <div key={day} className="space-y-2 text-center">
              <div className="h-5 bg-slate-100 rounded w-16 mx-auto"></div>
              <div className="h-10 bg-slate-50 dark:bg-slate-900 rounded"></div>
              <div className="h-10 bg-slate-50 dark:bg-slate-900 rounded"></div>
              <div className="h-10 bg-slate-50 dark:bg-slate-900 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 12. NyansaiQ AI Consultant Conversation Skeleton
export const AIConsultantSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 animate-pulse" role="status" aria-busy="true" aria-label="NyansaIQ AI Consultant Engine processing school ledger">
      {/* Historical Query prompts sidebar */}
      <div className="bg-white dark:bg-slate-950 rounded-xl border p-4 space-y-3 h-fit hidden lg:block">
        <div className="h-3.5 bg-slate-300 rounded w-2/3 mb-2"></div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-7 bg-slate-50 dark:bg-slate-900 rounded border border-slate-100"></div>
        ))}
      </div>

      {/* Core chat window block */}
      <div className="lg:col-span-3 bg-white dark:bg-slate-950 rounded-xl border border-slate-200/60 p-5 space-y-5">
        <div className="flex items-center gap-2 border-b pb-3">
          <div className="h-6 w-6 rounded bg-slate-200"></div>
          <div className="h-4 bg-slate-300 rounded w-44"></div>
        </div>

        {/* Message bubble streams */}
        <div className="space-y-4 h-[300px] overflow-hidden pr-1">
          <div className="flex gap-2 max-w-[70%] ml-auto">
            <div className="bg-slate-100 rounded-lg p-3 w-full">
              <div className="h-2.5 bg-slate-200 rounded w-full"></div>
            </div>
          </div>
          <div className="flex gap-2 max-w-[85%] mr-auto">
            <div className="h-6 w-6 rounded-full bg-slate-200"></div>
            <div className="bg-slate-50 rounded-lg p-3 w-full space-y-2">
              <div className="h-2.5 bg-slate-300 rounded w-full"></div>
              <div className="h-2.5 bg-slate-300 rounded w-5/6"></div>
              <div className="h-2.5 bg-slate-200 rounded w-2/3"></div>
            </div>
          </div>
        </div>

        {/* Input box */}
        <div className="flex gap-2 pt-3 border-t">
          <div className="h-8 bg-slate-50 rounded w-full"></div>
          <div className="h-8 bg-slate-300 rounded w-16"></div>
        </div>
      </div>
    </div>
  );
};

// 13. Grade Corrections Desk Audit Skeleton
export const GradeCorrectionsSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse" role="status" aria-busy="true" aria-label="Inspecting continuous assessment logs">
      {/* Change Requests Queue List */}
      <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 p-4 space-y-4 h-fit">
        <div className="h-4 bg-slate-300 dark:bg-slate-800 rounded w-2/3 border-b pb-2"></div>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-3 bg-slate-50/60 rounded-lg space-y-1.5">
              <div className="h-2.5 bg-slate-200 rounded w-1/3"></div>
              <div className="h-3 bg-slate-300 rounded w-3/4"></div>
              <div className="h-2.5 bg-slate-150 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison detailed window panel */}
      <div className="lg:col-span-2 bg-white dark:bg-slate-950 rounded-xl border p-5 space-y-4">
        <div className="h-4 bg-slate-300 rounded w-1/3"></div>
        <div className="h-32 bg-slate-50 dark:bg-slate-900 rounded"></div>
        <div className="flex justify-end gap-2.5 pt-4 border-t">
          <div className="h-8 bg-slate-100 rounded w-24"></div>
          <div className="h-8 bg-slate-300 rounded w-28"></div>
        </div>
      </div>
    </div>
  );
};

// 14. Report Designer Hub Workspace Skeleton
export const ReportDesignerSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse" role="status" aria-busy="true" aria-label="Designing custom report branding">
      {/* Branding configurations sidebar */}
      <div className="bg-white dark:bg-slate-950 rounded-xl border p-5 space-y-4">
        <div className="h-4 bg-slate-300 rounded w-2/3 border-b pb-2"></div>
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="space-y-1.5">
              <div className="h-2.5 bg-slate-200 rounded w-1/4"></div>
              <div className="h-8 bg-slate-50 rounded"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Preview designer canvas layout area */}
      <div className="lg:col-span-2 bg-white dark:bg-slate-950 rounded-xl border p-5 space-y-4">
        <div className="flex justify-between items-center border-b pb-3">
          <div className="h-4 bg-slate-300 rounded w-1/3"></div>
          <div className="flex gap-1.5">
            <div className="h-6 w-16 bg-slate-100 rounded"></div>
            <div className="h-6 w-16 bg-slate-150 rounded"></div>
          </div>
        </div>
        <div className="h-72 bg-slate-50 dark:bg-slate-900 rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center">
          <div className="space-y-2 text-center">
            <div className="h-8 w-8 bg-slate-200 rounded-full mx-auto"></div>
            <div className="h-3 bg-slate-200 rounded w-36 mx-auto"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
