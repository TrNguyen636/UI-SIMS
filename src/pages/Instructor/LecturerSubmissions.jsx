import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit } from 'lucide-react';
import { motion } from 'framer-motion';

const LecturerSubmissions = () => {
  const { assignmentId } = useParams();
  const navigate = useNavigate();

  const [activeAssignment, setActiveAssignment] = useState(null);
  const [submissions, setSubmissions] = useState({});

  const studentRoster = [
    { id: 'SV001', name: 'Nguyễn Văn Sinh Viên', email: 'sv001@school.edu.vn', phone: '0987654321' },
    { id: 'SV002', name: 'Trần Thị Học Sinh', email: 'sv002@school.edu.vn', phone: '0912345678' },
    { id: 'SV003', name: 'Lê Văn Lớp Học', email: 'sv003@school.edu.vn', phone: '0901234567' }
  ];

  useEffect(() => {
    // Load assignments
    const storedAssignments = localStorage.getItem('student_assignments');
    if (storedAssignments) {
      const list = JSON.parse(storedAssignments);
      const found = list.find(a => a.id === assignmentId);
      if (found) {
        setActiveAssignment(found);
      }
    }

    // Load submissions mapping
    const storedSubmissions = localStorage.getItem('assignment_submissions');
    if (storedSubmissions) {
      setSubmissions(JSON.parse(storedSubmissions));
    }
  }, [assignmentId]);

  if (!activeAssignment) {
    return (
      <div className="py-12 text-center text-[var(--theme-text)]/40 font-bold">
        Loading assignment details...
      </div>
    );
  }

  const taskSubs = submissions[assignmentId] || {};

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 text-[var(--theme-text)]"
    >
      {/* Navigation header */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate(`/lecturer/assignments/course/${activeAssignment.code}`)}
          className="p-2.5 bg-[var(--theme-sidebarBg)] hover:bg-[var(--theme-hover)] text-[var(--theme-text)]/75 rounded-[8px] transition-colors border border-[var(--theme-border)]"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h2 className="text-2xl font-black tracking-tight">Student Submissions</h2>
          <p className="text-xs text-[var(--theme-text)]/50 font-bold">{activeAssignment.title} ({activeAssignment.code})</p>
        </div>
      </div>

      {/* Submission Roster List */}
      <div className="bg-[var(--theme-sidebarBg)] rounded-[8px] border border-[var(--theme-border)] overflow-hidden">
        <div className="px-8 py-4 border-b border-[var(--theme-border)] bg-[var(--theme-hover)]/10">
          <h3 className="font-black text-xs uppercase tracking-widest text-[var(--theme-text)]/70">Submissions Status Overview</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[var(--theme-hover)]/30 text-[var(--theme-text)]/40 text-[11px] font-black uppercase tracking-widest border-b border-[var(--theme-border)]">
                <th className="py-5 px-6">Student ID</th>
                <th className="py-5 px-6">Student Name</th>
                <th className="py-5 px-6">Email Address</th>
                <th className="py-5 px-6 text-center">Status</th>
                <th className="py-5 px-6 text-center">Grade Score</th>
                <th className="py-5 px-6 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--theme-border)]">
              {studentRoster.map((student) => {
                const studentSub = taskSubs[student.id] || { status: 'Pending', grade: '' };
                return (
                  <tr key={student.id} className="group hover:bg-[var(--theme-hover)]/20 transition-colors">
                    <td className="py-5 px-6 font-bold text-sm font-mono text-[var(--theme-text)]/65">{student.id}</td>
                    <td className="py-5 px-6 font-black text-sm text-[var(--theme-text)]">{student.name}</td>
                    <td className="py-5 px-6 font-medium text-xs text-[var(--theme-text)]/60">{student.email}</td>
                    <td className="py-5 px-6 text-center">
                      <span className={`px-3 py-1 rounded-[8px] text-[10px] font-black tracking-wider uppercase ${
                        studentSub.status === 'Pending' 
                          ? 'bg-yellow-500/10 text-yellow-500' 
                          : studentSub.status === 'Submitted' 
                            ? 'bg-blue-500/10 text-blue-500' 
                            : 'bg-green-500/10 text-green-500'
                      }`}>
                        {studentSub.status === 'Pending' ? 'Chưa nộp' : studentSub.status === 'Submitted' ? 'Đã nộp' : 'Đã chấm'}
                      </span>
                    </td>
                    <td className="py-5 px-6 text-center font-bold text-sm font-mono text-[var(--theme-text)]/75">
                      {studentSub.status === 'Graded' ? `${studentSub.grade}/100` : '--'}
                    </td>
                    <td className="py-5 px-6">
                      <div className="flex justify-center">
                        {studentSub.status === 'Pending' ? (
                          <button 
                            disabled
                            className="px-3.5 py-1.5 bg-[var(--theme-hover)]/40 text-[var(--theme-text)]/30 rounded-[8px] font-bold text-[10px] uppercase cursor-not-allowed border border-[var(--theme-border)]"
                          >
                            Review
                          </button>
                        ) : (
                          <button 
                            onClick={() => navigate(`/lecturer/assignments/grade/${assignmentId}/${student.id}`)}
                            className="px-4 py-2 bg-[var(--theme-hover)] hover:bg-[var(--theme-primary)]/10 hover:text-[var(--theme-primary)] text-[var(--theme-text)]/80 rounded-[8px] font-bold text-xs uppercase tracking-wider flex items-center gap-1 transition-all"
                          >
                            <Edit size={12} />
                            {studentSub.status === 'Submitted' ? 'Grade' : 'Regrade'}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default LecturerSubmissions;
