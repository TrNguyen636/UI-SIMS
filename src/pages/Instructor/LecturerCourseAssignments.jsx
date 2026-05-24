import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, FileText, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LecturerCourseAssignments = () => {
  const { courseCode } = useParams();
  const navigate = useNavigate();

  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState({});
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newAssignment, setNewAssignment] = useState({
    title: '',
    due: '25/05/2026'
  });

  const classDetails = {
    'IT101': { name: 'Software Engineering', desc: 'Introduction to software processes, agile, and OOP patterns.' },
    'IT102': { name: 'Database Management Systems', desc: 'Relational databases, indexing, normal forms, and SQL.' },
    'IT103': { name: 'Web Application Development', desc: 'Frontend frameworks, SPA, state management, and Node.js.' },
    'MATH201': { name: 'Probability and Statistics', desc: 'Combinatorics, random variables, hypothesis testing, and regression.' }
  };

  const studentRoster = [
    { id: 'SV001', name: 'Nguyễn Văn Sinh Viên' },
    { id: 'SV002', name: 'Trần Thị Học Sinh' },
    { id: 'SV003', name: 'Lê Văn Lớp Học' }
  ];

  const courseName = classDetails[courseCode]?.name || 'Unknown Course';
  const enrollmentPassword = localStorage.getItem(`class_password_${courseCode}`) || '123456';

  useEffect(() => {
    // Sync student assignments
    const storedAssignments = localStorage.getItem('student_assignments');
    let loaded = [];
    if (storedAssignments) {
      loaded = JSON.parse(storedAssignments);
    } else {
      loaded = [
        { id: 'a1', code: 'IT101', subject: 'Software Engineering', title: 'Assignment 1: SRS Document Drafting', due: '25/05/2026', status: 'Pending', grade: '--' },
        { id: 'a2', code: 'IT102', subject: 'Database Management Systems', title: 'Assignment 2: SQL Complex Queries & Views', due: '20/05/2026', status: 'Submitted', grade: '--' },
        { id: 'a3', code: 'IT103', subject: 'Web Application Development', title: 'Midterm Project: Build standard React SPA', due: '15/05/2026', status: 'Graded', grade: '85/100' },
        { id: 'a4', code: 'MATH201', subject: 'Quiz 2: Probability Distributions', due: '28/05/2026', status: 'Pending', grade: '--' },
        { id: 'a5', code: 'IT101', subject: 'Software Engineering', title: 'Assignment 2: Architecture & Design Pattern', due: '12/05/2026', status: 'Graded', grade: '92/100' },
        { id: 'a6', code: 'IT102', subject: 'Database Management Systems', title: 'Assignment 1: Normalization & Indexing', due: '05/05/2026', status: 'Submitted', grade: '--' },
      ];
      localStorage.setItem('student_assignments', JSON.stringify(loaded));
    }
    setAssignments(loaded);

    // Sync submissions map
    const storedSubmissions = localStorage.getItem('assignment_submissions');
    if (storedSubmissions) {
      setSubmissions(JSON.parse(storedSubmissions));
    } else {
      const initialSubmissions = {};
      loaded.forEach(asm => {
        initialSubmissions[asm.id] = {
          SV001: { status: asm.status, file: asm.status !== 'Pending' ? (asm.id === 'a3' ? 'Midterm_Project.zip' : 'SQL_Queries_Final.docx') : '', size: '2.4 MB', grade: asm.grade !== '--' ? asm.grade.split('/')[0] : '', comment: 'Good job!', date: '16/05/2026' },
          SV002: { status: asm.id === 'a3' || asm.id === 'a5' ? 'Graded' : (asm.id === 'a2' || asm.id === 'a6' ? 'Submitted' : 'Pending'), file: 'SQL_Draft_SV002.docx', size: '1.9 MB', grade: asm.id === 'a3' ? '80' : '', comment: '', date: '15/05/2026' },
          SV003: { status: asm.id === 'a3' || asm.id === 'a5' ? 'Graded' : 'Pending', file: 'Arch_Patterns_SV003.pdf', size: '3.1 MB', grade: asm.id === 'a3' ? '95' : '', comment: '', date: '14/05/2026' }
        };
      });
      localStorage.setItem('assignment_submissions', JSON.stringify(initialSubmissions));
      setSubmissions(initialSubmissions);
    }
  }, [courseCode]);

  const handleCreateAssignment = (e) => {
    e.preventDefault();
    if (!newAssignment.title) return;

    const created = {
      id: `a_${Date.now()}`,
      code: courseCode,
      subject: courseName,
      title: newAssignment.title,
      due: newAssignment.due,
      status: 'Pending',
      grade: '--'
    };

    const updatedAssignments = [created, ...assignments];
    localStorage.setItem('student_assignments', JSON.stringify(updatedAssignments));
    setAssignments(updatedAssignments);

    const updatedSubmissions = { ...submissions };
    updatedSubmissions[created.id] = {
      SV001: { status: 'Pending', file: '', size: '', grade: '', comment: '', date: '' },
      SV002: { status: 'Pending', file: '', size: '', grade: '', comment: '', date: '' },
      SV003: { status: 'Pending', file: '', size: '', grade: '', comment: '', date: '' }
    };
    localStorage.setItem('assignment_submissions', JSON.stringify(updatedSubmissions));
    setSubmissions(updatedSubmissions);

    setNewAssignment({
      title: '',
      due: '25/05/2026'
    });
    setShowCreateModal(false);
  };

  const courseAssignments = assignments.filter(a => a.code === courseCode);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 text-[var(--theme-text)]"
    >
      {/* Navigation Row */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate('/lecturer/assignments')}
          className="p-2.5 bg-[var(--theme-sidebarBg)] hover:bg-[var(--theme-hover)] text-[var(--theme-text)]/75 rounded-[8px] transition-colors border border-[var(--theme-border)]"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h2 className="text-2xl font-black tracking-tight">{courseName}</h2>
          <p className="text-xs text-[var(--theme-text)]/50 font-bold">Course: {courseCode} | Enrollment password: {enrollmentPassword}</p>
        </div>

        <button 
          onClick={() => setShowCreateModal(true)}
          className="ml-auto flex items-center gap-1.5 px-4 py-2.5 bg-[var(--theme-primary)] hover:opacity-90 text-white rounded-[8px] font-bold text-xs uppercase tracking-widest transition-all"
        >
          <Plus size={14} strokeWidth={2.5} />
          Create Task
        </button>
      </div>

      {/* Assignments list table */}
      <div className="bg-[var(--theme-sidebarBg)] rounded-[8px] border border-[var(--theme-border)] overflow-hidden">
        <div className="px-8 py-4 border-b border-[var(--theme-border)] bg-[var(--theme-hover)]/10">
          <h3 className="font-black text-xs uppercase tracking-widest text-[var(--theme-text)]/70">Published Assignments</h3>
        </div>

        <div className="overflow-x-auto">
          {courseAssignments.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--theme-hover)]/30 text-[var(--theme-text)]/40 text-[11px] font-black uppercase tracking-widest border-b border-[var(--theme-border)]">
                  <th className="py-5 px-6">Assignment Title</th>
                  <th className="py-5 px-6 text-center">Due Date</th>
                  <th className="py-5 px-6 text-center">Submissions Status</th>
                  <th className="py-5 px-6 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--theme-border)]">
                {courseAssignments.map((task, idx) => {
                  const taskSubs = submissions[task.id] || {};
                  const totalStudents = studentRoster.length;
                  const gradedCount = Object.values(taskSubs).filter(s => s.status === 'Graded').length;
                  const submittedCount = Object.values(taskSubs).filter(s => s.status === 'Submitted').length;
                  
                  return (
                    <tr key={idx} className="group hover:bg-[var(--theme-hover)]/20 transition-colors">
                      <td className="py-6 px-6 font-bold text-sm text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] transition-colors">
                        {task.title}
                      </td>
                      <td className="py-6 px-6 font-normal text-sm text-[var(--theme-text)]/70 text-center font-mono">
                        {task.due}
                      </td>
                      <td className="py-6 px-6 text-center">
                        <div className="flex flex-col items-center gap-1.5">
                          <span className={`px-2 py-0.5 rounded text-[9px] font-black tracking-wider uppercase ${
                            submittedCount > 0 
                              ? 'bg-blue-500/10 text-blue-500' 
                              : gradedCount === totalStudents 
                                ? 'bg-green-500/10 text-green-500' 
                                : 'bg-yellow-500/10 text-yellow-500'
                          }`}>
                            {submittedCount > 0 
                              ? `${submittedCount} Pending Grade` 
                              : gradedCount === totalStudents 
                                ? 'All Graded' 
                                : 'No New Submissions'}
                          </span>
                          <span className="text-[10px] text-[var(--theme-text)]/40 font-bold">
                            Graded: {gradedCount}/{totalStudents}
                          </span>
                        </div>
                      </td>
                      <td className="py-6 px-6">
                        <div className="flex justify-center">
                          <button 
                            onClick={() => navigate(`/lecturer/assignments/submissions/${task.id}`)}
                            className="px-4 py-2 bg-[var(--theme-hover)] hover:bg-[var(--theme-primary)]/10 hover:text-[var(--theme-primary)] text-[var(--theme-text)]/80 rounded-[8px] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all"
                          >
                            <FileText size={12} />
                            Submitted ASM
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <div className="py-12 text-center text-[var(--theme-text)]/40 font-bold">
              No assignments active for this course. Click "Create Task" to create one.
            </div>
          )}
        </div>
      </div>

      {/* Creation Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowCreateModal(false)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-md bg-[var(--theme-bg)] rounded-[8px] shadow-none border border-[var(--theme-border)] overflow-hidden z-10"
            >
              <div className="flex justify-between items-center p-6 border-b border-[var(--theme-border)] bg-[var(--theme-sidebarBg)]">
                <h3 className="font-black text-lg text-[var(--theme-text)]">Create Assignment</h3>
                <button 
                  onClick={() => setShowCreateModal(false)}
                  className="text-[var(--theme-text)]/40 hover:text-[var(--theme-text)] transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleCreateAssignment} className="p-6 space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-black uppercase tracking-widest text-[var(--theme-text)]/60">Class Code</label>
                  <input 
                    type="text"
                    readOnly
                    value={courseCode}
                    className="w-full px-4 py-2.5 bg-[var(--theme-hover)] border border-[var(--theme-border)] rounded-[8px] outline-none text-sm text-[var(--theme-text)]/50 font-bold font-mono cursor-not-allowed"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-black uppercase tracking-widest text-[var(--theme-text)]/60">Assignment Title</label>
                  <input 
                    type="text"
                    required
                    value={newAssignment.title}
                    onChange={(e) => setNewAssignment({ ...newAssignment, title: e.target.value })}
                    placeholder="e.g. Assignment 3: System Testing Plan"
                    className="w-full px-4 py-2.5 bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-[8px] outline-none text-sm text-[var(--theme-text)] font-semibold focus:border-[var(--theme-primary)]/40 transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-black uppercase tracking-widest text-[var(--theme-text)]/60">Due Date</label>
                  <input 
                    type="text"
                    required
                    value={newAssignment.due}
                    onChange={(e) => setNewAssignment({ ...newAssignment, due: e.target.value })}
                    placeholder="e.g. 25/05/2026"
                    className="w-full px-4 py-2.5 bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-[8px] outline-none text-sm text-[var(--theme-text)] font-semibold font-mono focus:border-[var(--theme-primary)]/40 transition-colors"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button 
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 py-2.5 bg-[var(--theme-hover)] text-[var(--theme-text)] font-black text-xs uppercase tracking-widest rounded-[8px] transition-all border border-[var(--theme-border)]"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-2.5 bg-[var(--theme-primary)] text-white font-black text-xs uppercase tracking-widest rounded-[8px] transition-all"
                  >
                    Publish
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default LecturerCourseAssignments;
