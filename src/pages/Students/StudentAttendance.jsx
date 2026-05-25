import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardCheck, Info, ShieldAlert, Award, Calendar, UserCheck } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const StudentAttendance = () => {
  const { currentTheme } = useTheme();

  // Filters
  const [selectedCampus, setSelectedCampus] = useState('BTEC');
  const [selectedTerm, setSelectedTerm] = useState('SUMMER 2026');
  const [selectedCourse, setSelectedCourse] = useState('SE08101');

  const campuses = ['BTEC', 'FPT APTECH', 'FPT UNIVERSITY'];
  const terms = ['SPRING 2026', 'SUMMER 2026', 'FALL 2026'];
  const courses = [
    { code: 'SE08101', name: 'APPLIED PROGRAMMING AND DESIGN PRINCIPLES (4902)', group: 'SE08101' },
    { code: 'IT103', name: 'WEB APPLICATION DEVELOPMENT (7436)', group: 'IT103' },
    { code: 'IT101', name: 'SOFTWARE ENGINEERING (4902)', group: 'IT101' }
  ];

  // Mock Attendance Database
  const attendanceData = {
    'SUMMER 2026': {
      'SE08101': {
        totalSlots: 30,
        absentCount: 1,
        logs: [
          { no: 1, date: 'Tue(05/05)', slot: 1, lecturer: 'HoangVD7', group: 'SE08101', status: 'Present', comment: '' },
          { no: 2, date: 'Tue(05/05)', slot: 2, lecturer: 'HoangVD7', group: 'SE08101', status: 'Present', comment: '' },
          { no: 3, date: 'Tue(12/05)', slot: 1, lecturer: 'HoangVD7', group: 'SE08101', status: 'Present', comment: 'Active participation' },
          { no: 4, date: 'Tue(12/05)', slot: 2, lecturer: 'HoangVD7', group: 'SE08101', status: 'Present', comment: '' },
          { no: 5, date: 'Tue(19/05)', slot: 1, lecturer: 'HoangVD7', group: 'SE08101', status: 'Absent', comment: 'Late more than 15 minutes' },
          { no: 6, date: 'Tue(19/05)', slot: 2, lecturer: 'HoangVD7', group: 'SE08101', status: 'Present', comment: '' },
          { no: 7, date: 'Tue(26/05)', slot: 1, lecturer: 'HoangVD7', group: 'SE08101', status: 'Future', comment: '' },
          { no: 8, date: 'Tue(26/05)', slot: 2, lecturer: 'HoangVD7', group: 'SE08101', status: 'Future', comment: '' },
          { no: 9, date: 'Mon(01/06)', slot: 3, lecturer: 'HoangVD7', group: 'SE08101', status: 'Future', comment: '' },
          { no: 10, date: 'Mon(01/06)', slot: 4, lecturer: 'HoangVD7', group: 'SE08101', status: 'Future', comment: '' },
          { no: 11, date: 'Tue(09/06)', slot: 1, lecturer: 'HoangVD7', group: 'SE08101', status: 'Future', comment: '' },
          { no: 12, date: 'Tue(09/06)', slot: 2, lecturer: 'HoangVD7', group: 'SE08101', status: 'Future', comment: '' }
        ]
      },
      'IT103': {
        totalSlots: 30,
        absentCount: 0,
        logs: [
          { no: 1, date: 'Mon(04/05)', slot: 1, lecturer: 'Anhdt164', group: 'IT103', status: 'Present', comment: '' },
          { no: 2, date: 'Mon(04/05)', slot: 2, lecturer: 'Anhdt164', group: 'IT103', status: 'Present', comment: 'Excellent presentation' },
          { no: 3, date: 'Wed(06/05)', slot: 1, lecturer: 'Anhdt164', group: 'IT103', status: 'Present', comment: '' },
          { no: 4, date: 'Wed(06/05)', slot: 2, lecturer: 'Anhdt164', group: 'IT103', status: 'Present', comment: '' },
          { no: 5, date: 'Mon(11/05)', slot: 1, lecturer: 'Anhdt164', group: 'IT103', status: 'Present', comment: '' },
          { no: 6, date: 'Mon(11/05)', slot: 2, lecturer: 'Anhdt164', group: 'IT103', status: 'Present', comment: '' },
          { no: 7, date: 'Wed(13/05)', slot: 1, lecturer: 'Anhdt164', group: 'IT103', status: 'Future', comment: '' },
          { no: 8, date: 'Wed(13/05)', slot: 2, lecturer: 'Anhdt164', group: 'IT103', status: 'Future', comment: '' }
        ]
      }
    },
    'SPRING 2026': {
      'IT101': {
        totalSlots: 30,
        absentCount: 2,
        logs: [
          { no: 1, date: 'Mon(05/01)', slot: 1, lecturer: 'Johnathan', group: 'IT101', status: 'Present', comment: '' },
          { no: 2, date: 'Mon(05/01)', slot: 2, lecturer: 'Johnathan', group: 'IT101', status: 'Present', comment: '' },
          { no: 3, date: 'Wed(07/01)', slot: 1, lecturer: 'Johnathan', group: 'IT101', status: 'Present', comment: '' },
          { no: 4, date: 'Wed(07/01)', slot: 2, lecturer: 'Johnathan', group: 'IT101', status: 'Present', comment: '' },
          { no: 5, date: 'Mon(12/01)', slot: 1, lecturer: 'Johnathan', group: 'IT101', status: 'Absent', comment: 'Sick leave with notice' },
          { no: 6, date: 'Mon(12/01)', slot: 2, lecturer: 'Johnathan', group: 'IT101', status: 'Absent', comment: 'Sick leave with notice' },
          { no: 7, date: 'Wed(14/01)', slot: 1, lecturer: 'Johnathan', group: 'IT101', status: 'Present', comment: '' },
          { no: 8, date: 'Wed(14/01)', slot: 2, lecturer: 'Johnathan', group: 'IT101', status: 'Present', comment: '' },
          { no: 9, date: 'Mon(19/01)', slot: 1, lecturer: 'Johnathan', group: 'IT101', status: 'Present', comment: '' },
          { no: 10, date: 'Mon(19/01)', slot: 2, lecturer: 'Johnathan', group: 'IT101', status: 'Present', comment: '' }
        ]
      }
    }
  };

  const getAttendanceSummary = () => {
    const termData = attendanceData[selectedTerm];
    if (!termData || !termData[selectedCourse]) {
      return { absentPercent: 0, absentCount: 0, totalSlots: 30, logs: [] };
    }
    const courseData = termData[selectedCourse];
    const absentPercent = ((courseData.absentCount / courseData.totalSlots) * 100).toFixed(2);
    return {
      absentPercent,
      absentCount: courseData.absentCount,
      totalSlots: courseData.totalSlots,
      logs: courseData.logs
    };
  };

  const { absentPercent, absentCount, totalSlots, logs } = getAttendanceSummary();

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Present':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] text-xs font-black bg-green-500/10 border border-green-500/20 text-green-600 uppercase tracking-wide">
            Present
          </span>
        );
      case 'Absent':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] text-xs font-black bg-red-500/10 border border-red-500/20 text-red-600 uppercase tracking-wide">
            Absent
          </span>
        );
      case 'Future':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] text-xs font-black bg-blue-500/10 border border-blue-500/20 text-blue-600 uppercase tracking-wide">
            Future
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] text-xs font-black bg-gray-500/10 border border-gray-500/20 text-gray-600 uppercase tracking-wide">
            Unknown
          </span>
        );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 text-[var(--theme-text)] max-w-7xl mx-auto w-full"
    >
      {/* Title & Info Alert Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight">Attendance Record</h2>
          <p className="text-sm text-[var(--theme-text)]/50 font-bold">Track your class attendance records and lecturers comments.</p>
        </div>

        {/* View-Only Shield Banner */}
        <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-[8px] px-3.5 py-2 text-amber-600 text-xs font-black">
          <ShieldAlert size={16} />
          <span>Read-Only Mode</span>
        </div>
      </div>

      {/* Filter Section */}
      <div className="bg-[var(--theme-sidebarBg)] p-4 rounded-[8px] border border-[var(--theme-border)] shadow-none flex flex-wrap items-center gap-6">
        {/* Term Dropdown */}
        <div className="space-y-1.5 flex-1 min-w-[200px]">
          <label className="text-[10px] font-black uppercase tracking-wider text-[var(--theme-text)]/40">
            Term
          </label>
          <select 
            value={selectedTerm}
            onChange={(e) => {
              setSelectedTerm(e.target.value);
              // reset course selection to match term options
              if (e.target.value === 'SPRING 2026') {
                setSelectedCourse('IT101');
              } else if (e.target.value === 'SUMMER 2026') {
                setSelectedCourse('SE08101');
              }
            }}
            className="w-full bg-[var(--theme-hover)]/30 border border-[var(--theme-border)] rounded-[8px] px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/40 text-[var(--theme-text)] transition-all cursor-pointer"
          >
            {terms.map(t => (
              <option key={t} value={t} className="bg-[var(--theme-sidebarBg)] text-[var(--theme-text)]">{t}</option>
            ))}
          </select>
        </div>

        {/* Course Dropdown */}
        <div className="space-y-1.5 flex-[2] min-w-[300px]">
          <label className="text-[10px] font-black uppercase tracking-wider text-[var(--theme-text)]/40">
            Course Subject
          </label>
          <select 
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="w-full bg-[var(--theme-hover)]/30 border border-[var(--theme-border)] rounded-[8px] px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/40 text-[var(--theme-text)] transition-all cursor-pointer"
          >
            {courses
              // only show courses available in selected term to prevent blank pages
              .filter(course => {
                if (selectedTerm === 'SPRING 2026') return course.code === 'IT101';
                if (selectedTerm === 'SUMMER 2026') return course.code === 'SE08101' || course.code === 'IT103';
                return false;
              })
              .map(course => (
                <option key={course.code} value={course.code} className="bg-[var(--theme-sidebarBg)] text-[var(--theme-text)]">
                  {course.code} - {course.name}
                </option>
              ))
            }
            {/* Fallback if no courses match term */}
            {selectedTerm === 'FALL 2026' && (
              <option disabled className="bg-[var(--theme-sidebarBg)] text-[var(--theme-text)]">No courses enrolled yet</option>
            )}
          </select>
        </div>
      </div>

      {/* ABSENT STATE ALERT BANNER */}
      {logs.length > 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 text-red-700 p-4 rounded-[8px] shadow-none"
        >
          <Info size={20} className="shrink-0 mt-0.5" />
          <div>
            <h4 className="font-black text-sm uppercase tracking-wide">
              ABSENT RATE WARNING
            </h4>
            <p className="text-xs font-semibold mt-1">
              You are <span className="font-black underline">{absentPercent}%</span> absent so far ({absentCount} absent on {totalSlots} total sessions). 
              Please note that exceeding 20% absence will result in course failure.
            </p>
          </div>
        </motion.div>
      ) : (
        <div className="flex items-center gap-3 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] text-[var(--theme-text)]/50 p-6 rounded-[8px] text-center justify-center font-semibold italic text-sm">
          No attendance logs available for the selected filters.
        </div>
      )}

      {/* ATTENDANCE TABLE */}
      {logs.length > 0 && (
        <div className="bg-[var(--theme-sidebarBg)] rounded-[8px] border border-[var(--theme-border)] shadow-none overflow-hidden transition-all duration-500">
          <div className="px-8 py-4 border-b border-[var(--theme-border)] bg-[var(--theme-hover)]/10 flex justify-between items-center">
            <h3 className="font-black text-xs uppercase tracking-widest text-[var(--theme-text)]/70">
              Attendance Log ({logs.length} Session Slots Recorded)
            </h3>
            <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 bg-[var(--theme-hover)] text-[var(--theme-text)]/50 rounded-[6px]">
              Lock Mode (View Only)
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--theme-hover)]/30 text-[var(--theme-text)]/40 text-[11px] font-black uppercase tracking-widest border-b border-[var(--theme-border)]">
                  <th className="py-5 px-6 w-16 text-center">No.</th>
                  <th className="py-5 px-6">Date</th>
                  <th className="py-5 px-6 text-center">Slot</th>
                  <th className="py-5 px-6">Lecturer</th>
                  <th className="py-5 px-6">Group Name</th>
                  <th className="py-5 px-6">Attendance Status</th>
                  <th className="py-5 px-6">Lecturers Comment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--theme-border)]">
                {logs.map((log) => (
                  <tr key={log.no} className="hover:bg-[var(--theme-hover)]/10 transition-colors">
                    <td className="py-5 px-6 font-semibold text-sm text-[var(--theme-text)]/60 text-center font-mono">{log.no}</td>
                    <td className="py-5 px-6 font-black text-sm text-[var(--theme-text)]">{log.date}</td>
                    <td className="py-5 px-6 font-bold text-sm text-center font-mono">{log.slot}</td>
                    <td className="py-5 px-6 font-semibold text-sm text-[var(--theme-text)]/80">{log.lecturer}</td>
                    <td className="py-5 px-6 font-mono text-sm text-[var(--theme-text)]/70">{log.group}</td>
                    <td className="py-5 px-6 font-normal text-sm">{getStatusBadge(log.status)}</td>
                    <td className="py-5 px-6 font-semibold text-xs text-[var(--theme-text)]/60 italic">
                      {log.comment || <span className="opacity-30">—</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default StudentAttendance;
