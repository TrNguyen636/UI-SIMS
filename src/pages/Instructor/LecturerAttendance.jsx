import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardCheck, ArrowLeft, Check, AlertCircle, Save, CheckSquare, Square } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import defaultAvatar from '../../assets/person.jpg';

const LecturerAttendance = () => {
  const { currentTheme } = useTheme();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Retrieve params from URL if navigated from Schedule
  const paramCourse = searchParams.get('courseCode') || '';
  const paramGroup = searchParams.get('group') || '';
  const paramSlot = searchParams.get('slot') || '';
  const paramDate = searchParams.get('date') || '';

  // Form Filter States
  const [selectedTerm, setSelectedTerm] = useState('SUMMER 2026');
  const [selectedCourse, setSelectedCourse] = useState(paramCourse || 'SE08101');
  const [selectedGroup, setSelectedGroup] = useState(paramGroup || 'BTEC-4902');
  const [selectedSlot, setSelectedSlot] = useState(paramSlot || '1');
  const [selectedDate, setSelectedDate] = useState(paramDate || 'Tue(26/05)');

  // Success Toast state
  const [showToast, setShowToast] = useState(false);

  const terms = ['SUMMER 2026', 'SPRING 2026'];
  const courses = [
    { code: 'SE08101', name: 'Applied Programming & Design Principles' },
    { code: 'IT103', name: 'Web Application Development' },
    { code: 'IT101', name: 'Software Engineering' },
    { code: 'IT102', name: 'Database Management Systems' },
    { code: 'MATH201', name: 'Probability and Statistics' }
  ];
  const groups = ['BTEC-4902', 'BTEC-7429', 'BTEC-7436', 'IT-CS7436', 'DB-CS7429', 'MA-CS4902', 'CS-CS4902'];
  const slots = ['1', '2', '3', '4', '5', '6', '7'];
  const dates = ['Mon(25/05)', 'Tue(26/05)', 'Wed(27/05)', 'Thu(28/05)', 'Fri(29/05)'];

  // Mock Student Database grouped by class group code
  const studentsByGroup = {
    'BTEC-4902': [
      { id: 'STD001', name: 'David Vu' },
      { id: 'STD002', name: 'Nguyễn Văn A' },
      { id: 'STD003', name: 'Trần Thị B' },
      { id: 'STD004', name: 'Lê Văn C' },
      { id: 'STD005', name: 'Phạm Minh H' }
    ],
    'CS-CS4902': [
      { id: 'STD001', name: 'David Vu' },
      { id: 'STD002', name: 'Nguyễn Văn A' },
      { id: 'STD003', name: 'Trần Thị B' },
      { id: 'STD004', name: 'Lê Văn C' }
    ],
    'MA-CS4902': [
      { id: 'STD001', name: 'David Vu' },
      { id: 'STD002', name: 'Nguyễn Văn A' },
      { id: 'STD004', name: 'Lê Văn C' }
    ],
    'BTEC-7429': [
      { id: 'STD006', name: 'Hoàng Văn D' },
      { id: 'STD007', name: 'Phạm Thị E' },
      { id: 'STD008', name: 'Đỗ Văn F' }
    ],
    'DB-CS7429': [
      { id: 'STD006', name: 'Hoàng Văn D' },
      { id: 'STD007', name: 'Phạm Thị E' },
      { id: 'STD008', name: 'Đỗ Văn F' }
    ],
    'BTEC-7436': [
      { id: 'STD009', name: 'Nguyễn Thị G' },
      { id: 'STD010', name: 'Bùi Văn H' },
      { id: 'STD011', name: 'Phan Văn I' }
    ],
    'IT-CS7436': [
      { id: 'STD009', name: 'Nguyễn Thị G' },
      { id: 'STD010', name: 'Bùi Văn H' },
      { id: 'STD011', name: 'Phan Văn I' }
    ]
  };

  // State to hold editable attendance records
  const [attendanceRecords, setAttendanceRecords] = useState([]);

  // Load students when Group or URL params change
  useEffect(() => {
    const students = studentsByGroup[selectedGroup] || studentsByGroup['BTEC-4902'];
    const formatted = students.map((std, idx) => ({
      no: idx + 1,
      id: std.id,
      name: std.name,
      avatar: defaultAvatar, // Use imported images.png
      present: true, // Default to present
      comment: ''
    }));
    setAttendanceRecords(formatted);
  }, [selectedGroup]);

  // Sync state if parameters change in URL
  useEffect(() => {
    if (paramCourse) setSelectedCourse(paramCourse);
    if (paramGroup) setSelectedGroup(paramGroup);
    if (paramSlot) setSelectedSlot(paramSlot);
    if (paramDate) {
      if (dates.includes(paramDate)) {
        setSelectedDate(paramDate);
      } else {
        // add date dynamically if not in preset
        setSelectedDate(paramDate);
      }
    }
  }, [paramCourse, paramGroup, paramSlot, paramDate]);

  // Calculate statistics
  const totalStudents = attendanceRecords.length;
  const presentCount = attendanceRecords.filter(r => r.present).length;
  const absentCount = totalStudents - presentCount;

  // Toggle present status for a specific student
  const handleCheckboxChange = (studentId) => {
    setAttendanceRecords(prev =>
      prev.map(r => r.id === studentId ? { ...r, present: !r.present } : r)
    );
  };

  // Handle comment change
  const handleCommentChange = (studentId, text) => {
    setAttendanceRecords(prev =>
      prev.map(r => r.id === studentId ? { ...r, comment: text } : r)
    );
  };

  // Select all or Deselect all present
  const handleSelectAll = (status) => {
    setAttendanceRecords(prev =>
      prev.map(r => ({ ...r, present: status }))
    );
  };

  // Save Attendance mock action
  const handleSaveAttendance = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 4000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 text-[var(--theme-text)] max-w-7xl mx-auto w-full"
    >
      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-6 right-6 bg-green-600 text-white px-5 py-3.5 rounded-[8px] flex items-center gap-3 shadow-lg z-50 font-black text-sm"
          >
            <Check size={18} strokeWidth={3} />
            <span>Attendance saved successfully for {selectedGroup}!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header and Back navigation */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/lecturer/schedule')}
            className="p-2 bg-[var(--theme-hover)]/50 hover:bg-[var(--theme-hover)] text-[var(--theme-text)]/70 hover:text-[var(--theme-text)] rounded-[8px] transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-3xl font-black tracking-tight">Student Attendance</h2>
            <p className="text-sm text-[var(--theme-text)]/50 font-bold">
              Mark checkboxes for present students and write comments.
            </p>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="bg-[var(--theme-sidebarBg)] p-4 rounded-[8px] border border-[var(--theme-border)] shadow-none grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
        {/* Term */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-black uppercase tracking-wider text-[var(--theme-text)]/40">Term</label>
          <select
            value={selectedTerm}
            onChange={(e) => setSelectedTerm(e.target.value)}
            className="w-full bg-[var(--theme-hover)]/30 border border-[var(--theme-border)] rounded-[8px] px-3 py-2 text-sm font-semibold focus:outline-none text-[var(--theme-text)] cursor-pointer"
          >
            {terms.map(t => <option key={t} value={t} className="bg-[var(--theme-sidebarBg)]">{t}</option>)}
          </select>
        </div>

        {/* Course */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-black uppercase tracking-wider text-[var(--theme-text)]/40">Subject</label>
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="w-full bg-[var(--theme-hover)]/30 border border-[var(--theme-border)] rounded-[8px] px-3 py-2 text-sm font-semibold focus:outline-none text-[var(--theme-text)] cursor-pointer"
          >
            {courses.map(c => <option key={c.code} value={c.code} className="bg-[var(--theme-sidebarBg)]">{c.code} - {c.name}</option>)}
          </select>
        </div>

        {/* Class Group */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-black uppercase tracking-wider text-[var(--theme-text)]/40">Class Group</label>
          <select
            value={selectedGroup}
            onChange={(e) => setSelectedGroup(e.target.value)}
            className="w-full bg-[var(--theme-hover)]/30 border border-[var(--theme-border)] rounded-[8px] px-3 py-2 text-sm font-semibold focus:outline-none text-[var(--theme-text)] cursor-pointer"
          >
            {groups.map(g => <option key={g} value={g} className="bg-[var(--theme-sidebarBg)]">{g}</option>)}
          </select>
        </div>

        {/* Slot */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-black uppercase tracking-wider text-[var(--theme-text)]/40">Slot</label>
          <select
            value={selectedSlot}
            onChange={(e) => setSelectedSlot(e.target.value)}
            className="w-full bg-[var(--theme-hover)]/30 border border-[var(--theme-border)] rounded-[8px] px-3 py-2 text-sm font-semibold focus:outline-none text-[var(--theme-text)] cursor-pointer"
          >
            {slots.map(s => <option key={s} value={s} className="bg-[var(--theme-sidebarBg)]">Slot {s}</option>)}
          </select>
        </div>

        {/* Date */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-black uppercase tracking-wider text-[var(--theme-text)]/40">Date</label>
          <select
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full bg-[var(--theme-hover)]/30 border border-[var(--theme-border)] rounded-[8px] px-3 py-2 text-sm font-semibold focus:outline-none text-[var(--theme-text)] cursor-pointer"
          >
            {dates.includes(selectedDate) ? null : <option value={selectedDate} className="bg-[var(--theme-sidebarBg)]">{selectedDate}</option>}
            {dates.map(d => <option key={d} value={d} className="bg-[var(--theme-sidebarBg)]">{d}</option>)}
          </select>
        </div>
      </div>

      {/* Student List Grid */}
      <div className="bg-[var(--theme-sidebarBg)] rounded-[8px] border border-[var(--theme-border)] shadow-none overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[var(--theme-primary)] text-white text-[11px] font-black uppercase tracking-widest border-b border-[var(--theme-border)]">
                <th className="py-5 px-6 w-16 text-center">No.</th>
                <th className="py-5 px-6">Student ID</th>
                <th className="py-5 px-6">Full Name</th>
                <th className="py-5 px-6 w-24 text-center">Image</th>
                <th className="py-5 px-6 text-center w-32">Present Status</th>
                <th className="py-5 px-6 w-[260px]">Lecturers Comments</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--theme-border)]">
              {attendanceRecords.map((record) => (
                <tr key={record.id} className="hover:bg-[var(--theme-hover)]/10 transition-colors">
                  <td className="py-4 px-6 font-semibold text-sm text-[var(--theme-text)]/60 text-center font-mono">{record.no}</td>
                  <td className="py-4 px-6 font-bold text-sm text-[var(--theme-text)]">{record.id}</td>
                  <td className="py-4 px-6 font-black text-sm text-[var(--theme-text)]">{record.name}</td>
                  <td className="py-4 px-6 text-center align-middle">
                    <div className="mx-auto w-[90px] h-[120px] p-1.5 bg-white border border-gray-200 rounded-lg shadow-sm">
                      <img
                        src={record.avatar}
                        alt={record.name}
                        className="w-full h-full object-cover rounded-[4px]"
                      />
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center align-middle">
                    <div className="flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => handleCheckboxChange(record.id)}
                        className={`w-6 h-6 rounded-[6px] border flex items-center justify-center transition-all cursor-pointer ${
                          record.present
                            ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm'
                            : 'bg-white border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        {record.present && <Check size={14} strokeWidth={3} />}
                      </button>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <input
                      type="text"
                      placeholder="Add comment..."
                      value={record.comment}
                      onChange={(e) => handleCommentChange(record.id, e.target.value)}
                      className="w-full bg-[var(--theme-hover)]/30 border border-[var(--theme-border)] rounded-[6px] px-3 py-1.5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[var(--theme-primary)]/50 text-[var(--theme-text)] transition-all"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Save Bar */}
        <div className="p-5 border-t border-[var(--theme-border)] bg-[var(--theme-hover)]/10 flex justify-end">
          <button
            onClick={handleSaveAttendance}
            className="flex items-center gap-2 px-5 py-2.5 bg-[var(--theme-primary)] hover:bg-[var(--theme-primaryDark)] text-white font-black text-sm rounded-[8px] shadow-sm transition-all"
          >
            <Save size={16} />
            Save Attendance
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default LecturerAttendance;
