import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Trash2,
  X,
  Search,
  BookOpen,
  AlertCircle,
  Edit
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const SubjectList = () => {
  const navigate = useNavigate();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data
  const [subjects, setSubjects] = useState([
    { id: 'SUB001', name: 'Data Structures and Algorithms', credits: 4, department: 'IT' },
    { id: 'SUB002', name: 'Database Management Systems', credits: 3, department: 'IT' },
    { id: 'SUB003', name: 'Artificial Intelligence', credits: 3, department: 'IT' },
    { id: 'SUB004', name: 'Macroeconomics', credits: 3, department: 'Business' },
  ]);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    credits: '',
    department: 'department'
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Subject name is required';
    if (!formData.credits) newErrors.credits = 'Credits is required';
    if (formData.department === 'department') newErrors.department = 'Please select a department';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddClick = () => {
    setFormData({ name: '', credits: '', department: 'department' });
    setErrors({});
    setShowAddModal(true);
  };

  const handleSaveAdd = () => {
    if (validateForm()) {
      const newSub = {
        id: `SUB00${subjects.length + 1}`,
        ...formData
      };
      setSubjects(prev => [...prev, newSub]);
      setShowAddModal(false);
    }
  };

  const handleEditClick = (subject) => {
    setSelectedSubject(subject);
    setFormData({
      name: subject.name,
      credits: subject.credits,
      department: subject.department
    });
    setErrors({});
    setShowEditModal(true);
  };

  const handleSaveEdit = () => {
    if (validateForm()) {
      setSubjects(prev => prev.map(sub => 
        sub.id === selectedSubject.id ? { ...sub, ...formData } : sub
      ));
      setShowEditModal(false);
      setSelectedSubject(null);
    }
  };

  const handleDeleteClick = (subject) => {
    setSelectedSubject(subject);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    setSubjects(subjects.filter(s => s.id !== selectedSubject.id));
    setShowDeleteConfirm(false);
    setSelectedSubject(null);
  };

  const filteredSubjects = useMemo(() => {
    return subjects.filter(s => 
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      s.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [subjects, searchQuery]);

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6 text-[var(--theme-text)]"
      >
        {/* Breadcrumb & Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-2">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[var(--theme-text)]/40 mb-2">
              <Link to="/admin/dashboard" className="hover:text-[var(--theme-primary)] hover:no-underline transition-colors no-underline">admin site</Link>
              <span>/</span>
              <span className="text-[var(--theme-primary)]">Subject Manage</span>
            </div>
            <h2 className="text-3xl font-black tracking-tight">Subject List</h2>
            <p className="text-sm text-[var(--theme-text)]/50 font-bold">Monitor and manage all academic subjects.</p>
          </div>
          
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/30" size={18} />
            <input 
              type="text" 
              placeholder="Search subjects..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/20 font-bold text-sm transition-all"
            />
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-[var(--theme-sidebarBg)] rounded-[8px] border border-[var(--theme-border)] shadow-none overflow-hidden transition-all duration-500">
          <div className="px-8 py-4 border-b border-[var(--theme-border)] flex justify-between items-center bg-[var(--theme-hover)]/10">
            <h3 className="font-black text-xs uppercase tracking-widest text-[var(--theme-text)]/70">Subject List</h3>
            <button 
              onClick={handleAddClick}
              className="h-9 px-6 bg-[var(--theme-primary)] text-white rounded-[8px] flex items-center gap-2 shadow-none hover:opacity-95 hover:scale-[1.02] active:scale-95 transition-all duration-300 group"
            >
              <Plus size={16} strokeWidth={3} className="transition-transform duration-300 group-hover:rotate-90" />
              <span className="text-sm font-bold">Add subject</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--theme-hover)]/30 text-[var(--theme-text)]/40 text-[11px] font-black uppercase tracking-widest border-b border-[var(--theme-border)]">
                  <th className="py-6 px-8">ID</th>
                  <th className="py-6 px-8">Subject Name</th>
                  <th className="py-6 px-8 text-center">Credits</th>
                  <th className="py-6 px-8">Department</th>
                  <th className="py-6 px-8 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--theme-border)]">
                {filteredSubjects.map((subject, idx) => (
                  <tr key={idx} className="group hover:bg-[var(--theme-hover)]/20 transition-all duration-300 hover:no-underline">
                    <td className="py-6 px-8 font-normal text-sm group-hover:no-underline">{subject.id}</td>
                    <td className="py-6 px-8 font-normal text-sm text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] transition-colors group-hover:no-underline">{subject.name}</td>
                    <td className="py-6 px-8 font-normal text-sm text-[var(--theme-text)]/70 text-center group-hover:no-underline">{subject.credits}</td>
                    <td className="py-6 px-8 font-normal text-sm text-[var(--theme-text)]/70 group-hover:no-underline">
                      <span className="px-3 py-1 rounded-[8px] text-xs font-black tracking-wider bg-[var(--theme-hover)] text-[var(--theme-text)]">
                        {subject.department}
                      </span>
                    </td>
                    <td className="py-6 px-8 group-hover:no-underline">
                      <div className="flex justify-center items-center gap-2">
                        <button 
                          onClick={() => handleEditClick(subject)}
                          className="p-2.5 text-[var(--theme-text)]/30 hover:text-[var(--theme-primary)] hover:bg-[var(--theme-primary)]/10 rounded-[8px] transition-all"
                          title="Edit Subject"
                        >
                          <Edit size={18} />
                        </button>
                        <button 
                          onClick={() => handleDeleteClick(subject)}
                          className="p-2.5 text-[var(--theme-text)]/30 hover:text-red-500 hover:bg-red-500/10 rounded-[8px] transition-all"
                          title="Delete Subject"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredSubjects.length === 0 && (
              <div className="py-20 flex flex-col items-center justify-center text-[var(--theme-text)]/30">
                <BookOpen size={48} strokeWidth={1} className="mb-4 opacity-20" />
                <p className="font-black text-lg uppercase tracking-widest">No Subjects Found</p>
              </div>
            )}
          </div>
        </div>

        {/* Add/Edit Modal */}
        <AnimatePresence>
          {(showAddModal || showEditModal) && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => { setShowAddModal(false); setShowEditModal(false); }}
                className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
              />
              
              <motion.div 
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="bg-[var(--theme-sidebarBg)] w-full max-w-lg rounded-[8px] shadow-none relative z-10 overflow-hidden border border-[var(--theme-border)] flex flex-col"
              >
                <div className="flex justify-between items-center px-8 py-6 border-b border-[var(--theme-border)]">
                  <h3 className="text-lg font-black text-[var(--theme-primary)] uppercase tracking-widest">
                    {showEditModal ? 'Edit Subject' : 'Add New Subject'}
                  </h3>
                  <button 
                    onClick={() => { setShowAddModal(false); setShowEditModal(false); }}
                    className="p-2 hover:bg-[var(--theme-hover)] rounded-[8px] transition-colors text-[var(--theme-text)]/40"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="p-8 space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase ml-1 text-[var(--theme-text)]/50 tracking-widest">Subject Name</label>
                    <div className="relative">
                      <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/20" size={18} />
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`w-full pl-12 pr-4 py-4 bg-[var(--theme-hover)]/30 border ${errors.name ? 'border-red-400' : 'border-[var(--theme-border)]'} rounded-[8px] outline-none focus:ring-4 focus:ring-[var(--theme-primary)]/10 transition-all font-bold text-sm text-[var(--theme-text)]`} 
                        placeholder="e.g. Database Management" 
                      />
                    </div>
                    {errors.name && <p className="text-[10px] text-red-500 font-bold ml-1 flex items-center gap-1"><AlertCircle size={10} />{errors.name}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase ml-1 text-[var(--theme-text)]/50 tracking-widest">Credits</label>
                    <div className="relative">
                      <input 
                        type="number" 
                        name="credits"
                        min="1"
                        max="10"
                        value={formData.credits}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-4 bg-[var(--theme-hover)]/30 border ${errors.credits ? 'border-red-400' : 'border-[var(--theme-border)]'} rounded-[8px] outline-none focus:ring-4 focus:ring-[var(--theme-primary)]/10 transition-all font-bold text-sm text-[var(--theme-text)]`} 
                        placeholder="Enter credits (e.g. 3)" 
                      />
                    </div>
                    {errors.credits && <p className="text-[10px] text-red-500 font-bold ml-1 flex items-center gap-1"><AlertCircle size={10} />{errors.credits}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase ml-1 text-[var(--theme-text)]/50 tracking-widest">Select Department</label>
                    <div className="relative">
                      <select 
                        name="department"
                        value={formData.department}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-4 bg-[var(--theme-hover)]/30 border ${errors.department ? 'border-red-400' : 'border-[var(--theme-border)]'} rounded-[8px] outline-none focus:ring-4 focus:ring-[var(--theme-primary)]/10 transition-all font-bold text-sm appearance-none text-[var(--theme-text)]`}
                      >
                        <option disabled value="department">Select a department...</option>
                        <option value="IT">IT</option>
                        <option value="Business">Business</option>
                        <option value="Design">Design</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/30 pointer-events-none">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                      </div>
                    </div>
                    {errors.department && <p className="text-[10px] text-red-500 font-bold ml-1 flex items-center gap-1"><AlertCircle size={10} />{errors.department}</p>}
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button 
                      onClick={() => { setShowAddModal(false); setShowEditModal(false); }}
                      className="flex-1 py-4 bg-[var(--theme-hover)] text-[var(--theme-text)]/70 rounded-[8px] font-black text-xs uppercase tracking-widest hover:bg-[var(--theme-border)] transition-all active:scale-95 border border-[var(--theme-border)]"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={showEditModal ? handleSaveEdit : handleSaveAdd}
                      className="flex-1 py-4 bg-[var(--theme-primary)] text-white rounded-[8px] font-black text-xs uppercase tracking-widest hover:opacity-90 shadow-none transition-all active:scale-95"
                    >
                      {showEditModal ? 'Update Subject' : 'Save Subject'}
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Delete Confirmation Popup */}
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
                  <h3 className="text-[14px] font-black uppercase tracking-tight text-red-500 leading-tight mt-0.5">CONFIRM DELETION</h3>
                  <p className="text-[var(--theme-text)]/60 text-[11px] font-medium mt-1 leading-normal">
                    Are you sure you want to delete subject <span className="text-[var(--theme-text)] font-black">"{selectedSubject?.name}"</span>?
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
                  onClick={confirmDelete}
                  className="px-4 py-2 bg-red-500 text-white rounded-[8px] font-black text-[10px] uppercase tracking-widest hover:bg-red-600 transition-all active:scale-95"
                >
                  CONFIRM DELETE
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SubjectList;
