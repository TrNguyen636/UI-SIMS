import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  School, 
  Users, 
  ArrowLeft,
  Search,
  Plus,
  Trash2,
  AlertCircle,
  X,
  BookOpen,
  GraduationCap,
  Sparkles
} from 'lucide-react';
import { useNavigate, useParams, Link } from 'react-router-dom';

const ViewClass = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  // Tab State: 'students' or 'subjects'
  const [activeTab, setActiveTab] = useState('students');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock class profile
  const [classInfo, setClassInfo] = useState({
    id: id || 'CLA001',
    name: id === 'CLA002' ? 'BA02 - Marketing Principles' : 
          id === 'CLA003' ? 'GD01 - Graphic Design Basic' : 
          id === 'CLA004' ? 'IT02 - Software Engineering' : 
          id === 'SE1501' ? 'SE1501' :
          'IT01 - Computer Science',
    department: id === 'CLA002' ? 'Business' : 
                id === 'CLA003' ? 'Design' : 
                'IT',
    advisor: id === 'CLA002' ? 'Ms. Sarah Miller' : 
             id === 'CLA003' ? 'Mr. Alex Cator' : 
             'Dr. Johnathan'
  });

  // Mock enrolled students in this class
  const [students, setStudents] = useState([
    { id: '001', name: 'David Vu', gender: 'Male', dob: '12/05/2004', email: 'davidvu@gmail.com', imagePath: 'C:/Users/picture/david.png' },
    { id: '002', name: 'Dan Xuan', gender: 'Female', dob: '24/11/2004', email: 'danxuan@gmail.com', imagePath: 'C:/Users/picture/xuan.png' },
  ]);

  // Mock enrolled subjects in this class
  const [subjects, setSubjects] = useState([
    { code: 'CSD201', name: 'Data Structures & Algo', lecturer: 'Dr. Nguyen A', credits: 3 },
    { code: 'DBW301', name: 'Introduction to Databases', lecturer: 'Ms. Sarah Miller', credits: 3 },
    { code: 'WDP401', name: 'Web Application Development', lecturer: 'Mr. Alex Cator', credits: 4 },
  ]);

  // Available students to enroll
  const allAvailableStudents = [
    { id: '003', name: 'Hoang Nam', gender: 'Male', dob: '05/01/2005', email: 'hoangnam@gmail.com', imagePath: 'C:/Users/picture/nam.png' },
    { id: '004', name: 'Minh Chau', gender: 'Female', dob: '15/03/2004', email: 'minhchau@gmail.com', imagePath: 'C:/Users/picture/chau.png' },
    { id: '005', name: 'Anh Tuan', gender: 'Male', dob: '19/08/2004', email: 'anhtuan@gmail.com', imagePath: 'C:/Users/picture/tuan.png' },
  ];

  // Available subjects to add
  const allAvailableSubjects = [
    { code: 'OSG202', name: 'Operating Systems Principles', lecturer: 'Dr. Johnathan', credits: 3 },
    { code: 'MAD101', name: 'Discrete Mathematics', lecturer: 'Dr. Evelyn Martinez', credits: 3 },
  ];

  // Modals and Action Confirmations State
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const [showAddSubjectModal, setShowAddSubjectModal] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [selectedSubjectCode, setSelectedSubjectCode] = useState('');
  
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState(null);

  const [showSubjectDeleteConfirm, setShowSubjectDeleteConfirm] = useState(false);
  const [subjectToDelete, setSubjectToDelete] = useState(null);

  // Filters based on search query
  const filteredStudents = useMemo(() => {
    return students.filter(s => 
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      s.id.includes(searchQuery) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [students, searchQuery]);

  const filteredSubjects = useMemo(() => {
    return subjects.filter(sub =>
      sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.lecturer.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [subjects, searchQuery]);

  // Operations
  const handleAddStudent = () => {
    if (!selectedStudentId) return;
    const studentToAdd = allAvailableStudents.find(s => s.id === selectedStudentId);
    if (studentToAdd) {
      setStudents(prev => [...prev, studentToAdd]);
      setShowAddStudentModal(false);
      setSelectedStudentId('');
    }
  };

  const handleAddSubject = () => {
    if (!selectedSubjectCode) return;
    const subjectToAdd = allAvailableSubjects.find(sub => sub.code === selectedSubjectCode);
    if (subjectToAdd) {
      setSubjects(prev => [...prev, subjectToAdd]);
      setShowAddSubjectModal(false);
      setSelectedSubjectCode('');
    }
  };

  const handleDeleteStudentClick = (student) => {
    setStudentToDelete(student);
    setShowDeleteConfirm(true);
  };

  const confirmDeleteStudent = () => {
    setStudents(prev => prev.filter(s => s.id !== studentToDelete.id));
    setShowDeleteConfirm(false);
    setStudentToDelete(null);
  };

  const handleDeleteSubjectClick = (sub) => {
    setSubjectToDelete(sub);
    setShowSubjectDeleteConfirm(true);
  };

  const confirmDeleteSubject = () => {
    setSubjects(prev => prev.filter(s => s.code !== subjectToDelete.code));
    setShowSubjectDeleteConfirm(false);
    setSubjectToDelete(null);
  };

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6 text-[var(--theme-text)] pb-10"
      >
        {/* Breadcrumb Navigation */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/admin/classes')}
              className="flex items-center gap-2 px-4 py-2 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] text-[var(--theme-text)]/40 hover:text-[var(--theme-primary)] hover:bg-[var(--theme-hover)] transition-all shadow-none group"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-[10px] font-black uppercase tracking-widest">Back</span>
            </button>
            <div>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[var(--theme-text)]/40 mb-1">
                <Link to="/admin/dashboard" className="hover:text-[var(--theme-primary)] hover:no-underline transition-colors no-underline">admin site</Link>
                <span>/</span>
                <Link to="/admin/classes" className="hover:text-[var(--theme-primary)] hover:no-underline transition-colors no-underline">Class Manage</Link>
                <span>/</span>
                <span className="text-[var(--theme-primary)]">View Class</span>
              </div>
              <h2 className="text-2xl font-black tracking-tight">Class Administration Portal</h2>
            </div>
          </div>
        </div>

        {/* Khối Tổng Quan Lớp Học - Nằm Ngang */}
        <div className="relative rounded-[8px] overflow-hidden bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-primaryDark)] p-6 sm:p-8 text-white shadow-none flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-14 h-14 bg-white/10 rounded-[8px] flex items-center justify-center text-white backdrop-blur-md">
              <School size={28} />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 bg-white/20 rounded-[8px]">Class Profile</span>
                <span className="text-white/60 text-xs font-bold">Dept: {classInfo.department}</span>
              </div>
              <h3 className="text-2xl font-black mt-1">Class: {classInfo.name}  |  Total Students: {students.length} </h3>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-2 text-white/70 font-semibold text-xs bg-black/10 px-4 py-3 rounded-[8px] border border-white/5 shrink-0">
            <Sparkles size={14} className="text-yellow-300" />
            <span>Advisor Advisor: <strong className="text-white font-black">{classInfo.advisor}</strong></span>
          </div>
        </div>

        {/* Tab & Action Controls Row */}
        <div className="bg-[var(--theme-sidebarBg)] rounded-[8px] border border-[var(--theme-border)] shadow-none overflow-hidden flex flex-col">
          
          <div className="px-6 py-5 border-b border-[var(--theme-border)] flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[var(--theme-hover)]/10">
            {/* Horizontal Tabs */}
            <div className="flex items-center gap-2 bg-[var(--theme-hover)]/25 p-1 rounded-[8px] w-fit">
              <button 
                onClick={() => { setActiveTab('students'); setSearchQuery(''); }}
                className={`px-5 py-2.5 rounded-[8px] text-xs font-black uppercase tracking-wider transition-all ${
                  activeTab === 'students' 
                    ? 'bg-[var(--theme-sidebarBg)] text-[var(--theme-primary)] shadow-none' 
                    : 'text-[var(--theme-text)]/40 hover:text-[var(--theme-text)]'
                }`}
              >
                Student List ({students.length})
              </button>
              <button 
                onClick={() => { setActiveTab('subjects'); setSearchQuery(''); }}
                className={`px-5 py-2.5 rounded-[8px] text-xs font-black uppercase tracking-wider transition-all ${
                  activeTab === 'subjects' 
                    ? 'bg-[var(--theme-sidebarBg)] text-[var(--theme-primary)] shadow-none' 
                    : 'text-[var(--theme-text)]/40 hover:text-[var(--theme-text)]'
                }`}
              >
                Subject List ({subjects.length})
              </button>
            </div>

            {/* Dynamic Search & Add button */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/30" size={16} />
                <input 
                  type="text" 
                  placeholder={activeTab === 'students' ? "Search students..." : "Search subjects..."} 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/20 font-bold text-xs transition-all"
                />
              </div>

              {activeTab === 'students' ? (
                <button 
                  onClick={() => setShowAddStudentModal(true)}
                  className="w-full sm:w-auto h-9 px-4 bg-[var(--theme-primary)] text-white rounded-[8px] flex items-center justify-center gap-2 hover:opacity-90 hover:scale-[1.02] active:scale-95 transition-all duration-300 group"
                >
                  <Plus size={16} strokeWidth={3} className="transition-transform duration-300 group-hover:rotate-90" />
                  <span className="text-xs font-black uppercase tracking-widest">Add Student</span>
                </button>
              ) : (
                <button 
                  onClick={() => setShowAddSubjectModal(true)}
                  className="w-full sm:w-auto h-9 px-4 bg-[var(--theme-primary)] text-white rounded-[8px] flex items-center justify-center gap-2 hover:opacity-90 hover:scale-[1.02] active:scale-95 transition-all duration-300 group"
                >
                  <Plus size={16} strokeWidth={3} className="transition-transform duration-300 group-hover:rotate-90" />
                  <span className="text-xs font-black uppercase tracking-widest">Add Subject</span>
                </button>
              )}
            </div>
          </div>

          {/* Render Active Tab content */}
          <div className="overflow-x-auto">
            {activeTab === 'students' ? (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-[var(--theme-text)]/30 text-[10px] font-black uppercase tracking-widest border-b border-[var(--theme-border)] bg-[var(--theme-hover)]/30">
                    <th className="py-5 px-6">ID</th>
                    <th className="py-5 px-6">Full Name</th>
                    <th className="py-5 px-6">Gender</th>
                    <th className="py-5 px-6">DOB</th>
                    <th className="py-5 px-6">Email</th>
                    <th className="py-5 px-6 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--theme-border)]">
                  {filteredStudents.map((student, idx) => (
                    <tr key={idx} className="group hover:bg-[var(--theme-hover)]/20 transition-all duration-300 text-xs hover:no-underline">
                      <td className="py-5 px-6 font-mono text-[var(--theme-text)]/70 font-normal group-hover:no-underline">{student.id}</td>
                      <td className="py-5 px-6 font-normal group-hover:text-[var(--theme-primary)] group-hover:no-underline transition-colors">
                        <span className="text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] font-normal group-hover:no-underline">{student.name}</span>
                      </td>
                      <td className="py-5 px-6 font-normal group-hover:no-underline">
                        <span className={`px-2.5 py-0.5 rounded-[8px] text-[10px] font-black uppercase ${
                          student.gender === 'Male' ? 'bg-blue-50 text-blue-600' : 'bg-pink-50 text-pink-600'
                        }`}>{student.gender}</span>
                      </td>
                      <td className="py-5 px-6 text-[var(--theme-text)]/70 font-normal group-hover:no-underline">{student.dob}</td>
                      <td className="py-5 px-6 text-[var(--theme-text)]/70 font-normal group-hover:no-underline">{student.email}</td>
                      <td className="py-5 px-6">
                        <div className="flex justify-center">
                          <button 
                            onClick={() => handleDeleteStudentClick(student)}
                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-[8px] transition-all"
                            title="Remove Student from Class"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-[var(--theme-text)]/30 text-[10px] font-black uppercase tracking-widest border-b border-[var(--theme-border)] bg-[var(--theme-hover)]/30">
                    <th className="py-5 px-6">Code</th>
                    <th className="py-5 px-6">Subject Name</th>
                    <th className="py-5 px-6">Lecturer</th>
                    <th className="py-5 px-6">Credits</th>
                    <th className="py-5 px-6 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--theme-border)]">
                  {filteredSubjects.map((sub, idx) => (
                    <tr key={idx} className="group hover:bg-[var(--theme-hover)]/20 transition-all duration-300 text-xs hover:no-underline">
                      <td className="py-5 px-6 font-mono text-[var(--theme-text)]/70 font-normal group-hover:no-underline">{sub.code}</td>
                      <td className="py-5 px-6 font-normal group-hover:text-[var(--theme-primary)] group-hover:no-underline transition-colors">
                        <span className="text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] font-normal group-hover:no-underline">{sub.name}</span>
                      </td>
                      <td className="py-5 px-6 text-[var(--theme-text)]/70 font-normal group-hover:no-underline">{sub.lecturer}</td>
                      <td className="py-5 px-6 font-normal group-hover:no-underline">
                        <span className="px-2 py-0.5 bg-[var(--theme-hover)] font-black text-[10px] rounded-[8px] text-[var(--theme-text)]">{sub.credits} Credits</span>
                      </td>
                      <td className="py-5 px-6">
                        <div className="flex justify-center items-center gap-2">
                          <button 
                            onClick={() => handleDeleteSubjectClick(sub)}
                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-[8px] transition-all"
                            title="Remove Subject from Class"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {/* Empty States */}
            {activeTab === 'students' && filteredStudents.length === 0 && (
              <div className="py-20 flex flex-col items-center justify-center text-[var(--theme-text)]/30">
                <GraduationCap size={48} strokeWidth={1} className="mb-4 opacity-20" />
                <p className="font-black text-lg uppercase tracking-widest">No Students Found</p>
              </div>
            )}

            {activeTab === 'subjects' && filteredSubjects.length === 0 && (
              <div className="py-20 flex flex-col items-center justify-center text-[var(--theme-text)]/30">
                <BookOpen size={48} strokeWidth={1} className="mb-4 opacity-20" />
                <p className="font-black text-lg uppercase tracking-widest">No Subjects Linked</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Add Student to Class Modal */}
      <AnimatePresence>
        {showAddStudentModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddStudentModal(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            />
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-[var(--theme-sidebarBg)] w-full max-w-md rounded-[8px] shadow-none relative z-10 overflow-hidden border border-[var(--theme-border)] flex flex-col duration-200"
            >
              <div className="flex justify-between items-center px-6 py-4 border-b border-[var(--theme-border)]">
                <h3 className="text-xs font-black text-[var(--theme-primary)] uppercase tracking-widest">Add Student to Class</h3>
                <button 
                  onClick={() => setShowAddStudentModal(false)}
                  className="p-1 hover:bg-[var(--theme-hover)] rounded-[8px] transition-colors text-[var(--theme-text)]/40"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase ml-1 text-[var(--theme-text)]/50 tracking-widest">Select Enrolling Student</label>
                  <select 
                    value={selectedStudentId}
                    onChange={(e) => setSelectedStudentId(e.target.value)}
                    className="w-full px-4 py-3 bg-[var(--theme-hover)]/30 border border-[var(--theme-border)] rounded-[8px] outline-none font-bold text-sm appearance-none text-[var(--theme-text)]"
                  >
                    <option value="">Choose a student...</option>
                    {allAvailableStudents
                      .filter(as => !students.some(s => s.id === as.id))
                      .map(student => (
                        <option key={student.id} value={student.id}>
                          {student.id} - {student.name} ({student.gender})
                        </option>
                      ))
                    }
                  </select>
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    onClick={() => setShowAddStudentModal(false)}
                    className="flex-1 py-3 bg-[var(--theme-hover)] text-[var(--theme-text)]/70 rounded-[8px] font-black text-[10px] uppercase tracking-widest hover:bg-[var(--theme-border)] transition-all border border-[var(--theme-border)]"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleAddStudent}
                    disabled={!selectedStudentId}
                    className="flex-1 py-3 bg-[var(--theme-primary)] disabled:opacity-40 text-white rounded-[8px] font-black text-[10px] uppercase tracking-widest hover:opacity-90 transition-all"
                  >
                    Add to Class
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Subject to Class Modal */}
      <AnimatePresence>
        {showAddSubjectModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddSubjectModal(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            />
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-[var(--theme-sidebarBg)] w-full max-w-md rounded-[8px] shadow-none relative z-10 overflow-hidden border border-[var(--theme-border)] flex flex-col duration-200"
            >
              <div className="flex justify-between items-center px-6 py-4 border-b border-[var(--theme-border)]">
                <h3 className="text-xs font-black text-[var(--theme-primary)] uppercase tracking-widest">Link Subject to Class</h3>
                <button 
                  onClick={() => setShowAddSubjectModal(false)}
                  className="p-1 hover:bg-[var(--theme-hover)] rounded-[8px] transition-colors text-[var(--theme-text)]/40"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase ml-1 text-[var(--theme-text)]/50 tracking-widest">Select Academic Subject</label>
                  <select 
                    value={selectedSubjectCode}
                    onChange={(e) => setSelectedSubjectCode(e.target.value)}
                    className="w-full px-4 py-3 bg-[var(--theme-hover)]/30 border border-[var(--theme-border)] rounded-[8px] outline-none font-bold text-sm appearance-none text-[var(--theme-text)]"
                  >
                    <option value="">Choose a subject...</option>
                    {allAvailableSubjects
                      .filter(as => !subjects.some(s => s.code === as.code))
                      .map(sub => (
                        <option key={sub.code} value={sub.code}>
                          {sub.code} - {sub.name} ({sub.credits} Credits)
                        </option>
                      ))
                    }
                  </select>
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    onClick={() => setShowAddSubjectModal(false)}
                    className="flex-1 py-3 bg-[var(--theme-hover)] text-[var(--theme-text)]/70 rounded-[8px] font-black text-[10px] uppercase tracking-widest hover:bg-[var(--theme-border)] transition-all border border-[var(--theme-border)]"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleAddSubject}
                    disabled={!selectedSubjectCode}
                    className="flex-1 py-3 bg-[var(--theme-primary)] disabled:opacity-40 text-white rounded-[8px] font-black text-[10px] uppercase tracking-widest hover:opacity-90 transition-all"
                  >
                    Link Subject
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Student Deletion Confirmation Popup */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <div className="fixed inset-0 z-[100] flex justify-center items-start p-4 pt-20">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDeleteConfirm(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            />
            
            <motion.div 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="bg-[var(--theme-sidebarBg)] w-full max-w-[340px] rounded-[8px] shadow-none relative z-10 overflow-hidden border border-[var(--theme-border)] flex flex-col h-fit"
            >
              <div className="flex items-start gap-3.5 p-4">
                <div className="w-10 h-10 bg-red-50 text-red-500 rounded-[8px] flex items-center justify-center shrink-0">
                  <Trash2 size={20} />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-[14px] font-black uppercase tracking-tight text-red-500 leading-tight mt-0.5">Remove Student</h3>
                  <p className="text-[var(--theme-text)]/60 text-[11px] font-medium mt-1 leading-normal">
                    Are you sure you want to remove <span className="text-[var(--theme-text)] font-black">"{studentToDelete?.name}"</span> from this class?
                  </p>
                </div>
              </div>
              
              <div className="bg-[var(--theme-hover)]/10 px-4 py-3 flex justify-end items-center gap-6 border-t border-[var(--theme-border)] shrink-0">
                <button 
                  onClick={() => setShowDeleteConfirm(false)}
                  className="text-[var(--theme-text)]/60 hover:text-[var(--theme-text)] font-black text-[10px] uppercase tracking-widest transition-all"
                >
                  CANCEL
                </button>
                <button 
                  onClick={confirmDeleteStudent}
                  className="px-4 py-2 bg-red-500 text-white rounded-[8px] font-black text-[10px] uppercase tracking-widest hover:bg-red-600 transition-all active:scale-95"
                >
                  CONFIRM REMOVE
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Subject Deletion Confirmation Popup */}
      <AnimatePresence>
        {showSubjectDeleteConfirm && (
          <div className="fixed inset-0 z-[100] flex justify-center items-start p-4 pt-20">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSubjectDeleteConfirm(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            />
            
            <motion.div 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="bg-[var(--theme-sidebarBg)] w-full max-w-[340px] rounded-[8px] shadow-none relative z-10 overflow-hidden border border-[var(--theme-border)] flex flex-col h-fit"
            >
              <div className="flex items-start gap-3.5 p-4">
                <div className="w-10 h-10 bg-red-50 text-red-500 rounded-[8px] flex items-center justify-center shrink-0">
                  <Trash2 size={20} />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-[14px] font-black uppercase tracking-tight text-red-500 leading-tight mt-0.5">Remove Subject Link</h3>
                  <p className="text-[var(--theme-text)]/60 text-[11px] font-medium mt-1 leading-normal">
                    Are you sure you want to unlink subject <span className="text-[var(--theme-text)] font-black">"{subjectToDelete?.name}"</span> from this class?
                  </p>
                </div>
              </div>
              
              <div className="bg-[var(--theme-hover)]/10 px-4 py-3 flex justify-end items-center gap-6 border-t border-[var(--theme-border)] shrink-0">
                <button 
                  onClick={() => setShowSubjectDeleteConfirm(false)}
                  className="text-[var(--theme-text)]/60 hover:text-[var(--theme-text)] font-black text-[10px] uppercase tracking-widest transition-all"
                >
                  CANCEL
                </button>
                <button 
                  onClick={confirmDeleteSubject}
                  className="px-4 py-2 bg-red-500 text-white rounded-[8px] font-black text-[10px] uppercase tracking-widest hover:bg-red-600 transition-all active:scale-95"
                >
                  CONFIRM UNLINK
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ViewClass;
