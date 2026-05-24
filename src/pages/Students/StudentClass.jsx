import React from 'react';
import { School, User, Mail, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const StudentClass = () => {
  const navigate = useNavigate();

  const classList = [
    { id: 'CLA001', name: 'IT01 - Computer Science', subject: 'Software Engineering', lecturer: 'Dr. Johnathan', semester: 'Fall 2026' },
    { id: 'CLA002', name: 'IT02 - Database Systems', subject: 'Database Management Systems', lecturer: 'Ms. Sarah Miller', semester: 'Fall 2026' },
    { id: 'CLA003', name: 'IT03 - Web Dev', subject: 'Web Application Development', lecturer: 'Mr. Alex Cator', semester: 'Fall 2026' },
    { id: 'CLA004', name: 'MATH01 - Statistics', subject: 'Probability and Statistics', lecturer: 'Dr. Evelyn Martinez', semester: 'Fall 2026' },
  ];

  const handleRowClick = (classId) => {
    navigate(`/student/class/view/${classId}`);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 text-[var(--theme-text)]"
    >
      <div>
        <h2 className="text-3xl font-black tracking-tight">My Classes</h2>
        <p className="text-sm text-[var(--theme-text)]/50 font-bold">List of all your active classes for the current semester.</p>
      </div>

      {/* Class List Section */}
      <div className="bg-[var(--theme-sidebarBg)] rounded-[8px] border border-[var(--theme-border)] shadow-none overflow-hidden transition-all duration-500">
        <div className="px-8 py-4 border-b border-[var(--theme-border)] bg-[var(--theme-hover)]/10">
          <h3 className="font-black text-xs uppercase tracking-widest text-[var(--theme-text)]/70">Class List</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[var(--theme-hover)]/30 text-[var(--theme-text)]/40 text-[11px] font-black uppercase tracking-widest border-b border-[var(--theme-border)]">
                <th className="py-5 px-6">Class ID</th>
                <th className="py-5 px-6">Class Name</th>
                <th className="py-5 px-6">Subject</th>
                <th className="py-5 px-6">Lecturer</th>
                <th className="py-5 px-6">Semester</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--theme-border)]">
              {classList.map((cls, idx) => (
                <tr 
                  key={idx} 
                  onClick={() => handleRowClick(cls.id)}
                  className="group hover:bg-[var(--theme-hover)]/20 transition-colors hover:no-underline cursor-pointer"
                >
                  <td className="py-6 px-6 font-normal text-sm group-hover:no-underline">{cls.id}</td>
                  <td className="py-6 px-6 font-normal text-sm text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] transition-colors group-hover:no-underline">{cls.name}</td>
                  <td className="py-6 px-6 font-normal text-sm text-[var(--theme-text)]/70 group-hover:no-underline">{cls.subject}</td>
                  <td className="py-6 px-6 font-normal text-sm text-[var(--theme-text)]/70 group-hover:no-underline">{cls.lecturer}</td>
                  <td className="py-6 px-6 font-normal text-sm text-[var(--theme-text)]/70 group-hover:no-underline">{cls.semester}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default StudentClass;
