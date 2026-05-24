import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Plus,
  Trash2,
  X,
  Upload,
  Calendar as CalendarIcon,
  ChevronDown,
  User,
  Search,
  AlertCircle
} from 'lucide-react';

const LecturerList = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [previewImage, setPreviewImage] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedLecturer, setSelectedLecturer] = useState(null);
  const fileInputRef = useRef(null);

  // Mock data
  const [lecturers, setLecturers] = useState([
    { id: 'T001', name: 'Nguyễn Văn A', gender: 'Male', dob: 'xx/xx/xxxx', email: 'nva@sims.edu', imagePath: 'C:/Users/picture' },
    { id: 'T002', name: 'Trần Thị B', gender: 'Female', dob: 'xx/xx/xxxx', email: 'ttb@sims.edu', imagePath: 'C:/Users/picture' },
  ]);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    dob: '',
    gender: '',
    department: 'department',
    qualification: '',
    experience: '',
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.dob.trim()) newErrors.dob = 'DOB is required';
    if (!formData.gender) newErrors.gender = 'Please select gender';
    if (formData.department === 'department') newErrors.department = 'Please select a department';

    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validateForm()) {
      const newLecturer = {
        id: `T00${lecturers.length + 1}`,
        name: formData.fullName,
        gender: formData.gender,
        dob: formData.dob,
        email: formData.email || 'abc@gmail.com',
        imagePath: previewImage ? 'Preview Image' : 'C:/Users/picture'
      };
      setLecturers(prev => [...prev, newLecturer]);
      setShowAddModal(false);
      setFormData({
        fullName: '',
        dob: '',
        gender: '',
        department: 'department',
        qualification: '',
        experience: '',
        email: '',
        password: ''
      });
      setPreviewImage(null);
    }
  };

  const filteredLecturers = lecturers.filter(l =>
    l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.id.includes(searchQuery)
  );

  const handleDeleteClick = (lecturer) => {
    setSelectedLecturer(lecturer);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    setLecturers(prev => prev.filter(l => l.id !== selectedLecturer.id));
    setShowDeleteConfirm(false);
    setSelectedLecturer(null);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6 text-[var(--theme-text)]"
      >
        {/* Page Title & Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-2">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[var(--theme-text)]/40 mb-2">
              <Link to="/admin/dashboard" className="hover:text-[var(--theme-primary)] hover:no-underline transition-colors no-underline">admin site</Link>
              <span>/</span>
              <span className="text-[var(--theme-primary)]">Lecturer Manage</span>
            </div>
            <h2 className="text-2xl font-black tracking-tight">Lecturer Management</h2>
            <p className="text-sm text-[var(--theme-text)]/50 font-bold">Manage faculty profiles and academic records.</p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/30" size={18} />
            <input
              type="text"
              placeholder="Search lecturers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/20 font-bold text-sm transition-all"
            />
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-[var(--theme-sidebarBg)] rounded-[8px] border border-[var(--theme-border)] shadow-none overflow-hidden min-h-[400px] flex flex-col transition-all duration-500">
          {/* Table Action Header */}
          <div className="px-8 py-4 border-b border-[var(--theme-border)] flex justify-between items-center bg-[var(--theme-hover)]/10">
            <h3 className="font-black text-xs uppercase tracking-widest text-[var(--theme-text)]/70">Lecturer List</h3>
            <button
              onClick={() => setShowAddModal(true)}
              className="h-9 px-6 bg-[var(--theme-primary)] text-white rounded-[8px] flex items-center gap-2 shadow-none hover:opacity-95 hover:scale-[1.02] active:scale-95 transition-all duration-300 group"
            >
              <Plus size={16} strokeWidth={3} className="transition-transform duration-300 group-hover:rotate-90" />
              <span className="text-sm font-bold">Add lecturer</span>
            </button>
          </div>

          <div className="overflow-x-auto flex-1">
            {filteredLecturers.length > 0 ? (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[var(--theme-hover)]/30 text-[var(--theme-text)]/40 text-[11px] font-black uppercase tracking-widest border-b border-[var(--theme-border)]">
                    <th className="py-5 px-6">ID</th>
                    <th className="py-5 px-6">Full Name</th>
                    <th className="py-5 px-6">Gender</th>
                    <th className="py-5 px-6">DOB</th>
                    <th className="py-5 px-6">Email</th>
                    <th className="py-5 px-6">Image path</th>
                    <th className="py-5 px-6 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--theme-border)]">
                  {filteredLecturers.map((lecturer, idx) => (
                    <tr key={idx} className="group hover:bg-[var(--theme-hover)]/20 transition-colors hover:no-underline">
                      <td className="py-6 px-6 font-normal text-sm group-hover:no-underline">{lecturer.id}</td>
                      <td className="py-6 px-6 font-normal text-sm text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] transition-colors group-hover:no-underline">{lecturer.name}</td>
                      <td className="py-6 px-6 font-normal text-sm text-[var(--theme-text)]/70 group-hover:no-underline">{lecturer.gender}</td>
                      <td className="py-6 px-6 font-normal text-sm text-[var(--theme-text)]/70 group-hover:no-underline">{lecturer.dob}</td>
                      <td className="py-6 px-6 font-normal text-sm text-[var(--theme-text)]/70 group-hover:no-underline">{lecturer.email}</td>
                      <td className="py-6 px-6 font-normal text-sm text-[var(--theme-text)]/70 group-hover:no-underline">{lecturer.imagePath}</td>
                      <td className="py-6 px-6" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-center">
                          <button
                            onClick={() => handleDeleteClick(lecturer)}
                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-[8px] transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              /* Empty State */
              <div className="h-full flex flex-col items-center justify-center py-20 text-[var(--theme-text)]/30">
                <div className="w-20 h-20 rounded-[8px] bg-[var(--theme-hover)]/50 flex items-center justify-center mb-4 border border-[var(--theme-border)] shadow-none">
                  <Search size={32} />
                </div>
                <p className="font-black text-lg uppercase tracking-widest">No lecturers found</p>
              </div>
            )}
          </div>
        </div>

        {/* Add Modal Section */}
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
                className="bg-[var(--theme-sidebarBg)] w-full max-w-4xl rounded-[8px] shadow-none relative z-10 overflow-hidden border border-[var(--theme-border)] flex flex-col max-h-[90vh]"
              >
                {/* Modal Header */}
                <div className="flex justify-between items-center px-8 py-4 border-b border-[var(--theme-border)] shrink-0">
                  <h3 className="text-sm font-black text-[var(--theme-primary)] uppercase tracking-widest">Modal add lecturer</h3>
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="p-1 hover:bg-[var(--theme-hover)] rounded-[8px] transition-colors text-[var(--theme-text)]/40"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="p-10 overflow-y-auto custom-scrollbar">
                  <div className="flex flex-col md:flex-row gap-12 relative">
                    {/* Vertical Divider (Desktop only) */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-[var(--theme-border)] -translate-x-1/2 hidden md:block" />

                    {/* Left Column */}
                    <div className="flex-1 space-y-10">
                      <div className="flex flex-col items-center gap-4">
                        <h4 className="font-black text-sm uppercase tracking-wider text-[var(--theme-text)]/70">Avatar</h4>
                        <div className="relative group">
                          <div className="w-40 h-40 rounded-full border-2 border-dashed border-[var(--theme-border)] bg-[var(--theme-hover)]/30 flex items-center justify-center overflow-hidden transition-all group-hover:border-[var(--theme-primary)]/50">
                            {previewImage ? (
                              <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                            ) : (
                              <>
                                <User size={60} className="text-[var(--theme-text)]/20" strokeWidth={1.5} />
                                <div className="absolute inset-0 flex items-center justify-center text-4xl font-black text-[var(--theme-text)]/10 group-hover:text-[var(--theme-primary)]/20 transition-colors">?</div>
                              </>
                            )}
                          </div>
                          <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleImageChange}
                            accept="image/*"
                            className="hidden"
                          />
                          <button
                            onClick={() => fileInputRef.current?.click()}
                            className="absolute bottom-1 right-1 p-3 bg-[var(--theme-sidebarBg)] shadow-none rounded-full text-[var(--theme-primary)] hover:scale-110 transition-transform border border-[var(--theme-border)]"
                          >
                            <Upload size={16} />
                          </button>
                        </div>
                      </div>

                      <div className="space-y-6 pt-2">
                        <h4 className="font-black text-sm uppercase tracking-wider text-[var(--theme-text)]/70">Security optional</h4>
                        <div className="p-6 border border-[var(--theme-border)] rounded-[8px] space-y-4 shadow-none bg-[var(--theme-hover)]/10">
                          <div className="space-y-2">
                            <label className="text-xs font-black uppercase ml-1 text-[var(--theme-text)]/50">Email</label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              className={`w-full px-4 py-3 bg-[var(--theme-sidebarBg)] border ${errors.email ? 'border-red-400' : 'border-[var(--theme-border)]'} rounded-[8px] outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/10 transition-all font-bold text-sm text-[var(--theme-text)]`}
                              placeholder="Your email"
                            />
                            {errors.email && <p className="text-[10px] text-red-500 font-bold ml-1 flex items-center gap-1"><AlertCircle size={10} />{errors.email}</p>}
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-black uppercase ml-1 text-[var(--theme-text)]/50">Password</label>
                            <input
                              type="password"
                              name="password"
                              value={formData.password}
                              onChange={handleInputChange}
                              placeholder="***********"
                              className="w-full px-4 py-3 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/10 transition-all font-bold text-sm text-[var(--theme-text)]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Column */}
                    <div className="flex-1 space-y-6">
                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase ml-1 text-[var(--theme-text)]/50">Full name</label>
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 bg-[var(--theme-sidebarBg)] border ${errors.fullName ? 'border-red-400' : 'border-[var(--theme-border)]'} rounded-[8px] outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/10 transition-all font-bold text-sm text-[var(--theme-text)]`}
                          placeholder="Enter full name"
                        />
                        {errors.fullName && <p className="text-[10px] text-red-500 font-bold ml-1 flex items-center gap-1"><AlertCircle size={10} />{errors.fullName}</p>}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-black uppercase ml-1 text-[var(--theme-text)]/50">Date of birth</label>
                          <div className="relative">
                            <input
                              type="text"
                              name="dob"
                              value={formData.dob}
                              onChange={handleInputChange}
                              placeholder="xx/xx/xxxx"
                              className={`w-full px-4 py-3 bg-[var(--theme-sidebarBg)] border ${errors.dob ? 'border-red-400' : 'border-[var(--theme-border)]'} rounded-[8px] outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/10 transition-all font-bold text-sm pr-10 text-[var(--theme-text)]`}
                            />
                            <CalendarIcon size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/30" />
                          </div>
                          {errors.dob && <p className="text-[10px] text-red-500 font-bold ml-1 flex items-center gap-1"><AlertCircle size={10} />{errors.dob}</p>}
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-black uppercase ml-1 text-[var(--theme-text)]/50">Gender</label>
                          <div className="flex items-center gap-6 pt-3">
                            <label className="flex items-center gap-2 cursor-pointer group">
                              <input
                                type="radio"
                                name="gender"
                                value="Male"
                                checked={formData.gender === 'Male'}
                                onChange={handleInputChange}
                                className="w-5 h-5 accent-[var(--theme-primary)]"
                              />
                              <span className="text-sm font-bold text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] transition-colors">male</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer group">
                              <input
                                type="radio"
                                name="gender"
                                value="Female"
                                checked={formData.gender === 'Female'}
                                onChange={handleInputChange}
                                className="w-5 h-5 accent-[var(--theme-primary)]"
                              />
                              <span className="text-sm font-bold text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] transition-colors">female</span>
                            </label>
                          </div>
                          {errors.gender && <p className="text-[10px] text-red-500 font-bold ml-1 flex items-center gap-1"><AlertCircle size={10} />{errors.gender}</p>}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase ml-1 text-[var(--theme-text)]/50">Select department</label>
                        <div className="relative">
                          <select
                            name="department"
                            value={formData.department}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 bg-[var(--theme-sidebarBg)] border ${errors.department ? 'border-red-400' : 'border-[var(--theme-border)]'} rounded-[8px] outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/10 transition-all font-bold text-sm appearance-none text-[var(--theme-text)]`}
                          >
                            <option disabled value="department">department</option>
                            <option value="IT">IT</option>
                            <option value="Business">Business</option>
                          </select>
                          <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/30 pointer-events-none" />
                        </div>
                        {errors.department && <p className="text-[10px] text-red-500 font-bold ml-1 flex items-center gap-1"><AlertCircle size={10} />{errors.department}</p>}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-black uppercase ml-1 text-[var(--theme-text)]/50">Qualification</label>
                          <input
                            type="text"
                            name="qualification"
                            value={formData.qualification}
                            onChange={handleInputChange}
                            placeholder="degree, certificate, ......"
                            className="w-full px-4 py-3 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/10 transition-all font-bold text-sm text-[var(--theme-text)]"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-black uppercase ml-1 text-[var(--theme-text)]/50">Experience</label>
                          <input
                            type="text"
                            name="experience"
                            value={formData.experience}
                            onChange={handleInputChange}
                            placeholder="xx years"
                            className="w-full px-4 py-3 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/10 transition-all font-bold text-sm text-[var(--theme-text)]"
                          />
                        </div>
                      </div>

                      {/* Modal Footer */}
                      <div className="flex justify-end gap-6 pt-12">
                        <button
                          onClick={() => setShowAddModal(false)}
                          className="px-8 py-2 bg-[var(--theme-hover)] hover:bg-[var(--theme-border)] text-[var(--theme-text)] rounded-[8px] text-xs font-black transition-all active:scale-95 uppercase border border-[var(--theme-border)]"
                        >
                          cancel
                        </button>
                        <button
                          onClick={handleSave}
                          className="px-10 py-2 bg-[var(--theme-primary)] hover:opacity-90 text-white rounded-[8px] text-xs font-black transition-all shadow-none active:scale-95 uppercase"
                        >
                          save
                        </button>
                      </div>
                    </div>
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
                    Are you sure you want to delete lecturer <span className="text-[var(--theme-text)] font-black">"{selectedLecturer?.name}"</span>?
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

export default LecturerList;
