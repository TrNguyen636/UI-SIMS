import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Key, Eye, EyeOff, X, Save, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LecturerAssignments = () => {
  const navigate = useNavigate();
  const [passwords, setPasswords] = useState({});
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [modalClassCode, setModalClassCode] = useState('');
  const [tempPassword, setTempPassword] = useState('');
  const [showEye, setShowEye] = useState(false);

  const availableClasses = ['IT101', 'IT102', 'IT103', 'MATH201'];
  
  const classDetails = {
    'IT101': { name: 'Software Engineering', desc: 'Introduction to software processes, agile, and OOP patterns.' },
    'IT102': { name: 'Database Management Systems', desc: 'Relational databases, indexing, normal forms, and SQL.' },
    'IT103': { name: 'Web Application Development', desc: 'Frontend frameworks, SPA, state management, and Node.js.' },
    'MATH201': { name: 'Probability and Statistics', desc: 'Combinatorics, random variables, hypothesis testing, and regression.' }
  };

  useEffect(() => {
    // Sync class passwords with localStorage
    const loadedPasswords = {};
    availableClasses.forEach(code => {
      const savedPass = localStorage.getItem(`class_password_${code}`);
      if (!savedPass) {
        localStorage.setItem(`class_password_${code}`, '123456');
        loadedPasswords[code] = '123456';
      } else {
        loadedPasswords[code] = savedPass;
      }
    });
    setPasswords(loadedPasswords);
  }, []);

  const openSetPasswordModal = (code) => {
    setModalClassCode(code);
    setTempPassword(passwords[code] || '123456');
    setShowEye(false);
    setShowPasswordModal(true);
  };

  const handleSavePassword = () => {
    localStorage.setItem(`class_password_${modalClassCode}`, tempPassword);
    setPasswords(prev => ({ ...prev, [modalClassCode]: tempPassword }));
    setShowPasswordModal(false);
    alert(`Enrollment password for class ${modalClassCode} updated successfully!`);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 text-[var(--theme-text)]"
    >
      <div>
        <h2 className="text-3xl font-black tracking-tight">Course Assignments</h2>
        <p className="text-sm text-[var(--theme-text)]/50 font-bold">Select a course to view homework requirements or configure enrollment keys.</p>
      </div>

      {/* Grid of classes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {availableClasses.map((code) => {
          const details = classDetails[code];
          return (
            <div 
              key={code}
              className="bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] p-6 space-y-4 hover:border-[var(--theme-primary)]/30 transition-all flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <span className="px-3 py-1 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] text-xs font-black rounded-[8px] font-mono">
                    {code}
                  </span>
                  <GraduationCap size={20} className="text-[var(--theme-text)]/30" />
                </div>
                <h3 className="text-lg font-black text-[var(--theme-text)]">{details.name}</h3>
                <p className="text-xs text-[var(--theme-text)]/65 font-medium leading-relaxed">
                  {details.desc}
                </p>
              </div>

              {/* Enter Workspace & Password Action buttons */}
              <div className="flex gap-3 pt-2 border-t border-[var(--theme-border)]">
                <button 
                  onClick={() => openSetPasswordModal(code)}
                  className="px-4 py-2.5 bg-[var(--theme-hover)] hover:bg-[var(--theme-hover)]/80 text-[var(--theme-text)]/80 rounded-[8px] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all border border-[var(--theme-border)]"
                  title="Configure Enrollment Password"
                >
                  <Key size={14} />
                  Set Password
                </button>
                <button 
                  onClick={() => navigate(`/lecturer/assignments/course/${code}`)}
                  className="flex-1 py-2.5 bg-[var(--theme-primary)] text-white hover:opacity-90 font-bold text-xs uppercase tracking-widest rounded-[8px] transition-all flex items-center justify-center gap-1.5"
                >
                  Enter Workspace
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Password Modal with Eye Open / Eye Closed */}
      <AnimatePresence>
        {showPasswordModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowPasswordModal(false)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-sm bg-[var(--theme-bg)] rounded-[8px] shadow-none border border-[var(--theme-border)] overflow-hidden z-10"
            >
              <div className="flex justify-between items-center p-6 border-b border-[var(--theme-border)] bg-[var(--theme-sidebarBg)]">
                <div>
                  <h3 className="font-black text-lg text-[var(--theme-text)]">Set Password</h3>
                  <p className="text-xs text-[var(--theme-text)]/50 font-bold">Class Code: {modalClassCode}</p>
                </div>
                <button 
                  onClick={() => setShowPasswordModal(false)}
                  className="text-[var(--theme-text)]/40 hover:text-[var(--theme-text)] transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black uppercase tracking-widest text-[var(--theme-text)]/60">New Enrollment Password</label>
                  <div className="relative">
                    <input 
                      type={showEye ? "text" : "password"}
                      value={tempPassword}
                      onChange={(e) => setTempPassword(e.target.value)}
                      placeholder="e.g. 123456"
                      className="w-full pl-4 pr-12 py-2.5 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] outline-none text-sm font-bold text-[var(--theme-text)] font-mono"
                      autoFocus
                    />
                    <button 
                      type="button"
                      onClick={() => setShowEye(!showEye)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/40 hover:text-[var(--theme-text)] transition-colors"
                    >
                      {showEye ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button 
                    onClick={() => setShowPasswordModal(false)}
                    className="flex-1 py-2.5 bg-[var(--theme-hover)] text-[var(--theme-text)] font-black text-xs uppercase tracking-widest rounded-[8px] transition-all border border-[var(--theme-border)]"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleSavePassword}
                    className="flex-1 py-2.5 bg-[var(--theme-primary)] text-white font-black text-xs uppercase tracking-widest rounded-[8px] transition-all flex items-center justify-center gap-1.5"
                  >
                    <Save size={14} />
                    Save Password
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default LecturerAssignments;
