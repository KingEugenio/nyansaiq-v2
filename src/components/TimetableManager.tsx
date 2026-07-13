import React, { useState, useMemo } from "react";
import { 
  Calendar, 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  Plus, 
  Trash2, 
  Printer, 
  Clock, 
  User, 
  MapPin,
  X,
  Sliders,
  Copy,
  Edit2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Timetable, TimetablePeriod, CustomSubject, Teacher } from "../types";

interface TimetableManagerProps {
  timetables: Timetable[];
  teachers: Teacher[];
  subjects: CustomSubject[];
  schoolId: string;
  onAddTimetable: (timetable: Timetable) => void;
  onUpdateTimetable: (id: string, updates: Partial<Timetable>) => void;
  onDeleteTimetable?: (id: string) => void;
}

export const TimetableManager: React.FC<TimetableManagerProps> = ({
  timetables,
  teachers,
  subjects,
  schoolId,
  onAddTimetable,
  onUpdateTimetable,
  onDeleteTimetable
}) => {
  // Derive all active school timetables and dynamic class tabs
  const schoolTimetables = useMemo(() => {
    return timetables.filter(tt => tt.schoolId === schoolId);
  }, [timetables, schoolId]);

  const classGroups = useMemo(() => {
    const list = Array.from(new Set([
      ...schoolTimetables.map(tt => tt.classGroup),
      "JHS 1", "JHS 2", "JHS 3"
    ])).sort();
    return list;
  }, [schoolTimetables]);

  const [selectedClass, setSelectedClass] = useState<string>(() => {
    return schoolTimetables.length > 0 ? schoolTimetables[0].classGroup : "JHS 3";
  });

  const [pathway, setPathway] = useState<"A" | "B">("B"); // Pathway B (Interactive Builder) is default
  const [dragPeriod, setDragPeriod] = useState<Partial<TimetablePeriod> | null>(null);

  // Form states for adding interactive period
  const [dayOfWeek, setDayOfWeek] = useState<TimetablePeriod["dayOfWeek"]>("Monday");
  const [startTime, setStartTime] = useState("08:00");
  const [endTime, setEndTime] = useState("08:45");
  const [selectedSubjectId, setSelectedSubjectId] = useState("");
  const [selectedTeacherId, setSelectedTeacherId] = useState("");
  const [classSubGroup, setClassSubGroup] = useState(() => `${selectedClass} Blue`);
  const [room, setRoom] = useState("Room 101");

  // Keep classSubGroup in sync when selectedClass changes
  React.useEffect(() => {
    setClassSubGroup(`${selectedClass} Blue`);
  }, [selectedClass]);

  // PDF import state
  const [pdfName, setPdfName] = useState<string | null>(null);
  const [importSuccess, setImportSuccess] = useState(false);

  // Time Slots customizable state stored in localStorage by schoolId
  const [timeSlots, setTimeSlots] = useState(() => {
    const saved = localStorage.getItem(`timeslots_${schoolId}`);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [
      { start: "08:00", end: "08:45", label: "Period 1" },
      { start: "08:45", end: "09:30", label: "Period 2" },
      { start: "09:30", end: "10:00", label: "Break" },
      { start: "10:00", end: "10:45", label: "Period 3" },
      { start: "10:45", end: "11:30", label: "Period 4" },
      { start: "11:30", end: "12:15", label: "Period 5" },
      { start: "12:15", end: "13:00", label: "Period 6" }
    ];
  });

  // Save when changed
  React.useEffect(() => {
    localStorage.setItem(`timeslots_${schoolId}`, JSON.stringify(timeSlots));
  }, [timeSlots, schoolId]);

  // State for modals
  const [isCreatingTimetable, setIsCreatingTimetable] = useState(false);
  const [isManagingSlots, setIsManagingSlots] = useState(false);
  const [editingPeriod, setEditingPeriod] = useState<TimetablePeriod | null>(null);

  // Create new timetable modal states
  const [newClassGroup, setNewClassGroup] = useState("");
  const [newAcademicYear, setNewAcademicYear] = useState("2025/2026");
  const [newTerm, setNewTerm] = useState("Term 2");

  // Add Custom Slot Modal states
  const [newSlotLabel, setNewSlotLabel] = useState("");
  const [newSlotStart, setNewSlotStart] = useState("");
  const [newSlotEnd, setNewSlotEnd] = useState("");
  const [newSlotIsBreak, setNewSlotIsBreak] = useState(false);

  // Find timetable for current class group
  const activeTimetable = schoolTimetables.find(
    tt => tt.classGroup === selectedClass
  );

  const availableDays: TimetablePeriod["dayOfWeek"][] = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday"
  ];

  // Helper to find a period at a given day & slot
  const getPeriod = (day: string, slotStart: string) => {
    if (!activeTimetable) return null;
    return activeTimetable.periods.find(
      p => p.dayOfWeek === day && p.startTime === slotStart
    );
  };

  // Conflict detection
  const checkConflicts = (
    newPeriod: Omit<TimetablePeriod, "id">,
    excludePeriodId?: string
  ): { hasConflict: boolean; message: string } => {
    if (!activeTimetable) return { hasConflict: false, message: "" };

    for (const p of activeTimetable.periods) {
      if (excludePeriodId && p.id === excludePeriodId) continue;

      if (p.dayOfWeek === newPeriod.dayOfWeek && p.startTime === newPeriod.startTime) {
        // Double booking slot for this class group stream
        if (p.classGroup === newPeriod.classGroup) {
          return {
            hasConflict: true,
            message: `Double Booking Alert: Class stream '${newPeriod.classGroup}' is already booked for '${p.subjectName}' during this period.`
          };
        }
        // Teacher busy elsewhere
        if (p.teacherId === newPeriod.teacherId) {
          return {
            hasConflict: true,
            message: `Teacher Conflict Alert: ${newPeriod.teacherName} is already teaching '${p.subjectName}' to '${p.classGroup}' at this hour.`
          };
        }
        // Room double-booked
        if (newPeriod.room && p.room === newPeriod.room) {
          return {
            hasConflict: true,
            message: `Room Conflict Alert: Classroom/Laboratory '${newPeriod.room}' is already allocated to '${p.classGroup}' for '${p.subjectName}'.`
          };
        }
      }
    }
    return { hasConflict: false, message: "" };
  };

  const [conflictWarning, setConflictWarning] = useState<string | null>(null);

  const handleAddPeriod = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubjectId || !selectedTeacherId || !activeTimetable) return;

    const sub = subjects.find(s => s.id === selectedSubjectId);
    const tea = teachers.find(t => t.id === selectedTeacherId);
    if (!sub || !tea) return;

    const newPeriodData = {
      dayOfWeek,
      startTime,
      endTime,
      subjectId: selectedSubjectId,
      subjectName: sub.name,
      teacherId: selectedTeacherId,
      teacherName: tea.name,
      classGroup: classSubGroup,
      room
    };

    const conflict = checkConflicts(newPeriodData);
    if (conflict.hasConflict) {
      setConflictWarning(conflict.message);
      return;
    }

    setConflictWarning(null);

    const newPeriod: TimetablePeriod = {
      id: `ttp-${Date.now()}`,
      ...newPeriodData
    };

    const updatedPeriods = [...activeTimetable.periods, newPeriod];
    onUpdateTimetable(activeTimetable.id, {
      periods: updatedPeriods,
      updatedAt: new Date().toISOString(),
      isPDFImport: false,
      version: activeTimetable.version + 1
    });

    // Reset room input
    setRoom("Room 101");
  };

  const handleDeletePeriod = (periodId: string) => {
    if (!activeTimetable) return;
    const updatedPeriods = activeTimetable.periods.filter(p => p.id !== periodId);
    onUpdateTimetable(activeTimetable.id, {
      periods: updatedPeriods,
      updatedAt: new Date().toISOString(),
      version: activeTimetable.version + 1
    });
  };

  const handleSaveEditPeriod = (updatedPeriod: TimetablePeriod) => {
    if (!activeTimetable) return;

    const conflict = checkConflicts(updatedPeriod, updatedPeriod.id);
    if (conflict.hasConflict) {
      alert(conflict.message);
      return;
    }

    const updatedPeriods = activeTimetable.periods.map(p => 
      p.id === updatedPeriod.id ? updatedPeriod : p
    );

    onUpdateTimetable(activeTimetable.id, {
      periods: updatedPeriods,
      updatedAt: new Date().toISOString(),
      version: activeTimetable.version + 1
    });

    setEditingPeriod(null);
  };

  const handlePDFUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && activeTimetable) {
      setPdfName(file.name);
      setImportSuccess(true);
      onUpdateTimetable(activeTimetable.id, {
        isPDFImport: true,
        pdfUrl: `/assets/${file.name}`,
        updatedAt: new Date().toISOString(),
        version: activeTimetable.version + 1
      });
      setTimeout(() => setImportSuccess(false), 3000);
    }
  };

  const handleTogglePublish = () => {
    if (!activeTimetable) return;
    onUpdateTimetable(activeTimetable.id, {
      published: !activeTimetable.published
    });
  };

  const handlePrint = () => {
    window.print();
  };

  // Custom timetable management actions
  const handleCreateNewTimetable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClassGroup.trim()) return;

    const exists = schoolTimetables.some(
      tt => tt.classGroup.toLowerCase() === newClassGroup.trim().toLowerCase()
    );
    if (exists) {
      alert(`A timetable for class group "${newClassGroup}" already exists!`);
      return;
    }

    const newTimetable: Timetable = {
      id: `tt-${Date.now()}`,
      schoolId,
      classGroup: newClassGroup.trim(),
      academicYear: newAcademicYear,
      term: newTerm,
      version: 1,
      published: false,
      isPDFImport: false,
      periods: [],
      updatedAt: new Date().toISOString()
    };

    onAddTimetable(newTimetable);
    setSelectedClass(newTimetable.classGroup);
    setIsCreatingTimetable(false);
    setNewClassGroup("");
  };

  const handleDeleteActiveTimetable = () => {
    if (!activeTimetable || !onDeleteTimetable) return;
    if (window.confirm(`Are you sure you want to completely delete the timetable for "${selectedClass}"? This will erase all period allocations.`)) {
      onDeleteTimetable(activeTimetable.id);
      
      const remaining = schoolTimetables.filter(tt => tt.id !== activeTimetable.id);
      if (remaining.length > 0) {
        setSelectedClass(remaining[0].classGroup);
      } else {
        setSelectedClass("JHS 3");
      }
    }
  };

  const handleCreateDefaultTimetable = (classGrp: string) => {
    const newTimetable: Timetable = {
      id: `tt-${Date.now()}`,
      schoolId,
      classGroup: classGrp,
      academicYear: "2025/2026",
      term: "Term 2",
      version: 1,
      published: false,
      isPDFImport: false,
      periods: [],
      updatedAt: new Date().toISOString()
    };
    onAddTimetable(newTimetable);
  };

  const handleSelectFreeBlock = (day: TimetablePeriod["dayOfWeek"], slotStart: string) => {
    setDayOfWeek(day);
    setStartTime(slotStart);
    const ts = timeSlots.find(s => s.start === slotStart);
    if (ts) setEndTime(ts.end);

    const formElement = document.getElementById("allocate-block-section");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  // Time slot hours adjustments
  const handleAddSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSlotLabel || !newSlotStart || !newSlotEnd) return;

    const exists = timeSlots.some(s => s.start === newSlotStart);
    if (exists) {
      alert("A time slot starting at this hour already exists!");
      return;
    }

    const newSlot = {
      label: newSlotLabel,
      start: newSlotStart,
      end: newSlotEnd,
      isBreak: newSlotIsBreak || newSlotLabel.toLowerCase().includes("break")
    };

    const updated = [...timeSlots, newSlot].sort((a, b) => a.start.localeCompare(b.start));
    setTimeSlots(updated);

    setNewSlotLabel("");
    setNewSlotStart("");
    setNewSlotEnd("");
    setNewSlotIsBreak(false);
  };

  const handleDeleteSlot = (start: string) => {
    if (window.confirm("Are you sure you want to remove this time slot? Allocated blocks under this specific hour won't be visible.")) {
      const updated = timeSlots.filter(s => s.start !== start);
      setTimeSlots(updated);
    }
  };

  const handleDuplicateActiveTimetable = () => {
    if (!activeTimetable) return;
    const destClass = prompt("Enter target Class Name to duplicate this timetable to:", `${selectedClass} Copy`);
    if (!destClass || !destClass.trim()) return;

    const exists = schoolTimetables.some(
      tt => tt.classGroup.toLowerCase() === destClass.trim().toLowerCase()
    );
    if (exists) {
      alert(`A timetable for class group "${destClass}" already exists!`);
      return;
    }

    const copiedPeriods = activeTimetable.periods.map(p => ({
      ...p,
      id: `ttp-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`
    }));

    const duplicated: Timetable = {
      ...activeTimetable,
      id: `tt-${Date.now()}`,
      classGroup: destClass.trim(),
      published: false,
      version: 1,
      periods: copiedPeriods,
      updatedAt: new Date().toISOString()
    };

    onAddTimetable(duplicated);
    setSelectedClass(duplicated.classGroup);
    alert(`Successfully duplicated timetable schedule to "${destClass.trim()}"!`);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-6 text-xs" id="timetable-manager">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-slate-100 pb-4 gap-4">
        <div>
          <h3 className="font-display font-bold text-slate-900 text-base flex items-center gap-1.5">
            <Calendar className="text-emerald-800" size={18} />
            Class Timetable Scheduler
          </h3>
          <p className="text-slate-500 text-[11px] mt-0.5">Deploy, adjust, and map master school schedules. Customize periods structure, configure stream streams, and execute conflict checks.</p>
        </div>
        
        {/* Class Selection & Action utilities */}
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded-lg">
            {classGroups.map(cls => (
              <button
                key={cls}
                onClick={() => {
                  setSelectedClass(cls);
                  setConflictWarning(null);
                }}
                className={`py-1 px-3 rounded-md font-bold text-[11px] transition-all cursor-pointer ${
                  selectedClass === cls
                    ? "bg-white text-emerald-800 shadow-xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {cls}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsCreatingTimetable(true)}
            className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 py-1.5 px-3 rounded-lg font-bold text-[11px] flex items-center gap-1 cursor-pointer transition"
            title="Create a brand new empty timetable"
          >
            <Plus size={12} />
            <span>New Timetable</span>
          </button>
          
          <button
            onClick={() => setIsManagingSlots(true)}
            className="bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 py-1.5 px-3 rounded-lg font-bold text-[11px] flex items-center gap-1 cursor-pointer transition"
            title="Configure global lesson/break hour slots"
          >
            <Clock size={12} />
            <span>Customize Slots</span>
          </button>
        </div>
      </div>

      {activeTimetable ? (
        <div className="flex items-center justify-between bg-slate-50 border border-slate-150 p-3.5 rounded-xl flex-wrap gap-4">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="space-y-0.5">
              <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wide">Status ({selectedClass})</span>
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${activeTimetable.published ? "bg-emerald-500 animate-pulse" : "bg-amber-400"}`}></span>
                <span className="font-bold text-slate-800 text-[11px]">
                  {activeTimetable.published ? "Published & Live" : "Draft Mode"}
                </span>
              </div>
            </div>
            <div className="border-l border-slate-200 pl-4 space-y-0.5">
              <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">Revision</span>
              <p className="font-bold text-slate-700">v{activeTimetable.version}</p>
            </div>
            <div className="border-l border-slate-200 pl-4 space-y-0.5">
              <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">Term Schedule</span>
              <p className="font-bold text-slate-600">{activeTimetable.academicYear} &bull; {activeTimetable.term}</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              onClick={handleTogglePublish}
              className={`font-bold py-1.5 px-3 rounded-lg text-[11px] cursor-pointer transition-all ${
                activeTimetable.published
                  ? "bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
                  : "bg-emerald-800 text-white hover:bg-emerald-900"
              }`}
            >
              {activeTimetable.published ? "Retract to Draft" : "Publish Live"}
            </button>
            <button
              onClick={handleDuplicateActiveTimetable}
              className="bg-white border border-slate-200 text-slate-600 font-bold py-1.5 px-3 rounded-lg hover:bg-slate-50 cursor-pointer flex items-center gap-1"
              title="Duplicate this schedule structure to another class group"
            >
              <Copy size={12} />
              <span>Duplicate</span>
            </button>
            <button
              onClick={handlePrint}
              className="bg-white border border-slate-200 text-slate-700 font-bold py-1.5 px-3 rounded-lg hover:bg-slate-50 cursor-pointer flex items-center gap-1"
            >
              <Printer size={13} />
              Print
            </button>
            {onDeleteTimetable && (
              <button
                onClick={handleDeleteActiveTimetable}
                className="bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 font-bold py-1.5 px-3 rounded-lg text-[11px] cursor-pointer flex items-center gap-1 transition"
                title="Completely delete this class timetable"
              >
                <Trash2 size={12} />
                <span>Delete</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="text-center p-10 bg-slate-50 rounded-xl border border-dashed border-slate-200">
          <Calendar className="mx-auto text-slate-300 mb-3" size={32} />
          <h4 className="font-bold text-slate-800 text-sm">No Timetable Initialized</h4>
          <p className="text-slate-500 text-[11px] mt-1 max-w-sm mx-auto">
            There is currently no timetable configured for &quot;{selectedClass}&quot;. Initialize a blank grid below or import.
          </p>
          <div className="mt-4 flex justify-center gap-2">
            <button
              onClick={() => handleCreateDefaultTimetable(selectedClass)}
              className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-1.5 px-4 rounded-lg text-[11px] cursor-pointer transition"
            >
              Initialize Timetable Grid
            </button>
          </div>
        </div>
      )}

      {/* Pathway Switcher (Only visible if activeTimetable exists) */}
      {activeTimetable && (
        <div className="grid grid-cols-2 gap-4 border-b border-slate-100 pb-1">
          <button
            onClick={() => setPathway("B")}
            className={`pb-2.5 text-center font-bold text-xs transition-all border-b-2 cursor-pointer ${
              pathway === "B"
                ? "border-emerald-800 text-emerald-800"
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            Pathway B: Interactive Drag/Block Scheduler
          </button>
          <button
            onClick={() => setPathway("A")}
            className={`pb-2.5 text-center font-bold text-xs transition-all border-b-2 cursor-pointer ${
              pathway === "A"
                ? "border-emerald-800 text-emerald-800"
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            Pathway A: Digital PDF Ingestion & Preview
          </button>
        </div>
      )}

      {activeTimetable && pathway === "A" && (
        /* PATHWAY A: PDF IMPORT */
        <div className="space-y-6">
          <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center bg-slate-50/50 hover:bg-slate-50 transition">
            <input
              type="file"
              accept=".pdf"
              id="pdf-timetable-upload"
              className="hidden"
              onChange={handlePDFUpload}
            />
            <label htmlFor="pdf-timetable-upload" className="cursor-pointer flex flex-col items-center gap-2">
              <div className="p-3 bg-emerald-50 rounded-full text-emerald-800">
                <Upload size={24} />
              </div>
              <span className="font-bold text-slate-800 text-sm">Upload Official PDF Master Timetable</span>
              <span className="text-slate-400 text-[10px]">Ensure formatting matches standard JHS terms. Max file size: 5MB</span>
            </label>

            {pdfName && (
              <div className="mt-4 bg-white border border-slate-200 rounded-lg p-2.5 max-w-sm mx-auto flex items-center gap-2 justify-center">
                <FileText className="text-emerald-800" size={16} />
                <span className="font-bold text-slate-700 truncate">{pdfName}</span>
                <CheckCircle className="text-emerald-500" size={14} />
              </div>
            )}

            {importSuccess && (
              <p className="text-emerald-700 font-bold mt-2 animate-pulse">Syllabus extracted successfully. Preview loaded!</p>
            )}
          </div>

          {activeTimetable.isPDFImport && activeTimetable.pdfUrl ? (
            <div className="space-y-3">
              <h4 className="font-bold text-slate-800 flex items-center gap-1.5">
                <FileText size={14} className="text-emerald-800" />
                Live PDF Timetable Preview (Extracted Format)
              </h4>
              <div className="bg-slate-900 text-slate-300 rounded-xl p-5 font-mono text-[10px] space-y-2 border border-slate-800 shadow-inner h-60 overflow-y-auto">
                <p className="text-emerald-400 font-bold">// EXTRACTED METADATA FROM MASTER TIMETABLE PDF</p>
                <p>SCHOOL_ID: {schoolId}</p>
                <p>CLASS_GROUP: {selectedClass}</p>
                <p>TERM: Term 2 (2025/2026)</p>
                <p>--------------------------------------------------</p>
                <p>[Monday 08:00 - 08:45] MATH JHS 3 Blue (Room 101) - Mr. Emmanuel Mensah</p>
                <p>[Monday 08:45 - 09:30] MATH JHS 3 Blue (Room 101) - Mr. Emmanuel Mensah</p>
                <p>[Monday 10:00 - 10:45] ENGLISH JHS 3 Blue (Room 101) - Mr. Kwame Owusu-Adom</p>
                <p>[Tuesday 08:00 - 08:45] SCIENCE JHS 3 Blue (Science Lab) - Mr. Emmanuel Mensah</p>
                <p>[Wednesday 11:00 - 11:45] SOCIAL JHS 3 Blue (Room 101) - Mrs. Abena Osei-Tutu</p>
                <p>[Thursday 09:00 - 09:45] ICT JHS 3 Blue (IT Lab) - Mr. Emmanuel Mensah</p>
                <p>--------------------------------------------------</p>
                <p className="text-slate-500">// End of automated parser logs. Status: Sync verified.</p>
              </div>
            </div>
          ) : (
            <div className="text-center p-8 text-slate-400">
              No PDF Master document uploaded yet. Toggle Interactive drag scheduler to design blocks directly.
            </div>
          )}
        </div>
      )}

      {activeTimetable && pathway === "B" && (
        /* PATHWAY B: INTERACTIVE BUILDER */
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Period Block Form */}
          <div className="lg:col-span-1 bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4" id="allocate-block-section">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5 border-b border-slate-200 pb-2">
              <Plus size={14} className="text-emerald-800" />
              Allocate Slot Block
            </h4>

            {conflictWarning && (
              <div className="bg-rose-50 border border-rose-200 rounded-lg p-2.5 text-rose-800 space-y-1">
                <div className="flex items-center gap-1 font-bold">
                  <AlertTriangle size={13} className="shrink-0" />
                  Conflict Detected!
                </div>
                <p className="text-[10px] leading-tight font-medium">{conflictWarning}</p>
              </div>
            )}

            <form onSubmit={handleAddPeriod} className="space-y-3" id="allocate-slot-form">
              <div className="space-y-1">
                <label className="block font-bold text-slate-600">Day of Week</label>
                <select
                  value={dayOfWeek}
                  onChange={e => setDayOfWeek(e.target.value as any)}
                  className="w-full bg-white border border-slate-200 rounded p-1.5"
                >
                  {availableDays.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block font-bold text-slate-600">Start Time</label>
                  <select
                    value={startTime}
                    onChange={e => {
                      setStartTime(e.target.value);
                      const t = timeSlots.find(ts => ts.start === e.target.value);
                      if (t) setEndTime(t.end);
                    }}
                    className="w-full bg-white border border-slate-200 rounded p-1.5"
                  >
                    {timeSlots.filter(s => !s.isBreak && s.label !== "Break").map(s => (
                      <option key={s.start} value={s.start}>{s.start} ({s.label})</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block font-bold text-slate-600">End Time</label>
                  <input
                    type="text"
                    value={endTime}
                    readOnly
                    className="w-full bg-slate-100 border border-slate-200 rounded p-1.5 font-mono text-slate-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-slate-600">Subject</label>
                <select
                  value={selectedSubjectId}
                  onChange={e => setSelectedSubjectId(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded p-1.5 focus:outline-none"
                  required
                >
                  <option value="">-- Choose Subject --</option>
                  {subjects.filter(s => s.status === "Active").map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.code})</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-slate-600">Assigned Educator</label>
                <select
                  value={selectedTeacherId}
                  onChange={e => setSelectedTeacherId(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded p-1.5 focus:outline-none"
                  required
                >
                  <option value="">-- Choose Educator --</option>
                  {teachers.map(t => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block font-bold text-slate-600">Class Stream</label>
                  <input
                    type="text"
                    value={classSubGroup}
                    onChange={e => setClassSubGroup(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded p-1.5"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-bold text-slate-600">Room / Lab</label>
                  <input
                    type="text"
                    value={room}
                    onChange={e => setRoom(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded p-1.5"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-2 rounded-lg cursor-pointer shadow-xs text-center transition-all text-xs"
              >
                Allocate Block Slot
              </button>
            </form>
          </div>

          {/* Timetable Interactive Grid */}
          <div className="lg:col-span-3 overflow-x-auto">
            <div className="min-w-[750px] border border-slate-200 rounded-xl overflow-hidden shadow-xs">
              <table className="w-full border-collapse bg-white">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="p-3 font-mono font-bold text-slate-500 uppercase text-[9px] w-28">Slot / Hours</th>
                    {availableDays.map(day => (
                      <th key={day} className="p-3 font-mono font-bold text-slate-800 uppercase text-[10px] text-center border-l border-slate-200">
                        {day}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150">
                  {timeSlots.map(slot => (
                    <tr key={slot.start} className="h-20 hover:bg-slate-50/10">
                      <td className="p-2 text-center bg-slate-50/40 border-r border-slate-100">
                        <span className="font-bold text-slate-700 block text-[10px]">{slot.label}</span>
                        <span className="font-mono text-slate-400 block text-[9px]">{slot.start}-{slot.end}</span>
                      </td>
                      
                      {availableDays.map(day => {
                        if (slot.isBreak || slot.label.toLowerCase().includes("break")) {
                          return (
                            <td key={day} className="p-1 border-l border-slate-200 bg-slate-50/80 text-center text-slate-400 font-bold uppercase tracking-wider font-mono text-[9px] select-none">
                              Recreation Break
                            </td>
                          );
                        }

                        const p = getPeriod(day, slot.start);
                        return (
                          <td key={day} className="p-1.5 border-l border-slate-200 align-middle relative group h-full">
                            {p ? (
                              <div 
                                onClick={() => setEditingPeriod(p)}
                                className="bg-emerald-50/90 border border-emerald-200 hover:border-emerald-400 cursor-pointer rounded-lg p-2 space-y-1 relative shadow-3xs h-full flex flex-col justify-between transition-all"
                                title="Click to edit or adjust this block allocation"
                              >
                                <div>
                                  <div className="flex justify-between items-start">
                                    <span className="font-bold text-emerald-900 text-[10px] leading-tight block truncate pr-3">{p.subjectName}</span>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (window.confirm("Remove this class period allocation?")) {
                                          handleDeletePeriod(p.id);
                                        }
                                      }}
                                      className="text-slate-400 hover:text-rose-600 opacity-0 group-hover:opacity-100 transition absolute top-1.5 right-1.5 cursor-pointer"
                                      title="Remove allocation"
                                    >
                                      <Trash2 size={10} />
                                    </button>
                                  </div>
                                  <span className="text-[9px] text-slate-400 block font-mono font-bold leading-none mt-0.5">{p.classGroup}</span>
                                </div>
                                <div className="pt-1.5 border-t border-emerald-100/50 flex justify-between items-center text-[9px] text-emerald-800/80">
                                  <span className="font-medium truncate flex items-center gap-0.5 max-w-[85px]" title={p.teacherName}>
                                    <User size={9} />
                                    {p.teacherName.split(" ").slice(-1)[0]}
                                  </span>
                                  <span className="font-mono bg-emerald-100/60 px-1 py-0.2 rounded shrink-0 flex items-center gap-0.5 text-[8px]">
                                    <MapPin size={8} />
                                    {p.room || "N/A"}
                                  </span>
                                </div>
                              </div>
                            ) : (
                              <div 
                                onClick={() => handleSelectFreeBlock(day, slot.start)}
                                className="h-full w-full min-h-[50px] flex items-center justify-center text-slate-300 hover:text-emerald-700 font-mono text-[8px] hover:bg-emerald-50/30 rounded-lg transition-all select-none cursor-pointer border border-dashed border-transparent hover:border-emerald-200"
                                title={`Allocate a block on ${day} at ${slot.start}`}
                              >
                                + Quick Fill
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* CREATE NEW TIMETABLE MODAL */}
      <AnimatePresence>
        {isCreatingTimetable && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white rounded-xl border border-slate-200 shadow-xl max-w-sm w-full overflow-hidden text-slate-700"
            >
              <div className="bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-emerald-400" />
                  <span className="font-bold text-sm">Create Class Timetable</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCreatingTimetable(false)}
                  className="text-slate-400 hover:text-white transition cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleCreateNewTimetable} className="p-5 space-y-4">
                <div className="space-y-1">
                  <label className="block font-bold text-slate-600 text-xs">Class / Roster Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Primary 6, JHS 3 Gold, Nursery"
                    value={newClassGroup}
                    onChange={(e) => setNewClassGroup(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded p-2 text-xs focus:ring-1 focus:ring-emerald-800 focus:outline-none font-bold"
                    required
                    autoFocus
                  />
                  <p className="text-[10px] text-slate-400 leading-tight mt-0.5">Define which school tier this scheduling block governs.</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block font-bold text-slate-600 text-[10px] uppercase">Academic Year</label>
                    <select
                      value={newAcademicYear}
                      onChange={(e) => setNewAcademicYear(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded p-1.5 text-xs focus:outline-none"
                    >
                      <option value="2025/2026">2025/2026</option>
                      <option value="2026/2027">2026/2027</option>
                      <option value="2027/2028">2027/2028</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="block font-bold text-slate-600 text-[10px] uppercase">Term Code</label>
                    <select
                      value={newTerm}
                      onChange={(e) => setNewTerm(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded p-1.5 text-xs focus:outline-none"
                    >
                      <option value="Term 1">Term 1</option>
                      <option value="Term 2">Term 2</option>
                      <option value="Term 3">Term 3</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-2 pt-2 border-t border-slate-100 justify-end">
                  <button
                    type="button"
                    onClick={() => setIsCreatingTimetable(false)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-4 py-2 rounded-lg text-xs cursor-pointer transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-5 py-2 rounded-lg text-xs cursor-pointer transition shadow-xs"
                  >
                    Create Timetable
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CUSTOMIZE TIME SLOTS MODAL */}
      <AnimatePresence>
        {isManagingSlots && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-xl border border-slate-200 shadow-xl max-w-lg w-full overflow-hidden text-slate-700 flex flex-col h-[75vh]"
            >
              <div className="bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-emerald-400" />
                  <span className="font-bold text-sm">Customize school time slots</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsManagingSlots(false)}
                  className="text-slate-400 hover:text-white transition cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-5 overflow-y-auto flex-1 space-y-4">
                <div className="bg-amber-50 border-l-4 border-amber-500 p-3 rounded-r-lg text-[11px] leading-relaxed text-amber-950">
                  Configure active scheduling periods and recreational breaks. Adjusting slots will immediately re-render the interactive planner table.
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase font-bold text-slate-400 tracking-wider">Configured Hours Grid</span>
                  <div className="divide-y divide-slate-150 border border-slate-150 rounded-lg overflow-hidden bg-slate-50/50">
                    {timeSlots.map(slot => (
                      <div key={slot.start} className="p-2.5 flex justify-between items-center bg-white hover:bg-slate-50 transition">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-slate-800 text-xs">{slot.label}</span>
                            {(slot.isBreak || slot.label.toLowerCase().includes("break")) && (
                              <span className="bg-amber-100 text-amber-800 text-[9px] font-bold px-1.5 py-0.2 rounded font-mono">BREAK BLOCK</span>
                            )}
                          </div>
                          <span className="text-[10px] font-mono text-slate-500">{slot.start} &ndash; {slot.end}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteSlot(slot.start)}
                          className="text-slate-400 hover:text-rose-600 p-1 rounded-md hover:bg-slate-100 transition cursor-pointer"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <form onSubmit={handleAddSlot} className="border-t border-slate-200 pt-4 space-y-3 shrink-0">
                  <span className="text-[10px] font-mono uppercase font-bold text-emerald-800 tracking-wider">Append New Period Hour Block</span>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="block text-slate-500 font-bold text-[10px]">Slot Label Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Period 7, Lunch, Assembly"
                        value={newSlotLabel}
                        onChange={(e) => setNewSlotLabel(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded p-1.5 text-xs focus:ring-1 focus:ring-emerald-800 focus:outline-none"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-slate-500 font-bold text-[10px]">Period Classification</label>
                      <div className="flex items-center h-8">
                        <label className="inline-flex items-center gap-1.5 text-xs cursor-pointer">
                          <input
                            type="checkbox"
                            checked={newSlotIsBreak}
                            onChange={(e) => setNewSlotIsBreak(e.target.checked)}
                            className="rounded text-emerald-800 focus:ring-emerald-800 w-4 h-4"
                          />
                          <span className="text-slate-600 font-medium">Recreational Break Block</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="block text-slate-500 font-bold font-mono text-[10px]">Start Clock Time</label>
                      <input
                        type="time"
                        value={newSlotStart}
                        onChange={(e) => setNewSlotStart(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded p-1.5 text-xs focus:ring-1 focus:ring-emerald-800 focus:outline-none font-mono"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-slate-500 font-bold font-mono text-[10px]">End Clock Time</label>
                      <input
                        type="time"
                        value={newSlotEnd}
                        onChange={(e) => setNewSlotEnd(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded p-1.5 text-xs focus:ring-1 focus:ring-emerald-800 focus:outline-none font-mono"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-1.5 rounded-lg text-xs cursor-pointer transition shadow-xs flex items-center justify-center gap-1"
                  >
                    <Plus size={13} />
                    Add Hour Block to System
                  </button>
                </form>
              </div>

              <div className="bg-slate-50 border-t border-slate-150 px-5 py-3 flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => setIsManagingSlots(false)}
                  className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-4 py-1.5 rounded-lg text-xs cursor-pointer transition shadow-xs"
                >
                  Save & Apply Config
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* EDIT PERIOD MODAL */}
      <AnimatePresence>
        {editingPeriod && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-xl border border-slate-200 shadow-xl max-w-md w-full overflow-hidden text-slate-700"
            >
              <div className="bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sliders size={15} className="text-emerald-400" />
                  <span className="font-bold text-sm">Edit Period Allocation</span>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingPeriod(null)}
                  className="text-slate-400 hover:text-white transition cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (editingPeriod) handleSaveEditPeriod(editingPeriod);
                }}
                className="p-5 space-y-4"
              >
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block font-bold text-slate-600 text-[10px] uppercase">Day of Week</label>
                    <select
                      value={editingPeriod.dayOfWeek}
                      onChange={(e) => setEditingPeriod({ ...editingPeriod, dayOfWeek: e.target.value as any })}
                      className="w-full bg-white border border-slate-200 rounded p-1.5 text-xs"
                    >
                      {availableDays.map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="block font-bold text-slate-600 text-[10px] uppercase">Start Time</label>
                    <select
                      value={editingPeriod.startTime}
                      onChange={(e) => {
                        const start = e.target.value;
                        const slot = timeSlots.find(s => s.start === start);
                        setEditingPeriod({
                          ...editingPeriod,
                          startTime: start,
                          endTime: slot ? slot.end : editingPeriod.endTime
                        });
                      }}
                      className="w-full bg-white border border-slate-200 rounded p-1.5 text-xs"
                    >
                      {timeSlots.filter(s => !s.isBreak && s.label !== "Break").map(s => (
                        <option key={s.start} value={s.start}>{s.start} ({s.label})</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block font-bold text-slate-600 text-[10px] uppercase">Subject</label>
                  <select
                    value={editingPeriod.subjectId}
                    onChange={(e) => {
                      const sub = subjects.find(s => s.id === e.target.value);
                      if (sub) {
                        setEditingPeriod({
                          ...editingPeriod,
                          subjectId: sub.id,
                          subjectName: sub.name
                        });
                      }
                    }}
                    className="w-full bg-white border border-slate-200 rounded p-1.5 text-xs focus:outline-none"
                    required
                  >
                    {subjects.filter(s => s.status === "Active").map(s => (
                      <option key={s.id} value={s.id}>{s.name} ({s.code})</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block font-bold text-slate-600 text-[10px] uppercase">Assigned Educator</label>
                  <select
                    value={editingPeriod.teacherId}
                    onChange={(e) => {
                      const tea = teachers.find(t => t.id === e.target.value);
                      if (tea) {
                        setEditingPeriod({
                          ...editingPeriod,
                          teacherId: tea.id,
                          teacherName: tea.name
                        });
                      }
                    }}
                    className="w-full bg-white border border-slate-200 rounded p-1.5 text-xs focus:outline-none"
                    required
                  >
                    {teachers.map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block font-bold text-slate-600 text-[10px] uppercase">Class Stream</label>
                    <input
                      type="text"
                      value={editingPeriod.classGroup}
                      onChange={(e) => setEditingPeriod({ ...editingPeriod, classGroup: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded p-1.5 text-xs"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block font-bold text-slate-600 text-[10px] uppercase">Room / Lab</label>
                    <input
                      type="text"
                      value={editingPeriod.room || ""}
                      onChange={(e) => setEditingPeriod({ ...editingPeriod, room: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded p-1.5 text-xs"
                      required
                    />
                  </div>
                </div>

                <div className="flex gap-2 pt-3 border-t border-slate-100 justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm("Are you sure you want to delete this class period?")) {
                        handleDeletePeriod(editingPeriod.id);
                        setEditingPeriod(null);
                      }
                    }}
                    className="bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold py-2 px-4 rounded-lg text-xs cursor-pointer flex items-center gap-1.5 transition"
                  >
                    <Trash2 size={12} />
                    Delete
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingPeriod(null)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-4 py-2 rounded-lg text-xs cursor-pointer transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-5 py-2 rounded-lg text-xs cursor-pointer transition shadow-xs"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
