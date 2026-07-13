import React, { useState } from "react";
import { 
  BookOpen, 
  Plus, 
  Archive, 
  CheckCircle2, 
  XCircle, 
  Edit3, 
  Sliders, 
  Layers, 
  Calendar, 
  Filter, 
  Trash2,
  Undo
} from "lucide-react";
import { CustomSubject, Department } from "../types";

interface SubjectManagementSystemProps {
  customSubjects: CustomSubject[];
  departments: Department[];
  schoolId: string;
  onAddSubject: (subject: Omit<CustomSubject, "id">) => void;
  onUpdateSubject: (id: string, updates: Partial<CustomSubject>) => void;
}

export const SubjectManagementSystem: React.FC<SubjectManagementSystemProps> = ({
  customSubjects,
  departments,
  schoolId,
  onAddSubject,
  onUpdateSubject
}) => {
  const [filterCategory, setFilterCategory] = useState<"All" | "Core" | "Elective" | "Custom">("All");
  const [filterStatus, setFilterStatus] = useState<"All" | "Active" | "Archived">("All");
  const [isAddOpen, setIsAddOpen] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [category, setCategory] = useState<CustomSubject["category"]>("Custom");
  const [assignedClasses, setAssignedClasses] = useState<string[]>(["JHS 3"]);
  const [assignedDepts, setAssignedDepts] = useState<string[]>([]);
  const [academicYear, setAcademicYear] = useState("2025/2026");
  const [weighting, setWeighting] = useState<number>(100);

  const availableClasses = ["JHS 1", "JHS 2", "JHS 3"];

  const filteredSubjects = customSubjects.filter(sub => {
    if (sub.schoolId !== schoolId) return false;
    if (filterCategory !== "All" && sub.category !== filterCategory) return false;
    if (filterStatus !== "All" && sub.status !== filterStatus) return false;
    return true;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !code) return;

    onAddSubject({
      schoolId,
      name,
      code: code.toUpperCase().replace(/\s/g, ""),
      category,
      status: "Active",
      assignedClasses,
      assignedDepartments: assignedDepts,
      academicYear,
      weighting,
      isGESPreloaded: false
    });

    // Reset Form
    setName("");
    setCode("");
    setCategory("Custom");
    setAssignedClasses(["JHS 3"]);
    setAssignedDepts([]);
    setWeighting(100);
    setIsAddOpen(false);
  };

  const toggleClassSelection = (cls: string) => {
    if (assignedClasses.includes(cls)) {
      setAssignedClasses(assignedClasses.filter(c => c !== cls));
    } else {
      setAssignedClasses([...assignedClasses, cls]);
    }
  };

  const toggleDeptSelection = (deptName: string) => {
    if (assignedDepts.includes(deptName)) {
      setAssignedDepts(assignedDepts.filter(d => d !== deptName));
    } else {
      setAssignedDepts([...assignedDepts, deptName]);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-6 text-xs" id="subject-mgmt-system">
      <div className="flex justify-between items-center border-b border-slate-100 pb-3 flex-wrap gap-3">
        <div>
          <h3 className="font-display font-bold text-slate-900 text-base flex items-center gap-1.5">
            <BookOpen className="text-emerald-800" size={18} />
            Subject Management Registry
          </h3>
          <p className="text-slate-500 text-[11px]">Configure preloaded West African/GES core syllabi, declare custom subjects, group classes, and adjust weights.</p>
        </div>
        <button
          onClick={() => setIsAddOpen(!isAddOpen)}
          className="bg-emerald-800 hover:bg-emerald-950 text-white font-bold py-1.5 px-3 rounded-lg flex items-center gap-1.5 cursor-pointer shadow-sm text-[11px] transition-all"
        >
          <Plus size={14} />
          {isAddOpen ? "Close Registry Form" : "Declare Custom Subject"}
        </button>
      </div>

      {isAddOpen && (
        <form onSubmit={handleSubmit} className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-4 animate-fade-in">
          <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1">
            <Sliders size={14} className="text-amber-500" />
            Subject Provisioning Entry
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="block font-bold text-slate-700">Subject Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Information Technology"
                className="w-full bg-white border border-slate-200 rounded p-2 focus:outline-none focus:ring-1 focus:ring-emerald-800"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="block font-bold text-slate-700">Subject Short Code</label>
              <input
                type="text"
                value={code}
                onChange={e => setCode(e.target.value)}
                placeholder="e.g. ICT"
                className="w-full bg-white border border-slate-200 rounded p-2 focus:outline-none focus:ring-1 focus:ring-emerald-800"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="block font-bold text-slate-700">Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as any)}
                className="w-full bg-white border border-slate-200 rounded p-2 focus:outline-none"
              >
                <option value="Core">Core GES Subject</option>
                <option value="Elective">Elective GES Subject</option>
                <option value="Custom">Custom Institutional Subject</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="block font-bold text-slate-700">Target Grade Levels</label>
              <div className="flex gap-2">
                {availableClasses.map(cls => (
                  <button
                    type="button"
                    key={cls}
                    onClick={() => toggleClassSelection(cls)}
                    className={`py-1 px-2.5 rounded font-bold border transition-all ${
                      assignedClasses.includes(cls)
                        ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                        : "bg-white text-slate-500 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {cls}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block font-bold text-slate-700">Assigned Department</label>
              <div className="flex flex-wrap gap-1.5">
                {departments.map(dept => (
                  <button
                    type="button"
                    key={dept.id}
                    onClick={() => toggleDeptSelection(dept.name)}
                    className={`py-0.5 px-2 rounded text-[10px] border transition-all ${
                      assignedDepts.includes(dept.name)
                        ? "bg-amber-50 text-amber-800 border-amber-300 font-bold"
                        : "bg-white text-slate-500 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {dept.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="block font-bold text-slate-700">Academic Year</label>
                <input
                  type="text"
                  value={academicYear}
                  onChange={e => setAcademicYear(e.target.value)}
                  placeholder="2025/2026"
                  className="w-full bg-white border border-slate-200 rounded p-2"
                />
              </div>
              <div className="space-y-1">
                <label className="block font-bold text-slate-700">Weighting (%)</label>
                <input
                  type="number"
                  value={weighting}
                  onChange={e => setWeighting(Number(e.target.value))}
                  min={1}
                  max={100}
                  className="w-full bg-white border border-slate-200 rounded p-2"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setIsAddOpen(false)}
              className="bg-white border border-slate-200 text-slate-600 font-bold py-1.5 px-3 rounded-lg hover:bg-slate-150 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-1.5 px-4 rounded-lg cursor-pointer"
            >
              Confirm Deployment
            </button>
          </div>
        </form>
      )}

      {/* FILTER PANEL */}
      <div className="bg-slate-50 border border-slate-150 rounded-xl p-3 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-1.5">
          <Filter size={14} className="text-slate-400" />
          <span className="font-bold text-slate-700 uppercase font-mono tracking-wider text-[10px]">Registry Filter:</span>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">Category:</span>
            <select
              value={filterCategory}
              onChange={e => setFilterCategory(e.target.value as any)}
              className="bg-white border border-slate-200 rounded p-1"
            >
              <option value="All">All Categories</option>
              <option value="Core">Core GES</option>
              <option value="Elective">Elective GES</option>
              <option value="Custom">Custom Institutional</option>
            </select>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">Status:</span>
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value as any)}
              className="bg-white border border-slate-200 rounded p-1"
            >
              <option value="All">All Standings</option>
              <option value="Active">Active Syllabus</option>
              <option value="Archived">Archived / Historical</option>
            </select>
          </div>
        </div>
      </div>

      {/* SUBJECTS TABLE */}
      <div className="overflow-x-auto border border-slate-200 rounded-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 uppercase text-[9px] font-mono border-b border-slate-200">
              <th className="p-3">Syllabus Class</th>
              <th className="p-3">Code</th>
              <th className="p-3">Category</th>
              <th className="p-3">Target Grades</th>
              <th className="p-3">Department</th>
              <th className="p-3">Academic Session</th>
              <th className="p-3 text-right">Weighting</th>
              <th className="p-3 text-center">Status</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-150">
            {filteredSubjects.length === 0 ? (
              <tr>
                <td colSpan={9} className="p-8 text-center text-slate-400 font-medium">
                  No matching subject syllabi found in active registers.
                </td>
              </tr>
            ) : (
              filteredSubjects.map(sub => (
                <tr key={sub.id} className={`hover:bg-slate-50/50 transition-colors ${sub.status === "Archived" ? "bg-slate-50/20" : ""}`}>
                  <td className="p-3 font-bold text-slate-900 flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${sub.isGESPreloaded ? "bg-emerald-500" : "bg-amber-400"}`}></span>
                    {sub.name}
                    {sub.isGESPreloaded && (
                      <span className="bg-emerald-50 text-emerald-800 text-[9px] border border-emerald-150 px-1 py-0.2 rounded font-mono font-bold uppercase tracking-wide">WAEC-GES</span>
                    )}
                  </td>
                  <td className="p-3 font-mono font-bold text-slate-500">{sub.code}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                      sub.category === "Core" ? "bg-indigo-50 text-indigo-800" :
                      sub.category === "Elective" ? "bg-cyan-50 text-cyan-800" :
                      "bg-slate-100 text-slate-700"
                    }`}>
                      {sub.category}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex gap-1">
                      {sub.assignedClasses.map(cls => (
                        <span key={cls} className="bg-slate-100 text-slate-600 font-mono text-[9px] font-bold px-1.5 py-0.5 rounded">
                          {cls}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-3 font-medium text-slate-700">
                    {sub.assignedDepartments.join(", ") || "N/A"}
                  </td>
                  <td className="p-3 font-mono text-slate-500">{sub.academicYear}</td>
                  <td className="p-3 text-right font-mono font-bold text-slate-900">{sub.weighting}%</td>
                  <td className="p-3 text-center">
                    <span className={`px-2 py-0.5 rounded-full font-bold text-[9px] uppercase tracking-wide ${
                      sub.status === "Active" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-slate-100 text-slate-500 border border-slate-200"
                    }`}>
                      {sub.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    {sub.status === "Active" ? (
                      <button
                        onClick={() => onUpdateSubject(sub.id, { status: "Archived" })}
                        className="text-slate-400 hover:text-amber-600 p-1 rounded hover:bg-slate-100 transition inline-flex items-center gap-1 cursor-pointer font-bold text-[10px]"
                        title="Archive Subject"
                      >
                        <Archive size={12} />
                        Archive
                      </button>
                    ) : (
                      <button
                        onClick={() => onUpdateSubject(sub.id, { status: "Active" })}
                        className="text-emerald-600 hover:text-emerald-800 p-1 rounded hover:bg-slate-100 transition inline-flex items-center gap-1 cursor-pointer font-bold text-[10px]"
                        title="Reactivate Subject"
                      >
                        <Undo size={12} className="rotate-180" />
                        Reactivate
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start gap-2.5">
        <span className="text-amber-600 text-sm font-bold">ℹ️</span>
        <p className="text-amber-800 text-[10px] leading-relaxed">
          <strong>Historical Integrity Protected:</strong> Modifying, archiving, or changing the weights of subject configurations will <strong>not</strong> affect previously locked or finalized historical continuous assessment score records. Past student grades remain perfectly unmutated.
        </p>
      </div>
    </div>
  );
};
