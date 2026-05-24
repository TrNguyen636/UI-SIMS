import React from 'react';
import { useNavigate } from 'react-router-dom';
import { School, Users, Eye, BookOpen, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const LecturerClass = () => {
  const navigate = useNavigate();

  // Mock list of classes taught
  const classesList = [
    { 
      id: 'c1', 
      code: 'IT101', 
      name: 'Software Engineering', 
      subject: 'SE-IT101', 
      students: 35, 
      schedule: 'Mon 08:00 - 10:30', 
      room: 'R201'
    },
    { 
      id: 'c2', 
      code: 'IT102', 
      name: 'Database Management Systems', 
      subject: 'DBMS-IT102', 
      students: 28, 
      schedule: 'Tue 13:30 - 16:00', 
      room: 'R305'
    },
    { 
      id: 'c3', 
      code: 'IT103', 
      name: 'Web Application Development', 
      subject: 'WAD-IT103', 
      students: 30, 
      schedule: 'Wed 08:00 - 10:30', 
      room: 'Lab 2'
    },
    { 
      id: 'c4', 
      code: 'MATH201', 
      name: 'Probability and Statistics', 
      subject: 'MATH-201', 
      students: 25, 
      schedule: 'Fri 10:00 - 12:30', 
      room: 'R102'
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 text-[var(--theme-text)]"
    >
      <div>
        <h2 className="text-3xl font-black tracking-tight">My Classes</h2>
        <p className="text-sm text-[var(--theme-text)]/50 font-bold">Manage class lists, schedule courses, and view student directories.</p>
      </div>

      {/* Grid of Class Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {classesList.map((item, idx) => (
          <div key={idx} className="bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] p-6 flex flex-col justify-between hover:border-[var(--theme-primary)]/40 transition-all duration-300">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="px-2.5 py-1 bg-[var(--theme-hover)] text-[var(--theme-text)]/70 text-xs font-black rounded-[8px] font-mono">
                  {item.code}
                </span>
                <span className="text-xs font-black uppercase text-[var(--theme-primary)] tracking-wider">
                  Room: {item.room}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-[var(--theme-text)] mb-1">{item.name}</h3>
              <p className="text-xs text-[var(--theme-text)]/50 font-bold mb-6 flex items-center gap-1">
                <BookOpen size={12} />
                Subject Code: {item.subject}
              </p>

              <div className="space-y-2 border-t border-[var(--theme-border)] pt-4 mb-6">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-[var(--theme-text)]/60 flex items-center gap-1.5 font-bold"><Users size={16} /> Students Enrolled</span>
                  <span>{item.students} students</span>
                </div>
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-[var(--theme-text)]/60 flex items-center gap-1.5 font-bold"><Clock size={16} /> Weekly Schedule</span>
                  <span className="text-right">{item.schedule}</span>
                </div>
              </div>
            </div>

            <button 
              onClick={() => navigate(`/lecturer/class/view/${item.code}`)}
              className="w-full py-2.5 bg-[var(--theme-hover)] text-[var(--theme-text)] hover:bg-[var(--theme-primary)]/10 hover:text-[var(--theme-primary)] font-bold text-xs uppercase tracking-widest rounded-[8px] flex items-center justify-center gap-2 transition-all active:scale-[0.99] border-2 border-transparent"
            >
              <Eye size={14} />
              View Class Details
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default LecturerClass;
