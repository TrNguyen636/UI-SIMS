import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Search, FileSpreadsheet, School, BookOpen, Award, BarChart3 } from 'lucide-react';

const LecturerViewClass = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  // Mock class database based on code ID
  const classesData = {
    'IT101': {
      code: 'IT101',
      name: 'Software Engineering',
      subject: 'SE-IT101',
      room: 'R201',
      schedule: 'Mon 08:00 - 10:30',
      avgGrade: '84.5',
      attendanceRate: '96.2%',
      studentsList: [
        { code: 'SV001', name: 'Nguyễn Văn Sinh Viên', email: 'sv001@fpt.edu.vn', phone: '0987654321', avg: '88', status: 'Excellent' },
        { code: 'SV002', name: 'Lê Hoàng Anh', email: 'anhlh@fpt.edu.vn', phone: '0912345678', avg: '78', status: 'On Track' },
        { code: 'SV003', name: 'Trần Thị Bình', email: 'binhtt@fpt.edu.vn', phone: '0934567890', avg: '92', status: 'Excellent' },
        { code: 'SV004', name: 'Phạm Minh Đức', email: 'ducpm@fpt.edu.vn', phone: '0901234567', avg: '68', status: 'Needs Attention' },
        { code: 'SV005', name: 'Đỗ Thùy Chi', email: 'chidt@fpt.edu.vn', phone: '0956789012', avg: '95', status: 'Excellent' }
      ]
    },
    'IT102': {
      code: 'IT102',
      name: 'Database Management Systems',
      subject: 'DBMS-IT102',
      room: 'R305',
      schedule: 'Tue 13:30 - 16:00',
      avgGrade: '79.2',
      attendanceRate: '94.8%',
      studentsList: [
        { code: 'SV001', name: 'Nguyễn Văn Sinh Viên', email: 'sv001@fpt.edu.vn', phone: '0987654321', avg: '81', status: 'On Track' },
        { code: 'SV003', name: 'Trần Thị Bình', email: 'binhtt@fpt.edu.vn', phone: '0934567890', avg: '85', status: 'Excellent' },
        { code: 'SV006', name: 'Hoàng Quốc Việt', email: 'viethq@fpt.edu.vn', phone: '0945678901', avg: '74', status: 'On Track' },
        { code: 'SV007', name: 'Vũ Nam Khánh', email: 'khanhvn@fpt.edu.vn', phone: '0978901234', avg: '62', status: 'Needs Attention' }
      ]
    },
    'IT103': {
      code: 'IT103',
      name: 'Web Application Development',
      subject: 'WAD-IT103',
      room: 'Lab 2',
      schedule: 'Wed 08:00 - 10:30',
      avgGrade: '86.1',
      attendanceRate: '98.0%',
      studentsList: [
        { code: 'SV001', name: 'Nguyễn Văn Sinh Viên', email: 'sv001@fpt.edu.vn', phone: '0987654321', avg: '90', status: 'Excellent' },
        { code: 'SV002', name: 'Lê Hoàng Anh', email: 'anhlh@fpt.edu.vn', phone: '0912345678', avg: '82', status: 'On Track' },
        { code: 'SV004', name: 'Phạm Minh Đức', email: 'ducpm@fpt.edu.vn', phone: '0901234567', avg: '85', status: 'Excellent' },
        { code: 'SV008', name: 'Nguyễn Thu Trang', email: 'trangnt@fpt.edu.vn', phone: '0967890123', avg: '89', status: 'Excellent' }
      ]
    },
    'MATH201': {
      code: 'MATH201',
      name: 'Probability and Statistics',
      subject: 'MATH-201',
      room: 'R102',
      schedule: 'Fri 10:00 - 12:30',
      avgGrade: '75.8',
      attendanceRate: '92.1%',
      studentsList: [
        { code: 'SV005', name: 'Đỗ Thùy Chi', email: 'chidt@fpt.edu.vn', phone: '0956789012', avg: '86', status: 'Excellent' },
        { code: 'SV007', name: 'Vũ Nam Khánh', email: 'khanhvn@fpt.edu.vn', phone: '0978901234', avg: '72', status: 'On Track' },
        { code: 'SV009', name: 'Bùi Gia Bảo', email: 'baobg@fpt.edu.vn', phone: '0923456789', avg: '64', status: 'Needs Attention' }
      ]
    }
  };

  // Find class based on route param id (default to IT101)
  const classInfo = classesData[id] || classesData['IT101'];

  const filteredStudents = classInfo.studentsList.filter(student => 
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 text-[var(--theme-text)]"
    >
      {/* Top action row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/lecturer/class')}
            className="p-2.5 bg-[var(--theme-sidebarBg)] hover:bg-[var(--theme-hover)] text-[var(--theme-text)]/75 rounded-[8px] transition-colors border border-[var(--theme-border)]"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h2 className="text-3xl font-black tracking-tight">Class Details: {classInfo.code}</h2>
            <p className="text-sm text-[var(--theme-text)]/50 font-bold">{classInfo.name}</p>
          </div>
        </div>

        <button 
          onClick={() => {
            alert('Roster list exported successfully (mock)!');
          }}
          className="flex items-center gap-1.5 px-4 py-2 bg-[var(--theme-hover)] hover:opacity-90 text-[var(--theme-text)] border border-[var(--theme-border)] rounded-[8px] font-bold text-xs uppercase tracking-widest transition-all"
        >
          <FileSpreadsheet size={14} />
          Export Roster
        </button>
      </div>

      {/* Class Profile Metric Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Class Details Card */}
        <div className="bg-[var(--theme-sidebarBg)] p-6 rounded-[8px] border border-[var(--theme-border)] space-y-4">
          <h4 className="text-xs font-black uppercase tracking-widest text-[var(--theme-text)]/40 flex items-center gap-1.5">
            <School size={14} /> Course Profile
          </h4>
          <div className="space-y-2.5">
            <div className="flex justify-between items-baseline text-sm font-semibold">
              <span className="text-[var(--theme-text)]/50 font-bold">Subject:</span>
              <span>{classInfo.name}</span>
            </div>
            <div className="flex justify-between items-baseline text-sm font-semibold">
              <span className="text-[var(--theme-text)]/50 font-bold">Subject Code:</span>
              <span className="font-mono text-xs px-2 py-0.5 bg-[var(--theme-hover)] rounded-[6px]">{classInfo.subject}</span>
            </div>
            <div className="flex justify-between items-baseline text-sm font-semibold">
              <span className="text-[var(--theme-text)]/50 font-bold">Classroom:</span>
              <span>{classInfo.room}</span>
            </div>
            <div className="flex justify-between items-baseline text-sm font-semibold">
              <span className="text-[var(--theme-text)]/50 font-bold">Schedule:</span>
              <span>{classInfo.schedule}</span>
            </div>
          </div>
        </div>

        {/* Class Performance Card (Enlarged Circle to prevent overflow) */}
        <div className="bg-[var(--theme-sidebarBg)] p-6 rounded-[8px] border border-[var(--theme-border)] space-y-4">
          <h4 className="text-xs font-black uppercase tracking-widest text-[var(--theme-text)]/40 flex items-center gap-1.5">
            <Award size={14} /> Class Performance
          </h4>
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] flex items-center justify-center font-black text-2xl shrink-0">
              {classInfo.avgGrade}%
            </div>
            <div>
              <p className="font-bold text-sm text-[var(--theme-text)]">Class Grade Average</p>
              <p className="text-xs text-[var(--theme-text)]/50 font-semibold mt-0.5">Based on published assignments.</p>
            </div>
          </div>
          <div className="border-t border-[var(--theme-border)] pt-3 flex justify-between items-center text-xs font-bold text-[var(--theme-text)]/65">
            <span>Course Grade Scale</span>
            <span>0 - 100 System</span>
          </div>
        </div>

        {/* Attendance Card (Enlarged Circle to prevent overflow) */}
        <div className="bg-[var(--theme-sidebarBg)] p-6 rounded-[8px] border border-[var(--theme-border)] space-y-4">
          <h4 className="text-xs font-black uppercase tracking-widest text-[var(--theme-text)]/40 flex items-center gap-1.5">
            <BarChart3 size={14} /> Attendance Rate
          </h4>
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-green-500/10 text-green-600 flex items-center justify-center font-black text-2xl shrink-0">
              {classInfo.attendanceRate}
            </div>
            <div>
              <p className="font-bold text-sm text-[var(--theme-text)]">Overall Attendance</p>
              <p className="text-xs text-[var(--theme-text)]/50 font-semibold mt-0.5">Outstanding weekly records.</p>
            </div>
          </div>
          <div className="border-t border-[var(--theme-border)] pt-3 flex justify-between items-center text-xs font-bold text-[var(--theme-text)]/65">
            <span>Minimum Requirement</span>
            <span className="text-red-500">80.0% Minimum</span>
          </div>
        </div>
      </div>

      {/* Search & Roster list */}
      <div className="bg-[var(--theme-sidebarBg)] rounded-[8px] border border-[var(--theme-border)] shadow-none overflow-hidden">
        
        {/* Roster header with search bar */}
        <div className="px-8 py-4 border-b border-[var(--theme-border)] bg-[var(--theme-hover)]/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="font-black text-xs uppercase tracking-widest text-[var(--theme-text)]/70">
              Student Roster ({filteredStudents.length} / {classInfo.studentsList.length})
            </h3>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/40" size={14} />
            <input 
              type="text" 
              placeholder="Search student code or name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-[8px] outline-none text-xs font-bold text-[var(--theme-text)] focus:border-[var(--theme-primary)]/40 transition-colors"
            />
          </div>
        </div>

        {/* Student list table (Customized as requested: Added Email & Phone, Removed Attendance & Actions) */}
        <div className="overflow-x-auto">
          {filteredStudents.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--theme-hover)]/30 text-[var(--theme-text)]/40 text-[10px] font-black uppercase tracking-widest border-b border-[var(--theme-border)]">
                  <th className="py-5 px-6">Student ID</th>
                  <th className="py-5 px-6">Student Name</th>
                  <th className="py-5 px-6">Email Address</th>
                  <th className="py-5 px-6 font-mono">Phone Number</th>
                  <th className="py-5 px-6 text-center">Grade Avg</th>
                  <th className="py-5 px-6 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--theme-border)]">
                {filteredStudents.map((student, idx) => (
                  <tr key={idx} className="group hover:bg-[var(--theme-hover)]/20 transition-colors">
                    <td className="py-5 px-6 font-mono font-bold text-sm text-[var(--theme-primary)]">{student.code}</td>
                    <td className="py-5 px-6 font-bold text-sm text-[var(--theme-text)]">{student.name}</td>
                    <td className="py-5 px-6 font-normal text-sm text-[var(--theme-text)]/75">{student.email}</td>
                    <td className="py-5 px-6 font-mono text-sm text-[var(--theme-text)]/75">{student.phone}</td>
                    <td className="py-5 px-6 font-mono text-sm text-center font-bold text-[var(--theme-text)]/85">{student.avg}/100</td>
                    <td className="py-5 px-6 text-center">
                      <span className={`px-2.5 py-1 rounded-[6px] text-[10px] font-black tracking-wider uppercase ${
                        student.status === 'Excellent'
                          ? 'bg-green-500/10 text-green-500'
                          : student.status === 'On Track'
                            ? 'bg-blue-500/10 text-blue-500'
                            : 'bg-red-500/10 text-red-500'
                      }`}>
                        {student.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="py-12 text-center text-[var(--theme-text)]/40 font-bold">
              No students found matching your search.
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default LecturerViewClass;
