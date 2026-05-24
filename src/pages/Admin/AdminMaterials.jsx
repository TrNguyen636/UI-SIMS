import React, { useState, useEffect } from 'react';
import { BookOpen, Plus, Trash2, ExternalLink, X, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminMaterials = () => {
  const [materials, setMaterials] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [newMaterial, setNewMaterial] = useState({
    title: '',
    subjectCode: 'SE-IT101',
    type: 'Textbook',
    driveLink: 'https://drive.google.com'
  });

  const subjectList = [
    { code: 'SE-IT101', name: 'Software Engineering' },
    { code: 'DBMS-IT102', name: 'Database Management Systems' },
    { code: 'WAD-IT103', name: 'Web Application Development' },
    { code: 'MATH-201', name: 'Probability and Statistics' }
  ];

  const materialTypes = ['Textbook', 'Syllabus', 'Lecture Slide', 'Lab Manual', 'Cheat Sheet'];

  // Initial load & seed if empty
  useEffect(() => {
    const stored = localStorage.getItem('school_repository_materials');
    if (stored) {
      setMaterials(JSON.parse(stored));
    } else {
      const defaultMaterials = [
        { id: 'sm1', title: 'SE Course Outline & Objectives', subjectCode: 'SE-IT101', type: 'Syllabus', driveLink: 'https://drive.google.com/drive/folders/1official_se' },
        { id: 'sm2', title: 'Agile & Scrum Framework Handbook', subjectCode: 'SE-IT101', type: 'Textbook', driveLink: 'https://drive.google.com/drive/folders/1official_scrum' },
        { id: 'sm3', title: 'Database Systems Lecture Notes', subjectCode: 'DBMS-IT102', type: 'Lecture Slide', driveLink: 'https://drive.google.com/drive/folders/1official_dbms' },
        { id: 'sm4', title: 'SQL Complex Queries Standard Reference', subjectCode: 'DBMS-IT102', type: 'Cheat Sheet', driveLink: 'https://drive.google.com/drive/folders/1official_sql' },
        { id: 'sm5', title: 'React 19 Hooks and Context Guide', subjectCode: 'WAD-IT103', type: 'Lecture Slide', driveLink: 'https://drive.google.com/drive/folders/1official_react' },
        { id: 'sm6', title: 'Probability Distributions & Regression Formulas', subjectCode: 'MATH-201', type: 'Cheat Sheet', driveLink: 'https://drive.google.com/drive/folders/1official_math' }
      ];
      localStorage.setItem('school_repository_materials', JSON.stringify(defaultMaterials));
      setMaterials(defaultMaterials);
    }
  }, []);

  const handleAddMaterial = (e) => {
    e.preventDefault();
    if (!newMaterial.title || !newMaterial.driveLink) return;

    const created = {
      id: `sm_${Date.now()}`,
      title: newMaterial.title,
      subjectCode: newMaterial.subjectCode,
      type: newMaterial.type,
      driveLink: newMaterial.driveLink
    };

    const updated = [created, ...materials];
    localStorage.setItem('school_repository_materials', JSON.stringify(updated));
    setMaterials(updated);

    // Reset Form
    setNewMaterial({
      title: '',
      subjectCode: 'SE-IT101',
      type: 'Textbook',
      driveLink: 'https://drive.google.com'
    });
    setShowAddModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this official school material?')) {
      const updated = materials.filter(m => m.id !== id);
      localStorage.setItem('school_repository_materials', JSON.stringify(updated));
      setMaterials(updated);
    }
  };

  const filteredMaterials = materials.filter(m => 
    m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.subjectCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 text-[var(--theme-text)]"
    >
      {/* Title section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight">School Repository</h2>
          <p className="text-sm text-[var(--theme-text)]/50 font-bold">Manage official text resources, slides, and cheat sheets linked directly to course syllabus standards.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center justify-center gap-1.5 px-5 py-3 bg-[var(--theme-primary)] hover:opacity-90 text-white rounded-[8px] font-bold text-xs uppercase tracking-widest transition-all"
        >
          <Plus size={14} strokeWidth={2.5} />
          Register Material
        </button>
      </div>

      {/* Search Filter bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/35" size={18} />
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search materials by title, code or type..."
          className="w-full pl-12 pr-4 py-3 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] outline-none text-sm text-[var(--theme-text)] font-semibold transition-all focus:border-[var(--theme-primary)]/30"
        />
      </div>

      {/* Materials Table */}
      <div className="bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] overflow-hidden">
        <div className="px-8 py-4 border-b border-[var(--theme-border)] bg-[var(--theme-hover)]/10">
          <h3 className="font-black text-xs uppercase tracking-widest text-[var(--theme-text)]/70">Official Syllabus Standard Resources</h3>
        </div>

        <div className="overflow-x-auto">
          {filteredMaterials.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--theme-hover)]/30 text-[var(--theme-text)]/40 text-[11px] font-black uppercase tracking-widest border-b border-[var(--theme-border)]">
                  <th className="py-5 px-6">Subject Code</th>
                  <th className="py-5 px-6">Material Title</th>
                  <th className="py-5 px-6">Resource Type</th>
                  <th className="py-5 px-6 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--theme-border)]">
                {filteredMaterials.map((mat) => (
                  <tr key={mat.id} className="group hover:bg-[var(--theme-hover)]/20 transition-colors">
                    <td className="py-5 px-6 font-bold text-xs font-mono text-[var(--theme-primary)]">
                      {mat.subjectCode}
                    </td>
                    <td className="py-5 px-6 font-black text-sm text-[var(--theme-text)]">
                      {mat.title}
                    </td>
                    <td className="py-5 px-6 font-bold text-xs text-[var(--theme-text)]/50 uppercase">
                      {mat.type}
                    </td>
                    <td className="py-5 px-6">
                      <div className="flex justify-center gap-2">
                        <a 
                          href={mat.driveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-1.5 bg-[var(--theme-hover)] hover:bg-[var(--theme-primary)]/10 hover:text-[var(--theme-primary)] text-[var(--theme-text)]/80 rounded-[6px] font-bold text-[10px] uppercase tracking-wider flex items-center gap-1 transition-all no-underline hover:no-underline"
                        >
                          <ExternalLink size={10} />
                          Drive Link
                        </a>
                        <button 
                          onClick={() => handleDelete(mat.id)}
                          className="px-3.5 py-1.5 bg-[var(--theme-hover)] border border-[var(--theme-border)] hover:bg-rose-500/10 hover:text-rose-500 hover:border-rose-500/20 text-[var(--theme-text)]/60 rounded-[6px] font-bold text-[10px] uppercase tracking-wider flex items-center gap-1 transition-all"
                        >
                          <Trash2 size={10} />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="py-12 text-center text-[var(--theme-text)]/40 font-bold">
              No official materials found matching your query.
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
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowAddModal(false)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-md bg-[var(--theme-bg)] rounded-[8px] border border-[var(--theme-border)] overflow-hidden z-10"
            >
              <div className="flex justify-between items-center p-6 border-b border-[var(--theme-border)] bg-[var(--theme-sidebarBg)]">
                <h3 className="font-black text-lg text-[var(--theme-text)]">Register School Material</h3>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="text-[var(--theme-text)]/40 hover:text-[var(--theme-text)] transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleAddMaterial} className="p-6 space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-black uppercase tracking-widest text-[var(--theme-text)]/60">Material Title</label>
                  <input 
                    type="text"
                    required
                    value={newMaterial.title}
                    onChange={(e) => setNewMaterial({ ...newMaterial, title: e.target.value })}
                    placeholder="e.g. Introduction to Database Normalization"
                    className="w-full px-4 py-2.5 bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-[8px] outline-none text-sm text-[var(--theme-text)] font-semibold focus:border-[var(--theme-primary)]/40 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-black uppercase tracking-widest text-[var(--theme-text)]/60">Subject Code</label>
                    <select
                      value={newMaterial.subjectCode}
                      onChange={(e) => setNewMaterial({ ...newMaterial, subjectCode: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-[8px] outline-none text-sm text-[var(--theme-text)] font-semibold focus:border-[var(--theme-primary)]/40 transition-colors"
                    >
                      {subjectList.map(s => (
                        <option key={s.code} value={s.code}>{s.code} - {s.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-black uppercase tracking-widest text-[var(--theme-text)]/60">Material Type</label>
                    <select
                      value={newMaterial.type}
                      onChange={(e) => setNewMaterial({ ...newMaterial, type: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-[8px] outline-none text-sm text-[var(--theme-text)] font-semibold focus:border-[var(--theme-primary)]/40 transition-colors"
                    >
                      {materialTypes.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-black uppercase tracking-widest text-[var(--theme-text)]/60">Google Drive Folder Link</label>
                  <input 
                    type="url"
                    required
                    value={newMaterial.driveLink}
                    onChange={(e) => setNewMaterial({ ...newMaterial, driveLink: e.target.value })}
                    placeholder="https://drive.google.com/..."
                    className="w-full px-4 py-2.5 bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-[8px] outline-none text-sm text-[var(--theme-text)] font-semibold font-mono focus:border-[var(--theme-primary)]/40 transition-colors"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button 
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 py-2.5 bg-[var(--theme-hover)] text-[var(--theme-text)] font-black text-xs uppercase tracking-widest rounded-[8px] transition-all border border-[var(--theme-border)]"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-2.5 bg-[var(--theme-primary)] text-white font-black text-xs uppercase tracking-widest rounded-[8px] transition-all"
                  >
                    Register
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AdminMaterials;
