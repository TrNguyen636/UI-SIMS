import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, Clock, ClipboardCheck } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const LecturerSchedule = () => {
  const { currentTheme } = useTheme();
  const navigate = useNavigate();

  // Active Filter States
  const [selectedYear, setSelectedYear] = useState('2026');
  const [selectedWeek, setSelectedWeek] = useState('25/05 To 31/05');

  const years = ['2025', '2026'];
  const weeks = ['18/05 To 24/05', '25/05 To 31/05', '01/06 To 07/06'];

  const slots = [
    { id: 1, name: 'Slot 1', time: '7:15 - 9:15' },
    { id: 2, name: 'Slot 2', time: '9:25 - 11:25' },
    { id: 3, name: 'Slot 3', time: '12:00 - 14:00' },
    { id: 4, name: 'Slot 4', time: '14:10 - 16:10' },
    { id: 5, name: 'Slot 5', time: '16:20 - 18:20' },
    { id: 6, name: 'Slot 6', time: '18:30 - 20:30' },
    { id: 7, name: 'Slot 7', time: '20:30 - 22:30' },
  ];

  const days = [
    { key: 'Mon', label: 'Monday' },
    { key: 'Tue', label: 'Tuesday' },
    { key: 'Wed', label: 'Wednesday' },
    { key: 'Thu', label: 'Thursday' },
    { key: 'Fri', label: 'Friday' },
    { key: 'Sat', label: 'Saturday' },
    { key: 'Sun', label: 'Sunday' },
  ];

  // Lecturer has a busy schedule with classes across multiple subjects
  const scheduleData = {
    '2026': {
      '25/05 To 31/05': {
        'Mon': {
          1: { subject: 'IT101', subjectName: 'Software Engineering', classCode: 'CS-CS4902', type: 'Offline', room: '302', status: 'Attendance Taken' },
          2: { subject: 'IT101', subjectName: 'Software Engineering', classCode: 'CS-CS4902', type: 'Offline', room: '302', status: 'Attendance Taken' },
          3: { subject: 'IT103', subjectName: 'Web Application Development', classCode: 'IT-CS7436', type: 'Offline', room: '302', status: 'Attendance Taken' },
          4: { subject: 'IT103', subjectName: 'Web Application Development', classCode: 'IT-CS7436', type: 'Offline', room: '302', status: 'Attendance Taken' }
        },
        'Tue': {
          1: { subject: 'SE08101', subjectName: 'Applied Programming & Design', classCode: 'BTEC-4902', type: 'Offline', room: '113', status: 'Not yet' },
          2: { subject: 'SE08101', subjectName: 'Applied Programming & Design', classCode: 'BTEC-4902', type: 'Offline', room: '113', status: 'Not yet' },
          5: { subject: 'IT102', subjectName: 'Database Management Systems', classCode: 'DB-CS7429', type: 'Offline', room: '305', status: 'Not yet' },
          6: { subject: 'IT102', subjectName: 'Database Management Systems', classCode: 'DB-CS7429', type: 'Offline', room: '305', status: 'Not yet' }
        },
        'Wed': {
          1: { subject: 'MATH201', subjectName: 'Probability and Statistics', classCode: 'MA-CS4902', type: 'Offline', room: '101', status: 'Not yet' },
          2: { subject: 'MATH201', subjectName: 'Probability and Statistics', classCode: 'MA-CS4902', type: 'Offline', room: '101', status: 'Not yet' },
          3: { subject: 'SE08101', subjectName: 'Applied Programming & Design', classCode: 'BTEC-7429', type: 'Offline', room: '113', status: 'Not yet' },
          4: { subject: 'SE08101', subjectName: 'Applied Programming & Design', classCode: 'BTEC-7429', type: 'Offline', room: '113', status: 'Not yet' }
        },
        'Thu': {
          1: { subject: 'SE08101', subjectName: 'Applied Programming & Design', classCode: 'BTEC-7436', type: 'Offline', room: '106', status: 'Not yet' },
          2: { subject: 'SE08101', subjectName: 'Applied Programming & Design', classCode: 'BTEC-7436', type: 'Offline', room: '106', status: 'Not yet' },
          5: { subject: 'IT103', subjectName: 'Web Application Development', classCode: 'IT-CS7436', type: 'Offline', room: '302', status: 'Not yet' },
          6: { subject: 'IT103', subjectName: 'Web Application Development', classCode: 'IT-CS7436', type: 'Offline', room: '302', status: 'Not yet' }
        },
        'Fri': {
          1: { subject: 'IT102', subjectName: 'Database Management Systems', classCode: 'DB-CS7429', type: 'Offline', room: '305', status: 'Not yet' },
          2: { subject: 'IT102', subjectName: 'Database Management Systems', classCode: 'DB-CS7429', type: 'Offline', room: '305', status: 'Not yet' },
          3: { subject: 'IT101', subjectName: 'Software Engineering', classCode: 'CS-CS4902', type: 'Offline', room: '302', status: 'Not yet' },
          4: { subject: 'IT101', subjectName: 'Software Engineering', classCode: 'CS-CS4902', type: 'Offline', room: '302', status: 'Not yet' }
        }
      },
      '18/05 To 24/05': {
        'Mon': {
          1: { subject: 'IT101', subjectName: 'Software Engineering', classCode: 'CS-CS4902', type: 'Offline', room: '302', status: 'Attendance Taken' },
          2: { subject: 'IT101', subjectName: 'Software Engineering', classCode: 'CS-CS4902', type: 'Offline', room: '302', status: 'Attendance Taken' }
        },
        'Tue': {
          1: { subject: 'SE08101', subjectName: 'Applied Programming & Design', classCode: 'BTEC-4902', type: 'Offline', room: '113', status: 'Attendance Taken' },
          2: { subject: 'SE08101', subjectName: 'Applied Programming & Design', classCode: 'BTEC-4902', type: 'Offline', room: '113', status: 'Attendance Taken' }
        },
        'Wed': {
          3: { subject: 'SE08101', subjectName: 'Applied Programming & Design', classCode: 'BTEC-7429', type: 'Offline', room: '113', status: 'Attendance Taken' },
          4: { subject: 'SE08101', subjectName: 'Applied Programming & Design', classCode: 'BTEC-7429', type: 'Offline', room: '113', status: 'Attendance Taken' }
        },
        'Thu': {
          1: { subject: 'SE08101', subjectName: 'Applied Programming & Design', classCode: 'BTEC-7436', type: 'Offline', room: '106', status: 'Attendance Taken' },
          2: { subject: 'SE08101', subjectName: 'Applied Programming & Design', classCode: 'BTEC-7436', type: 'Offline', room: '106', status: 'Attendance Taken' }
        }
      },
      '01/06 To 07/06': {
        'Mon': {
          3: { subject: 'IT103', subjectName: 'Web Application Development', classCode: 'IT-CS7436', type: 'Offline', room: '302', status: 'Future' },
          4: { subject: 'IT103', subjectName: 'Web Application Development', classCode: 'IT-CS7436', type: 'Offline', room: '302', status: 'Future' }
        },
        'Tue': {
          1: { subject: 'SE08101', subjectName: 'Applied Programming & Design', classCode: 'BTEC-4902', type: 'Offline', room: '113', status: 'Future' },
          2: { subject: 'SE08101', subjectName: 'Applied Programming & Design', classCode: 'BTEC-4902', type: 'Offline', room: '113', status: 'Future' }
        },
        'Thu': {
          1: { subject: 'SE08101', subjectName: 'Applied Programming & Design', classCode: 'BTEC-7436', type: 'Offline', room: '106', status: 'Future' },
          2: { subject: 'SE08101', subjectName: 'Applied Programming & Design', classCode: 'BTEC-7436', type: 'Offline', room: '106', status: 'Future' }
        }
      }
    }
  };

  const getWeekDates = (weekStr) => {
    const [startStr] = weekStr.split(' To ');
    const [startDay, startMonth] = startStr.split('/').map(Number);
    
    const dates = {};
    const dayKeys = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    let currDay = startDay;
    let currMonth = startMonth;
    
    for (let i = 0; i < 7; i++) {
      const dStr = `${String(currDay).padStart(2, '0')}/${String(currMonth).padStart(2, '0')}`;
      dates[dayKeys[i]] = dStr;
      
      currDay++;
      const daysInMonth = (currMonth === 5) ? 31 : (currMonth === 6 ? 30 : 31);
      if (currDay > daysInMonth) {
        currDay = 1;
        currMonth++;
      }
    }
    return dates;
  };

  const weekDates = getWeekDates(selectedWeek);
  const currentWeekData = scheduleData[selectedYear]?.[selectedWeek] || {};

  const [activeMobileDay, setActiveMobileDay] = useState('Mon');

  const handlePrevWeek = () => {
    const currentIndex = weeks.indexOf(selectedWeek);
    if (currentIndex > 0) {
      setSelectedWeek(weeks[currentIndex - 1]);
    }
  };

  const handleNextWeek = () => {
    const currentIndex = weeks.indexOf(selectedWeek);
    if (currentIndex < weeks.length - 1) {
      setSelectedWeek(weeks[currentIndex + 1]);
    }
  };

  // When a lecturer clicks on a scheduled slot cell
  const handleCellClick = (dayKey, slotId, classItem) => {
    if (!classItem) return;
    const dateStr = `${dayKey}(${weekDates[dayKey]})`;
    // Redirect to the Attendance page with details
    navigate(`/lecturer/attendance?courseCode=${classItem.subject}&group=${classItem.classCode}&slot=${slotId}&date=${dateStr}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Attendance Taken':
        return 'text-green-600';
      case 'Not yet':
        return 'text-red-500 hover:underline';
      case 'Future':
        return 'text-gray-500';
      default:
        return 'text-amber-500';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 text-[var(--theme-text)] max-w-7xl mx-auto w-full"
    >
      {/* Title Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight">Teaching Schedule</h2>
          <p className="text-sm text-[var(--theme-text)]/50 font-bold">
            View your classes. Click directly on a class to take student attendance.
          </p>
        </div>

        {/* Quick controls */}
        <div className="flex items-center gap-2 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] p-1 shadow-none">
          <button 
            onClick={handlePrevWeek} 
            disabled={weeks.indexOf(selectedWeek) === 0}
            className="p-2 hover:bg-[var(--theme-hover)] text-[var(--theme-text)]/70 hover:text-[var(--theme-text)] disabled:opacity-30 rounded-[6px] transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="px-3 text-xs font-black tracking-wide font-mono">
            {selectedWeek}
          </span>
          <button 
            onClick={handleNextWeek} 
            disabled={weeks.indexOf(selectedWeek) === weeks.length - 1}
            className="p-2 hover:bg-[var(--theme-hover)] text-[var(--theme-text)]/70 hover:text-[var(--theme-text)] disabled:opacity-30 rounded-[6px] transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Filter Section */}
      <div className="bg-[var(--theme-sidebarBg)] p-4 rounded-[8px] border border-[var(--theme-border)] shadow-none flex flex-wrap items-center gap-6">
        <div className="space-y-1.5 flex-1 min-w-[150px]">
          <label className="text-[10px] font-black uppercase tracking-wider text-[var(--theme-text)]/40">Year</label>
          <select 
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="w-full bg-[var(--theme-hover)]/30 border border-[var(--theme-border)] rounded-[8px] px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/40 text-[var(--theme-text)] transition-all cursor-pointer"
          >
            {years.map(y => (
              <option key={y} value={y} className="bg-[var(--theme-sidebarBg)] text-[var(--theme-text)]">{y}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5 flex-[2] min-w-[200px]">
          <label className="text-[10px] font-black uppercase tracking-wider text-[var(--theme-text)]/40">Week Range</label>
          <select 
            value={selectedWeek}
            onChange={(e) => setSelectedWeek(e.target.value)}
            className="w-full bg-[var(--theme-hover)]/30 border border-[var(--theme-border)] rounded-[8px] px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/40 text-[var(--theme-text)] transition-all cursor-pointer"
          >
            {weeks.map(w => (
              <option key={w} value={w} className="bg-[var(--theme-sidebarBg)] text-[var(--theme-text)]">{w}</option>
            ))}
          </select>
        </div>
      </div>

      {/* SCHEDULE DESKTOP VIEW */}
      <div className="hidden lg:block bg-[var(--theme-sidebarBg)] rounded-[8px] border border-[var(--theme-border)] shadow-none overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse table-fixed min-w-[1000px]">
            <thead>
              <tr className="bg-[var(--theme-primary)] text-white text-[11px] font-black uppercase tracking-widest border-b border-[var(--theme-border)]">
                <th className="py-4 px-4 w-[160px] border-r border-[var(--theme-border)]/20 text-center font-black">Slot Duration</th>
                {days.map((day) => (
                  <th key={day.key} className="py-4 px-4 border-r last:border-r-0 border-[var(--theme-border)]/20 text-center font-black">
                    <div>{day.label}</div>
                    <div className="text-[10px] opacity-80 mt-1 font-mono">{weekDates[day.key]}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--theme-border)]">
              {slots.map((slot) => (
                <tr key={slot.id} className="hover:bg-[var(--theme-hover)]/5 transition-colors">
                  {/* Slot column */}
                  <td className="py-5 px-4 border-r border-[var(--theme-border)] bg-[var(--theme-hover)]/10 text-center font-normal">
                    <span className="block font-black text-xs text-[var(--theme-text)]">{slot.name}</span>
                    <span className="block text-[10px] text-[var(--theme-text)]/40 mt-1 font-mono font-bold flex items-center justify-center gap-1">
                      <Clock size={10} />
                      {slot.time}
                    </span>
                  </td>

                  {/* Day Columns */}
                  {days.map((day) => {
                    const classItem = currentWeekData[day.key]?.[slot.id];
                    return (
                      <td 
                        key={day.key} 
                        onClick={() => handleCellClick(day.key, slot.id, classItem)}
                        className={`p-3 border-r last:border-r-0 border-[var(--theme-border)] text-center align-middle min-h-[120px] font-normal text-xs ${
                          classItem ? 'cursor-pointer hover:bg-[var(--theme-hover)]/20 transition-colors' : ''
                        }`}
                      >
                        {classItem ? (
                          <div className="space-y-1.5 py-1">
                            {/* Subject Code */}
                            <div>
                              <span className="text-xs font-black text-blue-600 hover:underline">
                                {classItem.subject}
                              </span>
                            </div>
                            {/* Class Group Code */}
                            <div className="text-[11px] text-blue-600 font-semibold">
                              ({classItem.classCode} ({classItem.type}))
                            </div>
                            {/* Location */}
                            <div className="text-[11px] text-[var(--theme-text)]/70 font-semibold">
                              Room {classItem.room}
                            </div>
                            {/* Attendance status */}
                            <div className="text-[11px] font-black flex items-center justify-center gap-1">
                              <span className={getStatusColor(classItem.status)}>
                                ({classItem.status})
                              </span>
                            </div>
                          </div>
                        ) : null}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MOBILE FRIENDLY VIEW */}
      <div className="lg:hidden space-y-4">
        {/* Day Horizontal Scroller Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
          {days.map((day) => {
            const isSelected = activeMobileDay === day.key;
            const hasClasses = Object.keys(currentWeekData[day.key] || {}).length > 0;

            return (
              <button
                key={day.key}
                onClick={() => setActiveMobileDay(day.key)}
                className={`flex-1 min-w-[75px] py-2.5 px-3 rounded-[8px] border text-center transition-all flex flex-col items-center gap-1 relative ${
                  isSelected 
                    ? 'bg-[var(--theme-primary)] border-[var(--theme-primary)] text-white font-black' 
                    : 'bg-[var(--theme-sidebarBg)] border-[var(--theme-border)] text-[var(--theme-text)]/70 font-bold hover:bg-[var(--theme-hover)]/30'
                }`}
              >
                <span className="text-[10px] uppercase tracking-wider">{day.key}</span>
                <span className="text-xs font-mono font-bold">{weekDates[day.key]}</span>
                {hasClasses && (
                  <span className={`w-1.5 h-1.5 rounded-full absolute top-1.5 right-1.5 ${isSelected ? 'bg-white' : 'bg-[var(--theme-primary)]'}`} />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Day Class List */}
        <div className="bg-[var(--theme-sidebarBg)] rounded-[8px] border border-[var(--theme-border)] p-4 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[var(--theme-border)]">
            <h3 className="font-black text-sm uppercase tracking-wider text-[var(--theme-text)]/80">
              Schedule for {days.find(d => d.key === activeMobileDay)?.label}
            </h3>
            <span className="text-xs font-mono text-[var(--theme-text)]/40 font-bold">
              {weekDates[activeMobileDay]}
            </span>
          </div>

          <div className="space-y-4">
            {slots.map((slot) => {
              const classItem = currentWeekData[activeMobileDay]?.[slot.id];
              return (
                <div key={slot.id} className="flex gap-4 items-start">
                  <div className="w-24 text-left shrink-0 pt-1">
                    <span className="block font-black text-xs text-[var(--theme-text)]">{slot.name}</span>
                    <span className="block text-[9px] font-mono font-semibold text-[var(--theme-text)]/40 mt-0.5">
                      {slot.time}
                    </span>
                  </div>

                  <div className="flex-1">
                    {classItem ? (
                      <div 
                        onClick={() => handleCellClick(activeMobileDay, slot.id, classItem)}
                        className="p-3 border border-[var(--theme-border)] hover:border-blue-600/40 rounded-[8px] bg-[var(--theme-hover)]/10 cursor-pointer space-y-1.5 text-xs transition-colors"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="text-sm font-black text-blue-600 hover:underline inline-block">{classItem.subject}</h4>
                            <p className="text-[10px] text-[var(--theme-text)]/50 font-bold mt-0.5">{classItem.subjectName}</p>
                          </div>
                          <span className={`px-2 py-0.5 rounded-[4px] text-[9px] font-black uppercase tracking-wider border shrink-0 ${
                            classItem.status === 'Attendance Taken'
                              ? 'text-green-600 bg-green-500/10 border-green-500/20'
                              : classItem.status === 'Not yet'
                                ? 'text-red-600 bg-red-500/10 border-red-500/20'
                                : 'text-blue-600 bg-blue-500/10 border-blue-500/20'
                          }`}>
                            {classItem.status}
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-xs font-semibold text-[var(--theme-text)]/70 pt-1.5 border-t border-[var(--theme-border)]">
                          <span>Room: {classItem.room} ({classItem.type})</span>
                          <span>Group: {classItem.classCode}</span>
                        </div>
                        <div className="text-[10px] text-[var(--theme-primary)] font-black uppercase flex items-center gap-1 mt-1 justify-end">
                          <ClipboardCheck size={12} />
                          Tap to take Attendance
                        </div>
                      </div>
                    ) : (
                      <div className="py-3 text-xs text-[var(--theme-text)]/20 italic font-semibold border-b border-[var(--theme-border)]/50 pb-4">
                        No lectures scheduled for this slot.
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default LecturerSchedule;
