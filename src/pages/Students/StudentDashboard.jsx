import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  School, 
  Building2, 
  BookOpen, 
  Calendar, 
  Clock, 
  LogOut, 
  Award, 
  UserCheck,
  BookMarked
} from 'lucide-react';

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const { currentTheme } = useTheme();
  const navigate = useNavigate();

  // Full mock details for student profile, keeping in sync with Student List, Class List, and Department List
  const studentProfile = {
    id: 'STD001',
    name: user?.name || 'David Vu',
    gender: 'Male',
    dob: '12/05/2004',
    email: user?.email || 'davidvu@gmail.com',
    imagePath: 'C:/Users/picture/david.png',
    gpa: '3.85',
    rank: 'Top 3',
    attendance: '98.2%',
    completedCredits: '45',
    totalCredits: '120',
    department: {
      id: 'DEP01',
      name: 'Information Technology',
      office: 'Block A, Room 402',
      dean: 'Dr. Evelyn Martinez'
    },
    currentClass: {
      id: 'CLA001',
      name: 'IT01 - Computer Science',
      advisor: 'Dr. Johnathan',
      room: 'Lab Room 302',
      schedule: 'Mon, Wed, Fri (08:00 - 10:00)'
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Mock Active Subjects
  const activeSubjects = [
    { code: 'IT101', name: 'Software Engineering', teacher: 'Dr. Johnathan', progress: 85, grade: 'A' },
    { code: 'IT102', name: 'Database Management Systems', teacher: 'Ms. Sarah Miller', progress: 70, grade: 'A-' },
    { code: 'IT103', name: 'Web Application Development', teacher: 'Mr. Alex Cator', progress: 95, grade: 'A+' },
    { code: 'MATH201', name: 'Probability and Statistics', teacher: 'Dr. Evelyn Martinez', progress: 60, grade: 'B+' },
  ];

  // Mock Timetable
  const weeklyTimetable = [
    { day: 'Monday', subject: 'Software Engineering', time: '08:00 - 10:00', room: 'Lab Room 302' },
    { day: 'Wednesday', subject: 'Database Systems', time: '10:15 - 12:15', room: 'Lab Room 305' },
    { day: 'Wednesday', subject: 'Web App Development', time: '13:30 - 15:30', room: 'Lab Room 302' },
    { day: 'Friday', subject: 'Probability & Stats', time: '08:00 - 10:00', room: 'Lecture Hall 101' },
    { day: 'Friday', subject: 'Software Engineering', time: '13:30 - 15:30', room: 'Lab Room 302' },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto w-full">
        
        {/* Welcome Hero Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-[8px] overflow-hidden bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-primaryDark)] p-6 sm:p-8 text-white shadow-none"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/3 w-48 h-48 bg-black/5 rounded-full blur-xl pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl">
            <span className="px-3 py-1 bg-white/20 text-white rounded-[8px] text-[10px] font-black uppercase tracking-wider">
              {studentProfile.currentClass.name}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black mt-4 leading-tight">
              Welcome back, {studentProfile.name}! ✨
            </h2>
            <p className="text-white/80 text-sm font-normal mt-2 leading-relaxed">
              Keep up the excellent work! You are currently ranked in the <span className="text-white font-black underline underline-offset-4">{studentProfile.rank}</span> in your class with a GPA of <span className="text-white font-black">{studentProfile.gpa}</span>.
            </p>
          </div>
        </motion.div>

        {/* Overview Stats Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Current GPA', value: studentProfile.gpa, desc: 'Excellent Standing', icon: Award, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
            { label: 'Attendance Rate', value: studentProfile.attendance, desc: 'On Track', icon: UserCheck, color: 'text-green-500', bg: 'bg-green-500/10' },
            { label: 'Active Subjects', value: activeSubjects.length, desc: 'Current Semester', icon: BookOpen, color: 'text-[var(--theme-primary)]', bg: 'bg-[var(--theme-primary)]/10' },
            { label: 'Completed Credits', value: `${studentProfile.completedCredits}/${studentProfile.totalCredits}`, desc: 'Credits progress', icon: BookMarked, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="bg-[var(--theme-sidebarBg)] p-5 rounded-[8px] border border-[var(--theme-border)] shadow-none flex items-center justify-between group transition-all duration-300"
            >
              <div className="space-y-2">
                <p className="text-[var(--theme-text)]/40 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
                <h3 className="text-2xl font-black text-[var(--theme-text)] leading-none">{stat.value}</h3>
                <p className="text-[10px] text-[var(--theme-text)]/55 font-normal">{stat.desc}</p>
              </div>
              <div className={`w-12 h-12 rounded-[8px] flex items-center justify-center ${stat.bg} ${stat.color} shadow-none transition-transform duration-300 group-hover:scale-110`}>
                <stat.icon size={22} strokeWidth={2.5} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dashboard Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Side: Student Profile & Department Info */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Student Profile Info Card */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[var(--theme-sidebarBg)] p-6 rounded-[8px] border border-[var(--theme-border)] shadow-none space-y-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-tr from-[var(--theme-primary)] to-[var(--theme-primaryDark)] rounded-[8px] p-[2px] shadow-none">
                  <div className="w-full h-full bg-[var(--theme-sidebarBg)] rounded-[8px] flex items-center justify-center text-[var(--theme-primary)] font-black text-xl overflow-hidden">
                    {studentProfile.name[0]}
                  </div>
                </div>
                <div>
                  <h3 className="font-black text-base text-[var(--theme-text)]">{studentProfile.name}</h3>
                  <p className="text-xs text-[var(--theme-text)]/40 font-normal">{studentProfile.id}</p>
                </div>
              </div>

              <div className="border-t border-[var(--theme-border)] pt-4 space-y-4">
                <div className="flex items-center justify-between text-xs font-normal">
                  <span className="text-[var(--theme-text)]/40 uppercase tracking-widest text-[10px] font-black">Gender</span>
                  <span className="text-[var(--theme-text)]">{studentProfile.gender}</span>
                </div>
                <div className="flex items-center justify-between text-xs font-normal">
                  <span className="text-[var(--theme-text)]/40 uppercase tracking-widest text-[10px] font-black">Date of Birth</span>
                  <span className="text-[var(--theme-text)]">{studentProfile.dob}</span>
                </div>
                <div className="flex items-center justify-between text-xs font-normal">
                  <span className="text-[var(--theme-text)]/40 uppercase tracking-widest text-[10px] font-black">Email Address</span>
                  <span className="text-[var(--theme-text)]">{studentProfile.email}</span>
                </div>
                <div className="flex items-center justify-between text-xs font-normal">
                  <span className="text-[var(--theme-text)]/40 uppercase tracking-widest text-[10px] font-black">Avatar Path</span>
                  <span className="text-[var(--theme-text)] text-[10px] break-all max-w-[150px] text-right font-mono">{studentProfile.imagePath}</span>
                </div>
              </div>
            </motion.div>

            {/* Department Card */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[var(--theme-sidebarBg)] p-6 rounded-[8px] border border-[var(--theme-border)] shadow-none space-y-4 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full -mr-12 -mt-12" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[8px] bg-blue-500/10 text-blue-500 flex items-center justify-center">
                  <Building2 size={20} />
                </div>
                <div>
                  <h4 className="font-black text-sm text-[var(--theme-text)]">Department info</h4>
                  <p className="text-[9px] text-[var(--theme-text)]/40 font-black uppercase tracking-widest">Office of Faculty</p>
                </div>
              </div>
              
              <div className="space-y-3 pt-2 text-xs font-normal">
                <div className="space-y-1">
                  <span className="text-[var(--theme-text)]/40 uppercase tracking-widest text-[9px] font-black">Department Name</span>
                  <p className="text-[var(--theme-text)] font-black text-sm">{studentProfile.department.name}</p>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[var(--theme-text)]/40 uppercase tracking-widest text-[9px] font-black">Head Dean</span>
                  <span className="text-[var(--theme-text)]">{studentProfile.department.dean}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[var(--theme-text)]/40 uppercase tracking-widest text-[9px] font-black">Office</span>
                  <span className="text-[var(--theme-text)]">{studentProfile.department.office}</span>
                </div>
              </div>
            </motion.div>

            {/* Class & Advisor Info Card */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[var(--theme-sidebarBg)] p-6 rounded-[8px] border border-[var(--theme-border)] shadow-none space-y-4 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/5 rounded-full -mr-12 -mt-12" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[8px] bg-green-500/10 text-green-500 flex items-center justify-center">
                  <School size={20} />
                </div>
                <div>
                  <h4 className="font-black text-sm text-[var(--theme-text)]">Class Details</h4>
                  <p className="text-[9px] text-[var(--theme-text)]/40 font-black uppercase tracking-widest">Enrollment Unit</p>
                </div>
              </div>
              
              <div className="space-y-3 pt-2 text-xs font-normal">
                <div className="space-y-1">
                  <span className="text-[var(--theme-text)]/40 uppercase tracking-widest text-[9px] font-black">Advisor Teacher</span>
                  <p className="text-[var(--theme-text)] font-black text-sm">{studentProfile.currentClass.advisor}</p>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[var(--theme-text)]/40 uppercase tracking-widest text-[9px] font-black">Class ID</span>
                  <span className="text-[var(--theme-text)] font-mono">{studentProfile.currentClass.id}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[var(--theme-text)]/40 uppercase tracking-widest text-[9px] font-black">Default Room</span>
                  <span className="text-[var(--theme-text)]">{studentProfile.currentClass.room}</span>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Right Side: Active Course Progress & Weekly Schedule */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Active Subjects Progress Card */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[var(--theme-sidebarBg)] p-6 sm:p-8 rounded-[8px] border border-[var(--theme-border)] shadow-none space-y-6"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-black text-lg text-[var(--theme-text)]">Active Subjects Progress</h3>
                  <p className="text-xs text-[var(--theme-text)]/40 font-normal">Performance tracking for current term</p>
                </div>
                <span className="px-3 py-1 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] text-[10px] font-black uppercase tracking-widest rounded-[8px]">
                  Semester 1
                </span>
              </div>

              <div className="space-y-5">
                {activeSubjects.map((sub, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between text-xs sm:text-sm font-normal">
                      <div className="space-x-2">
                        <span className="px-2 py-0.5 bg-[var(--theme-hover)] text-[var(--theme-text)]/70 text-[10px] font-black rounded-[8px] font-mono">{sub.code}</span>
                        <span className="text-[var(--theme-text)]">{sub.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[var(--theme-text)]/40 text-xs">Grade: <span className="text-[var(--theme-primary)] font-black">{sub.grade}</span></span>
                        <span className="text-[var(--theme-text)] font-black">{sub.progress}%</span>
                      </div>
                    </div>
                    
                    <div className="h-2 w-full bg-[var(--theme-hover)]/30 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${sub.progress}%` }}
                        transition={{ duration: 1, delay: idx * 0.1 }}
                        className="h-full bg-[var(--theme-primary)] rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Weekly Timetable Calendar Card */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[var(--theme-sidebarBg)] p-6 sm:p-8 rounded-[8px] border border-[var(--theme-border)] shadow-none space-y-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-black text-lg text-[var(--theme-text)]">Weekly Class Schedule</h3>
                  <p className="text-xs text-[var(--theme-text)]/40 font-normal">Your weekly lectures and rooms timetable</p>
                </div>
                <div className="w-9 h-9 rounded-[8px] bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] flex items-center justify-center shadow-none border border-[var(--theme-border)]">
                  <Calendar size={18} />
                </div>
              </div>

              <div className="divide-y divide-[var(--theme-border)]">
                {weeklyTimetable.map((slot, idx) => (
                  <div key={idx} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm font-normal">
                    <div className="flex items-center gap-3">
                      <div className="px-3 py-1.5 bg-[var(--theme-hover)] text-[var(--theme-text)]/80 text-[10px] font-black uppercase tracking-wider rounded-[8px] w-24 text-center shrink-0">
                        {slot.day}
                      </div>
                      <div>
                        <p className="text-[var(--theme-text)] font-black">{slot.subject}</p>
                        <p className="text-[var(--theme-text)]/40 text-[10px] font-normal mt-0.5">{slot.room}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-[var(--theme-primary)] text-xs font-black sm:text-right shrink-0">
                      <Clock size={14} className="opacity-70" />
                      {slot.time}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

        </div>

    </div>
  );
};

export default StudentDashboard;