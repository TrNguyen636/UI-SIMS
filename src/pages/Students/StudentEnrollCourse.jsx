import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Key, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const StudentEnrollCourse = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [error, setError] = useState('');

  const availableCourses = [
    { code: 'IT101', name: 'Software Engineering', teacher: 'Dr. James Smith' },
    { code: 'IT102', name: 'Database Management Systems', teacher: 'Prof. Mary Johnson' },
    { code: 'IT103', name: 'Web Application Development', teacher: 'Dr. James Smith' },
    { code: 'MATH201', name: 'Probability and Statistics', teacher: 'Prof. Linda Davis' },
  ];

  const enrolledStr = localStorage.getItem('student_enrolled_courses');
  const enrolledList = enrolledStr ? JSON.parse(enrolledStr) : ['IT101', 'IT102', 'IT103'];

  const handleEnrollClick = (course) => {
    if (enrolledList.includes(course.code)) {
      return;
    }
    setSelectedCourse(course);
    setShowModal(true);
    setError('');
    setPasswordInput('');
  };

  const handlePasswordSubmit = () => {
    const requiredPassword = localStorage.getItem(`class_password_${selectedCourse.code}`) || '123456';
    if (passwordInput === requiredPassword) {
      const currentEnrolled = localStorage.getItem('student_enrolled_courses');
      let list = currentEnrolled ? JSON.parse(currentEnrolled) : ['IT101', 'IT102', 'IT103'];
      if (!list.includes(selectedCourse.code)) {
        list.push(selectedCourse.code);
      }
      localStorage.setItem('student_enrolled_courses', JSON.stringify(list));
      localStorage.setItem('student_enrolled_course', selectedCourse.code); // Set as currently selected active filter
      setShowModal(false);
      navigate('/student/assignments');
    } else {
      setError('Incorrect password. Please try again.');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 text-[var(--theme-text)] max-w-4xl mx-auto"
    >
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black tracking-tight">Course Enrollment</h2>
        <p className="text-sm text-[var(--theme-text)]/50 font-bold">Find your course and authenticate to enroll.</p>
      </div>

      {/* Search Input */}
      <div className="relative max-w-lg mx-auto">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/40" size={18} />
        <input 
          type="text" 
          placeholder="Enter course"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/20 font-bold text-sm text-[var(--theme-text)] transition-all"
        />
      </div>

      {/* Course List */}
      <div className="bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] p-2 sm:p-6 shadow-none">
        <div className="space-y-4">
          {availableCourses
            .filter(c => c.code.toLowerCase().includes(searchQuery.toLowerCase()))
            .map((course, idx) => (
            <div 
              key={idx} 
              className="flex justify-between items-center p-4 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] hover:border-[var(--theme-primary)]/30 transition-all group"
            >
              <div className="space-y-1">
                <p className="font-bold text-base text-[var(--theme-text)] tracking-wide">{course.code} - {course.name}</p>
                <p className="text-sm text-[var(--theme-text)]/60 font-medium">{course.teacher}</p>
              </div>
              {enrolledList.includes(course.code) ? (
                <span className="px-3 py-1.5 bg-green-500/10 text-green-500 text-xs font-black rounded-[8px] uppercase tracking-wider">
                  Enrolled
                </span>
              ) : (
                <button 
                  onClick={() => handleEnrollClick(course)}
                  className="p-3 text-[var(--theme-text)]/40 hover:text-[var(--theme-primary)] hover:bg-[var(--theme-primary)]/10 rounded-[8px] transition-all"
                  title="Enroll with Password"
                >
                  <Key size={20} strokeWidth={2.5} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Password Authentication Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowModal(false)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-md bg-[var(--theme-bg)] rounded-[8px] shadow-none border border-[var(--theme-border)] overflow-hidden z-10"
            >
              <div className="flex justify-between items-center p-6 border-b border-[var(--theme-border)] bg-[var(--theme-sidebarBg)]">
                <h3 className="font-black text-lg text-[var(--theme-text)]">Password Authentication</h3>
                <button 
                  onClick={() => setShowModal(false)}
                  className="text-[var(--theme-text)]/40 hover:text-[var(--theme-text)] transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-[var(--theme-text)]/60">Enter Password</label>
                  <input 
                    type="password"
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      setError('');
                    }}
                    placeholder="Enter course password (try: 123456)"
                    className="w-full px-4 py-3 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/20 font-bold text-sm text-[var(--theme-text)] transition-all"
                    autoFocus
                  />
                  {error && <p className="text-red-500 text-xs font-bold mt-1">{error}</p>}
                </div>

                <div className="flex gap-3 pt-2">
                  <button 
                    onClick={() => setShowModal(false)}
                    className="flex-1 py-2.5 bg-[var(--theme-hover)] hover:bg-[var(--theme-hover)]/80 text-[var(--theme-text)] font-black text-xs uppercase tracking-widest rounded-[8px] transition-all shadow-none"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handlePasswordSubmit}
                    className="flex-1 py-2.5 bg-[var(--theme-primary)] hover:opacity-90 text-white font-black text-xs uppercase tracking-widest rounded-[8px] transition-all shadow-none"
                  >
                    Confirm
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

export default StudentEnrollCourse;
