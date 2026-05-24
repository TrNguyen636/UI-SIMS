import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, Upload, MousePointer, Trash2, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

// Import local image assets for grading stamps
import tickImg from '../../assets/tick.png';
import crossImg from '../../assets/cross.png';

const LecturerGradeAssignment = () => {
  const { assignmentId, studentId } = useParams();
  const navigate = useNavigate();

  const [activeAssignment, setActiveAssignment] = useState(null);
  const [submissions, setSubmissions] = useState({});
  const [selectedStudent, setSelectedStudent] = useState(null);
  
  const [gradingInfo, setGradingInfo] = useState({
    grade: '',
    comment: ''
  });

  // Tự test PDF & drawing states
  const [customPdfUrl, setCustomPdfUrl] = useState(null);
  const [drawMode, setDrawMode] = useState(false);
  const [stampType, setStampType] = useState('tick'); // 'tick' | 'cross'
  const [ticks, setTicks] = useState([]);
  const pdfInputRef = useRef(null);

  const studentRoster = [
    { id: 'SV001', name: 'Nguyễn Văn Sinh Viên', email: 'sv001@school.edu.vn', phone: '0987654321' },
    { id: 'SV002', name: 'Trần Thị Học Sinh', email: 'sv002@school.edu.vn', phone: '0912345678' },
    { id: 'SV003', name: 'Lê Văn Lớp Học', email: 'sv003@school.edu.vn', phone: '0901234567' }
  ];

  useEffect(() => {
    // Load student assignments
    const storedAssignments = localStorage.getItem('student_assignments');
    if (storedAssignments) {
      const list = JSON.parse(storedAssignments);
      const found = list.find(a => a.id === assignmentId);
      if (found) {
        setActiveAssignment(found);
      }
    }

    // Load student details
    const student = studentRoster.find(s => s.id === studentId);
    if (student) {
      setSelectedStudent(student);
    }

    // Load submissions
    const storedSubmissions = localStorage.getItem('assignment_submissions');
    if (storedSubmissions) {
      const data = JSON.parse(storedSubmissions);
      setSubmissions(data);
      
      const subDetails = data[assignmentId]?.[studentId] || {};
      setGradingInfo({
        grade: subDetails.grade || '',
        comment: subDetails.comment || ''
      });
    }
  }, [assignmentId, studentId]);

  // Clean custom PDF URL when component unmounts
  useEffect(() => {
    return () => {
      if (customPdfUrl) {
        URL.revokeObjectURL(customPdfUrl);
      }
    };
  }, [customPdfUrl]);

  const handlePdfUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        alert('Please select a valid PDF document.');
        return;
      }
      if (customPdfUrl) {
        URL.revokeObjectURL(customPdfUrl);
      }
      const url = URL.createObjectURL(file);
      setCustomPdfUrl(url);
      setTicks([]); // Reset ticks

      // Sync submission metadata
      const updated = { ...submissions };
      if (updated[assignmentId]?.[studentId]) {
        updated[assignmentId][studentId] = {
          ...updated[assignmentId][studentId],
          file: file.name,
          size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`
        };
        setSubmissions(updated);
        localStorage.setItem('assignment_submissions', JSON.stringify(updated));
      }
    }
  };

  const handleOverlayClick = (e) => {
    if (!drawMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setTicks(prev => [...prev, { x, y, type: stampType }]);
  };

  const handleSaveGrade = (e) => {
    e.preventDefault();
    if (!gradingInfo.grade) return;

    const updatedSubmissions = { ...submissions };
    const currentSub = updatedSubmissions[assignmentId]?.[studentId] || {};
    
    updatedSubmissions[assignmentId][studentId] = {
      ...currentSub,
      status: 'Graded',
      grade: gradingInfo.grade,
      comment: gradingInfo.comment
    };

    localStorage.setItem('assignment_submissions', JSON.stringify(updatedSubmissions));
    setSubmissions(updatedSubmissions);

    // Sync student SV001 with primary localStorage 'student_assignments' list
    if (studentId === 'SV001') {
      const storedAssignments = localStorage.getItem('student_assignments');
      if (storedAssignments) {
        const list = JSON.parse(storedAssignments);
        const updatedList = list.map(item => {
          if (item.id === assignmentId) {
            return {
              ...item,
              status: 'Graded',
              grade: `${gradingInfo.grade}/100`
            };
          }
          return item;
        });
        localStorage.setItem('student_assignments', JSON.stringify(updatedList));
      }
    }

    alert(`Successfully graded ${selectedStudent?.name}!`);
    navigate(`/lecturer/assignments/submissions/${assignmentId}`);
  };

  if (!activeAssignment || !selectedStudent) {
    return (
      <div className="py-12 text-center text-[var(--theme-text)]/40 font-bold">
        Loading workspace details...
      </div>
    );
  }

  const sub = submissions[assignmentId]?.[studentId] || {};
  const isGraded = sub.status === 'Graded';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 text-[var(--theme-text)]"
    >
      {/* Hidden file input */}
      <input 
        type="file" 
        ref={pdfInputRef}
        onChange={handlePdfUpload}
        accept="application/pdf"
        className="hidden" 
      />

      {/* Top navigation row */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate(`/lecturer/assignments/submissions/${assignmentId}`)}
          className="p-2.5 bg-[var(--theme-sidebarBg)] hover:bg-[var(--theme-hover)] text-[var(--theme-text)]/75 rounded-[8px] transition-colors border border-[var(--theme-border)]"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h2 className="text-2xl font-black tracking-tight">Grading Workspace</h2>
          <p className="text-xs text-[var(--theme-text)]/50 font-bold">
            Student: {selectedStudent.name} ({selectedStudent.id}) | Assignment: {activeAssignment.title}
          </p>
        </div>
      </div>

      {/* Core split layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT WORKSPACE (60%): PDF Viewer & Canvas */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] overflow-hidden flex flex-col">
            
            {/* Control Bar */}
            <div className="p-4 border-b border-[var(--theme-border)] bg-[var(--theme-hover)]/10 flex flex-wrap justify-between items-center gap-3">
              <div className="flex items-center gap-2">
                <FileText size={16} className="text-[var(--theme-primary)]" />
                <span className="text-xs font-bold text-[var(--theme-text)] truncate max-w-[200px]">
                  {sub.file || 'No file'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* Overwrite PDF */}
                <button 
                  onClick={() => pdfInputRef.current.click()}
                  className="px-2.5 py-1.5 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] text-[var(--theme-text)]/70 hover:bg-[var(--theme-hover)]/30 hover:text-[var(--theme-primary)] rounded-[6px] text-[10px] font-black uppercase tracking-wider flex items-center gap-1 transition-colors"
                  title="Upload or Overwrite PDF file"
                >
                  <Upload size={12} />
                  Overwrite PDF
                </button>

                {/* Mode Scroll */}
                <button 
                  onClick={() => setDrawMode(false)}
                  className={`px-2.5 py-1.5 rounded-[6px] text-[10px] font-black uppercase tracking-wider flex items-center gap-1 transition-all ${
                    !drawMode 
                      ? 'bg-[var(--theme-primary)] text-white shadow-sm border border-[var(--theme-primary)]' 
                      : 'bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] text-[var(--theme-text)]/60 hover:bg-[var(--theme-hover)]/30 hover:text-[var(--theme-text)]'
                  }`}
                >
                  <MousePointer size={12} />
                  Scroll
                </button>

                {/* Mode Draw Ticks (Green) */}
                <button 
                  type="button"
                  onClick={() => { setDrawMode(true); setStampType('tick'); }}
                  className={`px-2.5 py-1.5 rounded-[6px] text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                    drawMode && stampType === 'tick'
                      ? 'bg-emerald-600 text-white shadow-sm border border-emerald-600 font-black'
                      : 'bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] text-[var(--theme-text)]/60 hover:bg-[var(--theme-hover)]/30 hover:text-[var(--theme-text)]'
                  }`}
                >
                  <img src={tickImg} alt="Tick" className="w-3.5 h-3.5 object-contain" />
                  Tick
                </button>

                {/* Mode Draw Crosses (Red) */}
                <button 
                  type="button"
                  onClick={() => { setDrawMode(true); setStampType('cross'); }}
                  className={`px-2.5 py-1.5 rounded-[6px] text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                    drawMode && stampType === 'cross'
                      ? 'bg-rose-600 text-white shadow-sm border border-rose-600 font-black'
                      : 'bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] text-[var(--theme-text)]/60 hover:bg-[var(--theme-hover)]/30 hover:text-[var(--theme-text)]'
                  }`}
                >
                  <img src={crossImg} alt="Cross" className="w-3.5 h-3.5 object-contain" />
                  Cross
                </button>

                {/* Clear Canvas */}
                <button 
                  onClick={() => setTicks([])}
                  disabled={ticks.length === 0}
                  className="px-2.5 py-1.5 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] text-[var(--theme-text)]/70 hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/30 disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-inherit rounded-[6px] text-[10px] font-black uppercase tracking-wider flex items-center gap-1 transition-colors"
                >
                  <Trash2 size={12} />
                  Clear ({ticks.length})
                </button>
              </div>
            </div>

            {/* Drawing interactive container */}
            <div className="relative w-full h-[720px] bg-zinc-800 flex items-stretch">
              
              {/* Drawing overlay */}
              <div 
                onClick={handleOverlayClick}
                style={{ zIndex: 30 }}
                className={`absolute inset-0 ${drawMode ? 'pointer-events-auto cursor-crosshair' : 'pointer-events-none'}`}
              >
                {ticks.map((tick, idx) => (
                  <img
                    key={idx}
                    src={tick.type === 'tick' ? tickImg : crossImg}
                    alt={tick.type}
                    style={{ left: `${tick.x}%`, top: `${tick.y}%` }}
                    className="absolute w-8 h-8 object-contain select-none -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] cursor-pointer hover:scale-125 transition-transform"
                    onClick={(e) => {
                      e.stopPropagation();
                      setTicks(ticks.filter((_, i) => i !== idx));
                    }}
                    title={`Click to remove ${tick.type}`}
                  />
                ))}
              </div>

              {/* PDF frame or mock document fallback */}
              {customPdfUrl ? (
                <iframe 
                  src={customPdfUrl} 
                  className="w-full h-full border-none z-10"
                  title="PDF Preview"
                />
              ) : (
                <div className="w-full h-full bg-white text-zinc-900 overflow-y-auto p-10 font-serif leading-relaxed text-xs z-10 select-text relative shadow-inner">
                  {/* Info Banner */}
                  <div className="mb-6 p-3 bg-blue-50 border border-blue-200 rounded-[6px] font-sans text-[10px] font-bold text-blue-700 flex items-center justify-between">
                    <span>💡 Testing Mode: Click "Overwrite PDF" to upload a real PDF from your device!</span>
                    <span className="px-2 py-0.5 bg-blue-100 rounded text-[9px]">{studentId} Test</span>
                  </div>

                  {/* Document Header */}
                  <div className="border-b-2 border-zinc-800 pb-4 mb-6">
                    <div className="flex justify-between font-sans text-[10px] uppercase tracking-wider font-extrabold text-zinc-500">
                      <span>Department of Software Engineering</span>
                      <span>Exam Sheet Code: SE-409</span>
                    </div>
                    <h1 className="text-lg font-black font-sans text-zinc-900 mt-2">ASSIGNMENT SUBMISSION DRAFT REPORT</h1>
                    <div className="grid grid-cols-2 gap-2 mt-4 font-sans text-[10px] text-zinc-600">
                      <div><strong className="text-zinc-800">Student Name:</strong> {selectedStudent.name}</div>
                      <div><strong className="text-zinc-800">Student ID:</strong> {selectedStudent.id}</div>
                      <div><strong className="text-zinc-800">Course Class:</strong> {activeAssignment.code} - {activeAssignment.subject}</div>
                      <div><strong className="text-zinc-800">Submitted Date:</strong> 16/05/2026 14:32:01</div>
                    </div>
                  </div>

                  {/* Document Body */}
                  <div className="space-y-6 text-zinc-800 text-[11px] leading-relaxed">
                    <div>
                      <h3 className="font-sans font-bold text-zinc-950 text-xs mb-1">1. EXECUTIVE SUMMARY & OBJECTIVES</h3>
                      <p>
                        This project proposes the architecture and design patterns for the new Student Information Management System (SIMS). 
                        The primary objective is to build a highly responsive single-page web portal using React.js 19 and custom utility styling 
                        to replace legacy systems. The platform targets three key stakeholder roles: administrators, instructors (lecturers), 
                        and active students.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-sans font-bold text-zinc-950 text-xs mb-1">2. SPECIFIC FUNCTIONAL REQUIREMENTS (FR)</h3>
                      <ul className="list-disc pl-5 space-y-1.5">
                        <li>
                          <strong>[FR-1] Course Enrollment:</strong> The portal shall support password validation checks matching the keys set 
                          dynamically by class lecturers. The student database shall update instantly upon authentication.
                        </li>
                        <li>
                          <strong>[FR-2] Document Overwrite Canvas:</strong> Teachers shall be able to upload custom PDF files into the 
                          grading workspace and draw checkmarks (ticks) or red crosses (crosses) directly onto the pages.
                        </li>
                        <li>
                          <strong>[FR-3] Roster Status Badges:</strong> The assignment submissions table shall reflect accurate grading 
                          statuses: "Chưa nộp", "Đã nộp", and "Đã chấm".
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-sans font-bold text-zinc-950 text-xs mb-1">3. MOCK DATABASE RELATIONAL SCHEMA</h3>
                      <p className="mb-2">The SQL definition files verify compliance with 3NF normalization guidelines:</p>
                      <pre className="p-3 bg-zinc-100 rounded text-[9px] font-mono text-zinc-700 overflow-x-auto border border-zinc-200">
{`CREATE TABLE Classes (
  class_code VARCHAR(10) PRIMARY KEY,
  subject_name VARCHAR(100) NOT NULL,
  enrollment_password VARCHAR(20) DEFAULT '123456'
);

