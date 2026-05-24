import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { School, Users, GraduationCap, Clock, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const LecturerDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    classesCount: 4,
    studentsCount: 118,
    assignmentsCount: 6,
    pendingGrading: 12
  });

  // Mock list of active classes
  const activeClasses = [
    { id: 'c1', code: 'IT101', name: 'Software Engineering', students: 35, schedule: 'Mon 08:00 - 10:30', room: 'R201' },
    { id: 'c2', code: 'IT102', name: 'Database Management Systems', students: 28, schedule: 'Tue 13:30 - 16:00', room: 'R305' },
    { id: 'c3', code: 'IT103', name: 'Web Application Development', students: 30, schedule: 'Wed 08:00 - 10:30', room: 'Lab 2' },
    { id: 'c4', code: 'MATH201', name: 'Probability and Statistics', students: 25, schedule: 'Fri 10:00 - 12:30', room: 'R102' }
  ];

  // Mock recent student submissions
  const [recentSubmissions, setRecentSubmissions] = useState([
    { id: 's1', studentName: 'Nguyễn Văn A', course: 'IT101', title: 'SRS Document Draft', date: '21/05/2026', time: '14:23', status: 'Pending' },
    { id: 's2', studentName: 'Lê Hoàng B', course: 'IT102', title: 'SQL Queries Assignment', date: '20/05/2026', time: '09:45', status: 'Pending' },
    { id: 's3', studentName: 'Trần Thị C', course: 'IT103', title: 'React SPA Project', date: '19/05/2026', time: '17:12', status: 'Graded', grade: '85/100' },
    { id: 's4', studentName: 'Phạm Minh D', course: 'IT101', title: 'SRS Document Draft', date: '19/05/2026', time: '11:30', status: 'Graded', grade: '92/100' },
  ]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 text-[var(--theme-text)]"
    >
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-primaryDark)] text-white p-6 sm:p-8 rounded-[8px] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">Welcome back, Trần Văn Giảng Viên!</h2>
          <p className="text-sm font-medium text-white/80">Manage your classes, review materials, and track assignments grading progress.</p>
        </div>
        <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-[8px] text-xs font-bold uppercase tracking-widest">
          Instructor Account
        </div>
      </div>

      {/* Stats Widgets */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Classes Widget */}
        <div className="bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] p-5 rounded-[8px] flex items-center gap-4">
          <div className="p-3 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] rounded-[8px]">
            <School size={24} />
          </div>
          <div>
            <p className="text-2xl font-black">{stats.classesCount}</p>
            <p className="text-xs text-[var(--theme-text)]/50 font-bold uppercase tracking-wider">Active Classes</p>
          </div>
        </div>

        {/* Students Widget */}
        <div className="bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] p-5 rounded-[8px] flex items-center gap-4">
          <div className="p-3 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] rounded-[8px]">
            <Users size={24} />
          </div>
          <div>
            <p className="text-2xl font-black">{stats.studentsCount}</p>
            <p className="text-xs text-[var(--theme-text)]/50 font-bold uppercase tracking-wider">Total Students</p>
          </div>
        </div>

        {/* Assignments Widget */}
        <div className="bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] p-5 rounded-[8px] flex items-center gap-4">
          <div className="p-3 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] rounded-[8px]">
            <GraduationCap size={24} />
          </div>
          <div>
            <p className="text-2xl font-black">{stats.assignmentsCount}</p>
            <p className="text-xs text-[var(--theme-text)]/50 font-bold uppercase tracking-wider">Assignments</p>
          </div>
        </div>

        {/* Pending Grading Widget */}
        <div className="bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] p-5 rounded-[8px] flex items-center gap-4">
          <div className="p-3 bg-yellow-500/10 text-yellow-500 rounded-[8px]">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-2xl font-black">{stats.pendingGrading}</p>
            <p className="text-xs text-[var(--theme-text)]/50 font-bold uppercase tracking-wider">Pending Grading</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Classes Table */}
        <div className="bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] p-6 lg:col-span-2 flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="font-black text-base text-[var(--theme-text)] mb-1">Your Schedule & Classes</h3>
            <p className="text-xs text-[var(--theme-text)]/50 font-bold">List of courses you currently instruct.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--theme-hover)]/30 text-[var(--theme-text)]/40 text-[10px] font-black uppercase tracking-widest border-b border-[var(--theme-border)]">
                  <th className="py-3 px-4">Class</th>
                  <th className="py-3 px-4">Course Title</th>
                  <th className="py-3 px-4 text-center">Students</th>
                  <th className="py-3 px-4">Schedule</th>
                  <th className="py-3 px-4 text-center">Room</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--theme-border)]">
                {activeClasses.map((item, idx) => (
                  <tr key={idx} className="hover:bg-[var(--theme-hover)]/10 transition-colors">
                    <td className="py-4 px-4 font-normal text-sm">
                      <span className="px-2 py-0.5 bg-[var(--theme-hover)] text-[var(--theme-text)]/70 text-[10px] font-black rounded-[8px] font-mono">{item.code}</span>
                    </td>
                    <td className="py-4 px-4 font-normal text-sm font-bold text-[var(--theme-text)]">{item.name}</td>
                    <td className="py-4 px-4 text-center text-sm font-semibold">{item.students}</td>
                    <td className="py-4 px-4 text-sm text-[var(--theme-text)]/75">{item.schedule}</td>
                    <td className="py-4 px-4 text-center text-xs font-black uppercase text-[var(--theme-primary)]">{item.room}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Submissions */}
        <div className="bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] p-6 flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="font-black text-base text-[var(--theme-text)] mb-1">Recent Submissions</h3>
            <p className="text-xs text-[var(--theme-text)]/50 font-bold">Newest items submitted by students.</p>
          </div>

          <div className="space-y-4 flex-1 overflow-y-auto max-h-[260px] pr-1">
            {recentSubmissions.map((sub, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 bg-[var(--theme-hover)]/20 border border-[var(--theme-border)] rounded-[8px]">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] font-black bg-[var(--theme-hover)] px-1.5 py-0.5 rounded font-mono text-[var(--theme-text)]/60">{sub.course}</span>
                    <p className="text-xs font-bold text-[var(--theme-text)] truncate">{sub.studentName}</p>
                  </div>
                  <p className="text-[11px] text-[var(--theme-text)]/60 truncate font-semibold">{sub.title}</p>
                  <p className="text-[9px] text-[var(--theme-text)]/40 font-bold">{sub.date} at {sub.time}</p>
                </div>
                
                {sub.status === 'Pending' ? (
                  <button 
                    onClick={() => navigate('/lecturer/assignments')}
                    className="px-2.5 py-1.5 bg-[var(--theme-primary)] text-white hover:opacity-90 rounded-[8px] font-black text-[9px] uppercase tracking-widest transition-all"
                  >
                    Grade
                  </button>
                ) : (
                  <span className="flex items-center gap-0.5 text-xs text-green-500 font-bold">
                    <CheckCircle size={12} />
                    {sub.grade}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default LecturerDashboard;