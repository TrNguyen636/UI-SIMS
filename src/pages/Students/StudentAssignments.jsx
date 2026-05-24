import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, CheckCircle, ChevronDown, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const StudentAssignments = () => {
  const navigate = useNavigate();
  const [assignments, setAssignments] = useState([]);
  
  // State for enrolled courses list
  const [enrolledList, setEnrolledList] = useState([]);
  // State for active course filter
  const [activeFilter, setActiveFilter] = useState('All');

  // Check enrollment list and initialize assignments in localStorage
  useEffect(() => {
    // 1. Initialize enrolled courses if not present
    let enrolled = localStorage.getItem('student_enrolled_courses');
    if (!enrolled) {
      const defaultEnrolled = ['IT101', 'IT102', 'IT103'];
      localStorage.setItem('student_enrolled_courses', JSON.stringify(defaultEnrolled));
      enrolled = JSON.stringify(defaultEnrolled);
    }
    const parsedEnrolled = JSON.parse(enrolled);
    setEnrolledList(parsedEnrolled);

    // 2. Initialize active filter (default to 'All' or whatever was active)
    const active = localStorage.getItem('student_enrolled_course') || 'All';
    setActiveFilter(active);

    // 3. Initial mock assignments data with 0-100 grading scale
    const defaultAssignments = [
      { id: 'a1', code: 'IT101', subject: 'Software Engineering', title: 'Assignment 1: SRS Document Drafting', due: '25/05/2026', status: 'Pending', grade: '--' },
      { id: 'a2', code: 'IT102', subject: 'Database Management Systems', title: 'Assignment 2: SQL Complex Queries & Views', due: '20/05/2026', status: 'Submitted', grade: '--' },
      { id: 'a3', code: 'IT103', subject: 'Web Application Development', title: 'Midterm Project: Build standard React SPA', due: '15/05/2026', status: 'Graded', grade: '85/100' },
      { id: 'a4', code: 'MATH201', subject: 'Probability and Statistics', title: 'Quiz 2: Probability Distributions', due: '28/05/2026', status: 'Pending', grade: '--' },
      { id: 'a5', code: 'IT101', subject: 'Software Engineering', title: 'Assignment 2: Architecture & Design Pattern', due: '12/05/2026', status: 'Graded', grade: '92/100' },
      { id: 'a6', code: 'IT102', subject: 'Database Management Systems', title: 'Assignment 1: Normalization & Indexing', due: '05/05/2026', status: 'Submitted', grade: '--' },
    ];

    const stored = localStorage.getItem('student_assignments');
    if (!stored || JSON.parse(stored).length < 6) {
      localStorage.setItem('student_assignments', JSON.stringify(defaultAssignments));
      setAssignments(defaultAssignments);
    } else {
      setAssignments(JSON.parse(stored));
    }
  }, []);

  const handleFilterChange = (e) => {
    const value = e.target.value;
    setActiveFilter(value);
    localStorage.setItem('student_enrolled_course', value);
  };

  // Filter assignments based on selected dropdown course
  const filteredAssignments = assignments.filter(task => {
    // Only display assignments for enrolled courses
    const isEnrolled = enrolledList.includes(task.code);
    if (!isEnrolled) return false;

    // Filter by selected course option
    if (activeFilter === 'All') return true;
    return task.code === activeFilter;
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 text-[var(--theme-text)]"
    >
      {/* Top Header Block with Dropdown & Enroll Button */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight">My Assignments</h2>
          <p className="text-sm text-[var(--theme-text)]/50 font-bold">Review active homework projects, deadlines, and grade results.</p>
        </div>
        
        {/* Dropdown Course Switcher & Enroll Button */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:flex-initial">
            <select 
              value={activeFilter}
              onChange={handleFilterChange}
              className="w-full md:w-56 px-4 py-2.5 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] outline-none font-bold text-sm text-[var(--theme-text)] transition-all cursor-pointer appearance-none pr-10"
            >
              <option value="All">All Enrolled Courses</option>
              {enrolledList.map((code, idx) => (
                <option key={idx} value={code}>{code}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/40 pointer-events-none" size={16} />
          </div>

          <button 
            onClick={() => navigate('/student/assignments/enroll')}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-[var(--theme-primary)] hover:opacity-90 text-white rounded-[8px] font-bold text-xs uppercase tracking-widest transition-all shrink-0 shadow-none"
          >
            <Plus size={14} strokeWidth={2.5} />
            Enroll Course
          </button>
        </div>
      </div>

      <div className="bg-[var(--theme-sidebarBg)] rounded-[8px] border border-[var(--theme-border)] shadow-none overflow-hidden transition-all duration-500">
        <div className="px-8 py-4 border-b border-[var(--theme-border)] bg-[var(--theme-hover)]/10">
          <h3 className="font-black text-xs uppercase tracking-widest text-[var(--theme-text)]/70">Assignments Tracking</h3>
        </div>

        <div className="overflow-x-auto">
          {filteredAssignments.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--theme-hover)]/30 text-[var(--theme-text)]/40 text-[11px] font-black uppercase tracking-widest border-b border-[var(--theme-border)]">
                  <th className="py-5 px-6">Subject</th>
                  <th className="py-5 px-6">Assignment Task</th>
                  <th className="py-5 px-6 text-center">Due Date</th>
                  <th className="py-5 px-6 text-center">Status</th>
                  <th className="py-5 px-6 text-center">Grade</th>
                  <th className="py-5 px-6 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--theme-border)]">
                {filteredAssignments.map((task, idx) => (
                  <tr key={idx} className="group hover:bg-[var(--theme-hover)]/20 transition-colors hover:no-underline">
                    <td className="py-6 px-6 font-normal text-sm group-hover:no-underline">
                      <span className="px-2 py-0.5 bg-[var(--theme-hover)] text-[var(--theme-text)]/70 text-[10px] font-black rounded-[8px] font-mono mr-2">{task.code}</span>
                      {task.subject}
                    </td>
                    <td className="py-6 px-6 font-normal text-sm text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] transition-colors group-hover:no-underline">{task.title}</td>
                    <td className="py-6 px-6 font-normal text-sm text-[var(--theme-text)]/70 text-center group-hover:no-underline">{task.due}</td>
                    <td className="py-6 px-6 font-normal text-sm text-center group-hover:no-underline">
                      <span className={`px-3 py-1 rounded-[8px] text-[10px] font-black tracking-wider uppercase ${
                        task.status === 'Pending' 
                          ? 'bg-yellow-500/10 text-yellow-500' 
                          : task.status === 'Submitted' 
                            ? 'bg-blue-500/10 text-blue-500' 
                            : 'bg-green-500/10 text-green-500'
                      }`}>
                        {task.status}
                      </span>
                    </td>
                    <td className="py-6 px-6 font-normal text-sm text-[var(--theme-text)]/70 text-center group-hover:no-underline font-mono">{task.grade}</td>
                    <td className="py-6 px-6 group-hover:no-underline">
                      <div className="flex justify-center">
                        {task.status === 'Pending' ? (
                          <button 
                            onClick={() => navigate(`/student/assignments/view/${task.id}`)}
                            className="px-4 py-2 bg-[var(--theme-primary)] text-white hover:opacity-90 rounded-[8px] font-black text-[10px] uppercase tracking-widest transition-all active:scale-95 flex items-center gap-1.5 shadow-none"
                            title="Submit Assignment"
                          >
                            <Upload size={12} />
                            Submit
                          </button>
                        ) : (
                          <button 
                            onClick={() => navigate(`/student/assignments/view/${task.id}`)}
                            className="text-[var(--theme-text)]/60 hover:text-[var(--theme-primary)] text-xs font-bold flex items-center gap-1.5 transition-colors bg-[var(--theme-hover)]/50 hover:bg-[var(--theme-primary)]/10 px-3 py-1.5 rounded-[8px]"
                          >
                            <CheckCircle size={14} className={task.status === 'Graded' ? "text-green-500" : "text-blue-500"} />
                            View
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="py-12 text-center text-[var(--theme-text)]/40 font-bold">
              No enrolled courses or active assignments found. Click "Enroll Course" to add classes!
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default StudentAssignments;