CREATE TABLE Submissions (
  submission_id VARCHAR(20) PRIMARY KEY,
  assignment_id VARCHAR(20) NOT NULL,
  student_id VARCHAR(10) NOT NULL,
  grade_score INT CHECK (grade_score BETWEEN 0 AND 100),
  feedback_comment TEXT
);`}
                      </pre>
                    </div>
                  </div>

                  <div className="mt-12 text-center text-[10px] text-zinc-400 font-sans border-t pt-4">
                    Page 1 of 1 — Generated by SIMS System Portal
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>

        {/* RIGHT WORKSPACE (40%): Info & Grading Form */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] p-6 space-y-4">
            <h3 className="font-black text-[var(--theme-text)] text-base">Submission Summary</h3>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-baseline border-b border-[var(--theme-border)] pb-2">
                <span className="text-[var(--theme-text)]/60 font-medium">Student:</span>
                <span className="font-bold text-[var(--theme-text)]">{selectedStudent.name}</span>
              </div>
              <div className="flex justify-between items-baseline border-b border-[var(--theme-border)] pb-2">
                <span className="text-[var(--theme-text)]/60 font-medium">Status:</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                  isGraded ? 'bg-green-500/10 text-green-500' : 'bg-blue-500/10 text-blue-500'
                }`}>
                  {isGraded ? 'Graded' : 'Submitted (Pending)'}
                </span>
              </div>
              <div className="flex justify-between items-baseline border-b border-[var(--theme-border)] pb-2">
                <span className="text-[var(--theme-text)]/60 font-medium">File Name:</span>
                <span className="font-mono text-xs truncate max-w-[180px]" title={sub.file}>{sub.file || 'No File'}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-[var(--theme-text)]/60 font-medium">Date Received:</span>
                <span className="font-bold text-[var(--theme-text)]">{sub.date || '--'}</span>
              </div>
            </div>
          </div>

          <div className="bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] p-6">
            <h3 className="font-black text-[var(--theme-text)] text-base mb-4">Grading Score Sheet</h3>
            
            <form onSubmit={handleSaveGrade} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-black uppercase tracking-widest text-[var(--theme-text)]/60">Enter Score (0 - 100)</label>
                <input 
                  type="number"
                  min="0"
                  max="100"
                  required
                  value={gradingInfo.grade}
                  onChange={(e) => setGradingInfo({ ...gradingInfo, grade: e.target.value })}
                  placeholder="e.g. 90"
                  className="w-full px-4 py-2.5 bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-[8px] outline-none text-sm text-[var(--theme-text)] font-bold focus:border-[var(--theme-primary)]/40 transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-black uppercase tracking-widest text-[var(--theme-text)]/60">Teacher Comments</label>
                <textarea 
                  value={gradingInfo.comment}
                  onChange={(e) => setGradingInfo({ ...gradingInfo, comment: e.target.value })}
                  placeholder="Enter feedback comments here..."
                  className="w-full px-4 py-2.5 bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-[8px] outline-none text-sm text-[var(--theme-text)] font-semibold h-36 resize-none focus:border-[var(--theme-primary)]/40 transition-colors"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-3 bg-[var(--theme-primary)] hover:opacity-90 text-white font-bold text-xs uppercase tracking-widest rounded-[8px] transition-all flex items-center justify-center gap-1.5"
              >
                <CheckCircle size={14} />
                Confirm & Publish Grade
              </button>
            </form>
          </div>

        </div>

      </div>
    </motion.div>
  );
};

export default LecturerGradeAssignment;
