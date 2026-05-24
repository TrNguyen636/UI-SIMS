import React, { useState, useEffect } from 'react';
import { BookOpen, Upload, Download, Trash2, Plus, X, FileText, ChevronDown, ExternalLink, School } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LecturerMaterials = () => {
  const [repositoryType, setRepositoryType] = useState('SchoolRepository'); // 'SchoolRepository' | 'InstructorResources'
  const [materials, setMaterials] = useState([]);
  const [schoolMaterials, setSchoolMaterials] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [showUploadModal, setShowUploadModal] = useState(false);
  
  const availableClasses = ['IT101', 'IT102', 'IT103', 'MATH201'];
  
  const classDetails = {
    'IT101': { name: 'Software Engineering' },
    'IT102': { name: 'Database Management Systems' },
    'IT103': { name: 'Web Application Development' },
    'MATH201': { name: 'Probability and Statistics' }
  };

  const [newMaterial, setNewMaterial] = useState({
    title: 'DSA',
    classCode: 'IT101',
    fileName: 'Chapter_Slides_IT101.pdf',
    fileSize: '1.2 MB'
  });

  useEffect(() => {
    // School official repository with Google Drive redirection links
    const storedSchool = localStorage.getItem('school_repository_materials');
    if (storedSchool) {
      setSchoolMaterials(JSON.parse(storedSchool));
    } else {
      const officialRepo = [
        { id: 'sm1', title: 'SE Course Outline & Objectives', subjectCode: 'SE-IT101', type: 'Syllabus', driveLink: 'https://drive.google.com/drive/folders/1official_se' },
        { id: 'sm2', title: 'Agile & Scrum Framework Handbook', subjectCode: 'SE-IT101', type: 'Textbook', driveLink: 'https://drive.google.com/drive/folders/1official_scrum' },
        { id: 'sm3', title: 'Database Systems Lecture Notes', subjectCode: 'DBMS-IT102', type: 'Lecture Slide', driveLink: 'https://drive.google.com/drive/folders/1official_dbms' },
        { id: 'sm4', title: 'SQL Complex Queries Standard Reference', subjectCode: 'DBMS-IT102', type: 'Cheat Sheet', driveLink: 'https://drive.google.com/drive/folders/1official_sql' },
        { id: 'sm5', title: 'React 19 Hooks and Context Guide', subjectCode: 'WAD-IT103', type: 'Lecture Slide', driveLink: 'https://drive.google.com/drive/folders/1official_react' },
        { id: 'sm6', title: 'Probability Distributions & Regression Formulas', subjectCode: 'MATH-201', type: 'Cheat Sheet', driveLink: 'https://drive.google.com/drive/folders/1official_math' }
      ];
      localStorage.setItem('school_repository_materials', JSON.stringify(officialRepo));
      setSchoolMaterials(officialRepo);
    }

    // Instructor reference resources (synced from localStorage)
    const defaultInstructorResources = [
      { id: 'm1', classCode: 'IT101', title: 'Software Requirement Specification (SRS) Template', description: 'Standard IEEE SRS template for Assignment 1.', type: 'Reference', fileName: 'IEEE_SRS_Template.pdf', fileSize: '1.2 MB', date: '10/05/2026' },
      { id: 'm2', classCode: 'IT101', title: 'Design Patterns Reference Manual', description: 'Brief guide on structural, creational, and behavioral design patterns.', type: 'Book', fileName: 'Design_Patterns_Guide.pdf', fileSize: '2.5 MB', date: '11/05/2026' },
      { id: 'm3', classCode: 'IT102', title: 'Relational Algebra & Normalization Exercises', description: 'Practice exercises for 1NF, 2NF, 3NF, and BCNF normalization.', type: 'Reference', fileName: 'Normalization_Practice.docx', fileSize: '850 KB', date: '04/05/2026' },
      { id: 'm4', classCode: 'IT103', title: 'React Hook Cheatsheet', description: 'React hooks cheat sheet including useState, useEffect, useContext.', type: 'Slide', fileName: 'React_Hooks_CheatSheet.png', fileSize: '1.8 MB', date: '14/05/2026' },
    ];

    const stored = localStorage.getItem('instructor_materials');
    if (!stored) {
      localStorage.setItem('instructor_materials', JSON.stringify(defaultInstructorResources));
      setMaterials(defaultInstructorResources);
    } else {
      setMaterials(JSON.parse(stored));
    }
  }, []);

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    if (!newMaterial.title || !newMaterial.fileName) return;

    const uploadedItem = {
      id: `m_${Date.now()}`,
      classCode: newMaterial.classCode,
      title: newMaterial.title,
      type: 'Reference',
      description: 'Reference resource uploaded by instructor.',
      fileName: newMaterial.fileName,
      fileSize: newMaterial.fileSize || '1.5 MB',
      date: new Date().toLocaleDateString('en-GB') // DD/MM/YYYY
    };

    const updated = [uploadedItem, ...materials];
    localStorage.setItem('instructor_materials', JSON.stringify(updated));
    setMaterials(updated);
    
    // Clear and close
    setNewMaterial({
      title: 'DSA',
      classCode: 'IT101',
      fileName: 'Chapter_Slides_IT101.pdf',
      fileSize: '1.2 MB'
    });
    setShowUploadModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this resource?')) {
      const updated = materials.filter(item => item.id !== id);
      localStorage.setItem('instructor_materials', JSON.stringify(updated));
      setMaterials(updated);
    }
  };

  // Determine current active list
  const activeList = repositoryType === 'SchoolRepository' ? schoolMaterials : materials;

  const filteredMaterials = activeList.filter(item => {
    if (activeFilter === 'All') return true;
    if (repositoryType === 'SchoolRepository') {
      return item.subjectCode?.toLowerCase().includes(activeFilter.toLowerCase());
    }
    return item.classCode === activeFilter;
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 text-[var(--theme-text)]"
    >
      {/* Header and Toggle Switch */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight">Course Materials</h2>
          <p className="text-sm text-[var(--theme-text)]/50 font-bold">Review official syllabus items or publish reference slides & textbooks.</p>
        </div>

        {/* Repository Type Selector (School Repository vs Instructor Resources) */}
        <div className="flex bg-[var(--theme-hover)]/30 p-1 rounded-[8px] border border-[var(--theme-border)] w-full sm:w-auto">
          <button 
            onClick={() => setRepositoryType('SchoolRepository')}
            className={`flex-1 sm:flex-initial px-4 py-2 text-xs font-black uppercase tracking-wider rounded-[6px] transition-all flex items-center justify-center gap-1.5 ${
              repositoryType === 'SchoolRepository' 
                ? 'bg-[var(--theme-primary)] text-white' 
                : 'text-[var(--theme-text)]/65 hover:text-[var(--theme-text)]'
            }`}
          >
            <School size={13} />
            School Repository
          </button>
          <button 
            onClick={() => setRepositoryType('InstructorResources')}
            className={`flex-1 sm:flex-initial px-4 py-2 text-xs font-black uppercase tracking-wider rounded-[6px] transition-all flex items-center justify-center gap-1.5 ${
              repositoryType === 'InstructorResources' 
                ? 'bg-[var(--theme-primary)] text-white' 
                : 'text-[var(--theme-text)]/65 hover:text-[var(--theme-text)]'
            }`}
          >
            <BookOpen size={13} />
            Instructor Resources
          </button>
        </div>
      </div>

      {/* Class filter and Action Area */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[var(--theme-sidebarBg)] p-4 border border-[var(--theme-border)] rounded-[8px]">
        {/* Class Filter */}
        <div className="relative w-full sm:w-48">
          <select 
            value={activeFilter}
            onChange={(e) => setActiveFilter(e.target.value)}
            className="w-full px-4 py-2.5 bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-[8px] outline-none font-bold text-sm text-[var(--theme-text)] cursor-pointer appearance-none pr-10"
          >
            <option value="All">All Classes</option>
            {availableClasses.map((code, idx) => (
              <option key={idx} value={code}>{code}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/40 pointer-events-none" size={16} />
        </div>

        {/* Conditionally render upload button ONLY for Instructor Resources */}
        {repositoryType === 'InstructorResources' && (
          <button 
            onClick={() => setShowUploadModal(true)}
            className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[var(--theme-primary)] hover:opacity-90 text-white rounded-[8px] font-bold text-xs uppercase tracking-widest transition-all shadow-none"
          >
            <Plus size={14} strokeWidth={2.5} />
            Upload Resource
          </button>
        )}
      </div>

      {/* Materials List */}
      <div className="bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] overflow-hidden">
        <div className="px-8 py-4 border-b border-[var(--theme-border)] bg-[var(--theme-hover)]/10">
          <h3 className="font-black text-xs uppercase tracking-widest text-[var(--theme-text)]/70">
            {repositoryType === 'SchoolRepository' ? 'Official Syllabus Materials (Google Drive Links)' : 'My Instructor Resources'}
          </h3>
        </div>

        <div className="divide-y divide-[var(--theme-border)]">
          {filteredMaterials.length > 0 ? (
            filteredMaterials.map((item, idx) => (
              <div key={idx} className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-[var(--theme-hover)]/10 transition-all">
                <div className="flex gap-4 items-start min-w-0">
                  <div className="p-3 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] rounded-[8px] shrink-0">
                    <FileText size={24} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="px-2 py-0.5 bg-[var(--theme-hover)] text-[var(--theme-text)]/70 text-[10px] font-black rounded font-mono shrink-0">
                        {repositoryType === 'SchoolRepository' ? item.subjectCode : item.classCode}
                      </span>
                      <span className="px-2 py-0.5 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] text-[10px] font-black rounded uppercase tracking-wider shrink-0">
                        {item.type}
                      </span>
                      <h4 className="font-bold text-base text-[var(--theme-text)] truncate">{item.title}</h4>
                    </div>
                    {item.description && (
                      <p className="text-xs text-[var(--theme-text)]/60 font-medium mb-1.5">{item.description}</p>
                    )}
                    <div className="flex items-center gap-3 text-[10px] text-[var(--theme-text)]/40 font-bold uppercase tracking-wide">
                      {item.fileName && <span>File: {item.fileName}</span>}
                      {item.fileName && <span>•</span>}
                      {item.fileSize && <span>Size: {item.fileSize}</span>}
                      {item.fileSize && <span>•</span>}
                      <span>Published: {item.date || 'Syllabus Standard'}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 self-end sm:self-center">
                  {/* For School Repository, redirect button to Google Drive */}
                  {repositoryType === 'SchoolRepository' ? (
                    <a 
                      href={item.driveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-none px-4 py-2 bg-[var(--theme-hover)] hover:bg-[var(--theme-primary)]/10 text-[var(--theme-text)]/80 hover:text-[var(--theme-primary)] rounded-[8px] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all border-2 border-transparent"
                    >
                      <ExternalLink size={14} />
                      View on Drive
                    </a>
                  ) : (
                    /* For Instructor Resources, trigger direct download mock */
                    <>
                      <button 
                        onClick={() => alert(`Downloading: ${item.fileName}`)}
                        className="flex-1 sm:flex-none px-3.5 py-2 bg-[var(--theme-hover)] hover:bg-[var(--theme-hover)]/80 text-[var(--theme-text)]/80 hover:text-[var(--theme-primary)] rounded-[8px] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all"
                      >
                        <Download size={14} />
                        Download
                      </button>
                      <button 
                        onClick={() => handleDelete(item.id)}
                        className="px-3.5 py-2 text-red-500 hover:bg-red-500/10 rounded-[8px] transition-colors"
                        title="Delete Material"
                      >
                        <Trash2 size={16} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-[var(--theme-text)]/40 font-bold">
              No materials found under this category.
            </div>
          )}
        </div>
      </div>

      {/* Upload Material Modal */}
      <AnimatePresence>
        {showUploadModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowUploadModal(false)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-3xl bg-[var(--theme-bg)] rounded-[8px] shadow-none border border-[var(--theme-border)] overflow-hidden z-10 text-[var(--theme-text)]"
            >
              <div className="flex justify-between items-center p-6 border-b border-[var(--theme-border)] bg-[var(--theme-sidebarBg)]">
                <h3 className="font-black text-lg text-[var(--theme-text)]">Upload Reference Resource</h3>
                <button 
                  onClick={() => setShowUploadModal(false)}
                  className="text-[var(--theme-text)]/40 hover:text-[var(--theme-text)] transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleUploadSubmit} className="p-6 space-y-6">
                {/* 1. Inputs Row: TITLE (50%) and TARGET CLASS (50%) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column: TITLE */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-black uppercase tracking-wider text-[var(--theme-text)]/60">Title</label>
                    <input 
                      type="text"
                      required
                      value={newMaterial.title}
                      onChange={(e) => setNewMaterial({ ...newMaterial, title: e.target.value })}
                      placeholder="Title"
                      className="w-full px-4 py-2.5 bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-[8px] outline-none text-sm font-semibold text-[var(--theme-text)] focus:border-[var(--theme-primary)] transition-colors"
                    />
                  </div>

                  {/* Right Column: TARGET CLASS */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-black uppercase tracking-wider text-[var(--theme-text)]/60">Target Class</label>
                    <div className="relative">
                      <select 
                        value={newMaterial.classCode}
                        onChange={(e) => setNewMaterial({ ...newMaterial, classCode: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-[8px] outline-none text-sm font-semibold text-[var(--theme-text)] focus:border-[var(--theme-primary)] transition-colors appearance-none pr-10"
                      >
                        {availableClasses.map((code) => (
                          <option key={code} value={code}>
                            {code} - {classDetails[code]?.name}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/40 pointer-events-none" size={16} />
                    </div>
                  </div>
                </div>

                {/* 2. Upload & Manage File: Left (Upload Zone) & Right (Submitted File) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                  {/* Left Column: Upload Zone (dashed border, drag and drop) */}
                  <div 
                    onClick={() => setNewMaterial(prev => ({ ...prev, fileName: `Chapter_Slides_${prev.classCode}.pdf`, fileSize: '1.8 MB' }))}
                    className="border-2 border-dashed border-[var(--theme-border)] rounded-[8px] bg-[var(--theme-hover)]/10 p-8 text-center cursor-pointer hover:border-[var(--theme-primary)]/40 transition-colors flex flex-col items-center justify-center min-h-[160px]"
                  >
                    <Upload className="text-[var(--theme-primary)] mb-3" size={40} />
                    <p className="text-sm font-black text-[var(--theme-text)]">Upload Zone</p>
                    <p className="text-xs text-[var(--theme-text)]/50 mt-1">Drag and Drop your file or <span className="text-[var(--theme-primary)] underline font-bold">browse</span></p>
                  </div>

                  {/* Right Column: Submitted File (light gray background, file link, submission date) */}
                  <div className="p-6 bg-[var(--theme-hover)]/10 border border-[var(--theme-border)] rounded-[8px] min-h-[160px] flex flex-col justify-center">
                    <h4 className="font-black text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3">Submitted File</h4>
                    {newMaterial.fileName ? (
                      <div className="space-y-1">
                        <a 
                          href="#"
                          onClick={(e) => { e.preventDefault(); alert(`Viewing file: ${newMaterial.fileName}`); }}
                          className="text-sm font-bold text-emerald-600 hover:text-emerald-500 hover:underline transition-colors block truncate"
                        >
                          {newMaterial.fileName}
                        </a>
                        <p className="text-xs text-[var(--theme-text)]/45 font-semibold">Submitted: 2025-05-08</p>
                      </div>
                    ) : (
                      <p className="text-xs text-[var(--theme-text)]/40 italic font-semibold">No file selected yet.</p>
                    )}
                  </div>
                </div>

                {/* 3. Action Buttons Row: Submit (emerald-600) & Edit Submission (light emerald) */}
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  {/* Left Button: SUBMIT */}
                  <button 
                    type="submit"
                    className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-widest rounded-[8px] transition-all active:scale-[0.99] shadow-sm text-center"
                  >
                    Submit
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

export default LecturerMaterials;
