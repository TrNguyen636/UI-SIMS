import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Trash2,
  X,
  Calendar as CalendarIcon,
  ChevronDown,
  Building2,
  Search,
  AlertCircle
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const DepartmentList = () => {
  const navigate = useNavigate();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedDept, setSelectedDept] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data
  const [departments, setDepartments] = useState([
    { id: '001', name: 'Computer Science', head: 'Mr. Trung Anh', startDate: '01/09/2020' },
    { id: '002', name: 'Information Security', head: 'Dr. Minh Hoang', startDate: '15/08/2021' },
    { id: '003', name: 'Artificial Intelligence', head: 'Ms. Lan Phuong', startDate: '10/01/2022' },
    { id: '004', name: 'Business Administration', head: 'Prof. Nam Khanh', startDate: '20/07/2019' },
  ]);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    head: '',
    startDate: ''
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
    if (!formData.name.trim()) newErrors.name = 'Department name is required';
    if (!formData.head.trim()) newErrors.head = 'Head of Department is required';
    if (!formData.startDate.trim()) newErrors.startDate = 'Start date is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validateForm()) {
      const newDept = {
        id: `00${departments.length + 1}`,
        ...formData
      };
      setDepartments(prev => [...prev, newDept]);
      setShowAddModal(false);
      setFormData({ name: '', head: '', startDate: '' });
    }
  };

  const handleDeleteClick = (dept) => {
    setSelectedDept(dept);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    setDepartments(departments.filter(d => d.id !== selectedDept.id));
    setShowDeleteConfirm(false);
    setSelectedDept(null);
  };

  const filteredDepts = departments.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    d.id.includes(searchQuery)
  );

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
              <span className="text-[var(--theme-primary)]">Department Manage</span>
            </div>
            <h2 className="text-3xl font-black tracking-tight">Department List</h2>
            <p className="text-sm text-[var(--theme-text)]/50 font-bold">Monitor and manage all academic departments.</p>
          </div>
          
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/30" size={18} />
            <input 
              type="text" 
              placeholder="Search departments..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/20 font-bold text-sm transition-all"
            />
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-[var(--theme-sidebarBg)] rounded-[8px] border border-[var(--theme-border)] shadow-none overflow-hidden transition-all duration-500">
          <div className="px-8 py-4 border-b border-[var(--theme-border)] flex justify-between items-center bg-[var(--theme-hover)]/10">
            <h3 className="font-black text-xs uppercase tracking-widest text-[var(--theme-text)]/70">Department List</h3>
            <button 
              onClick={() => setShowAddModal(true)}
              className="h-9 px-6 bg-[var(--theme-primary)] text-white rounded-[8px] flex items-center gap-2 shadow-none hover:opacity-95 hover:scale-[1.02] active:scale-95 transition-all duration-300 group"
            >
              <Plus size={16} strokeWidth={3} className="transition-transform duration-300 group-hover:rotate-90" />
              <span className="text-sm font-bold">Add department</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--theme-hover)]/30 text-[var(--theme-text)]/40 text-[11px] font-black uppercase tracking-widest border-b border-[var(--theme-border)]">
                  <th className="py-6 px-8">ID</th>
                  <th className="py-6 px-8">Department Name</th>
                  <th className="py-6 px-8">Head of Dept</th>
                  <th className="py-6 px-8">Start Date</th>
                  <th className="py-6 px-8 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--theme-border)]">
                {filteredDepts.map((dept, idx) => (
                  <tr 
                    key={idx} 
                    onClick={() => navigate(`/admin/departments/view/${dept.id}`)}
                    className="group hover:bg-[var(--theme-hover)]/20 cursor-pointer transition-all duration-300 hover:no-underline"
                  >
                    <td className="py-6 px-8 font-normal text-sm text-[var(--theme-text)]/70 group-hover:no-underline">{dept.id}</td>
                    <td className="py-6 px-8 font-normal text-sm text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] transition-colors group-hover:no-underline">{dept.name}</td>
                    <td className="py-6 px-8 font-normal text-sm text-[var(--theme-text)]/70 group-hover:no-underline">{dept.head}</td>
                    <td className="py-6 px-8 font-normal text-sm text-[var(--theme-text)]/70 group-hover:no-underline">
                      <div className="flex items-center gap-2">
                        <CalendarIcon size={14} className="text-[var(--theme-primary)]/50" />
                        {dept.startDate}
                      </div>
                    </td>
                    <td className="py-6 px-8" onClick={(e) => e.stopPropagation()}>
                      <div className="flex justify-center items-center gap-2">
                        <button 
                          onClick={() => handleDeleteClick(dept)}
                          className="p-2.5 text-[var(--theme-text)]/30 hover:text-red-500 hover:bg-red-500/10 rounded-[8px] transition-all"
                          title="Delete Department"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredDepts.length === 0 && (
              <div className="py-20 flex flex-col items-center justify-center text-[var(--theme-text)]/30">
                <Building2 size={48} strokeWidth={1} className="mb-4 opacity-20" />
                <p className="font-black text-lg uppercase tracking-widest">No Departments Found</p>
              </div>
            )}
          </div>
        </div>

        {/* Add Modal */}
        <AnimatePresence>
          {showAddModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowAddModal(false)}
                className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
              />
              
              <motion.div 
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="bg-[var(--theme-sidebarBg)] w-full max-w-lg rounded-[8px] shadow-none relative z-10 overflow-hidden border border-[var(--theme-border)] flex flex-col"
              >
                <div className="flex justify-between items-center px-8 py-6 border-b border-[var(--theme-border)]">
                  <h3 className="text-lg font-black text-[var(--theme-primary)] uppercase tracking-widest">Add New Department</h3>
                  <button 
                    onClick={() => setShowAddModal(false)}
                    className="p-2 hover:bg-[var(--theme-hover)] rounded-[8px] transition-colors text-[var(--theme-text)]/40"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="p-8 space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase ml-1 text-[var(--theme-text)]/50 tracking-widest">Department Name</label>
                    <div className="relative">
                      <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/20" size={18} />
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`w-full pl-12 pr-4 py-4 bg-[var(--theme-hover)]/30 border ${errors.name ? 'border-red-400' : 'border-[var(--theme-border)]'} rounded-[8px] outline-none focus:ring-4 focus:ring-[var(--theme-primary)]/10 transition-all font-bold text-sm text-[var(--theme-text)]`} 
                        placeholder="e.g. Computer Science" 
                      />
                    </div>
                    {errors.name && <p className="text-[10px] text-red-500 font-bold ml-1 flex items-center gap-1"><AlertCircle size={10} />{errors.name}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase ml-1 text-[var(--theme-text)]/50 tracking-widest">Head of Department</label>
                    <div className="relative">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/20" size={18} />
                      <input 
                        type="text" 
                        name="head"
                        value={formData.head}
                        onChange={handleInputChange}
                        className={`w-full pl-12 pr-4 py-4 bg-[var(--theme-hover)]/30 border ${errors.head ? 'border-red-400' : 'border-[var(--theme-border)]'} rounded-[8px] outline-none focus:ring-4 focus:ring-[var(--theme-primary)]/10 transition-all font-bold text-sm text-[var(--theme-text)]`} 
                        placeholder="Enter head name" 
                      />
                    </div>
                    {errors.head && <p className="text-[10px] text-red-500 font-bold ml-1 flex items-center gap-1"><AlertCircle size={10} />{errors.head}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase ml-1 text-[var(--theme-text)]/50 tracking-widest">Start Date</label>
                    <div className="relative">
                      <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/20" size={18} />
                      <input 
                        type="text" 
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleInputChange}
                        placeholder="DD/MM/YYYY" 
                        className={`w-full pl-12 pr-4 py-4 bg-[var(--theme-hover)]/30 border ${errors.startDate ? 'border-red-400' : 'border-[var(--theme-border)]'} rounded-[8px] outline-none focus:ring-4 focus:ring-[var(--theme-primary)]/10 transition-all font-bold text-sm text-[var(--theme-text)]`} 
                      />
                    </div>
                    {errors.startDate && <p className="text-[10px] text-red-500 font-bold ml-1 flex items-center gap-1"><AlertCircle size={10} />{errors.startDate}</p>}
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button 
                      onClick={() => setShowAddModal(false)}
                      className="flex-1 py-4 bg-[var(--theme-hover)] text-[var(--theme-text)]/70 rounded-[8px] font-black text-xs uppercase tracking-widest hover:bg-[var(--theme-border)] transition-all active:scale-95"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={handleSave}
                      className="flex-1 py-4 bg-[var(--theme-primary)] text-white rounded-[8px] font-black text-xs uppercase tracking-widest hover:opacity-90 shadow-none transition-all active:scale-95"
                    >
                      Save Dept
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
                    Are you sure you want to delete department <span className="text-[var(--theme-text)] font-black">"{selectedDept?.name}"</span>?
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

export default DepartmentList;
