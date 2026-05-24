import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  Users, 
  ArrowLeft,
  Search,
  Briefcase
} from 'lucide-react';
import { useNavigate, useParams, Link } from 'react-router-dom';

const ViewDepartment = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  // Mock data for the department without semester
  const departmentInfo = {
    id: id,
    name: 'Computer Science',
    head: 'Mr. Trung Anh',
    studentQty: 450
  };

  // Mock members data
  const members = [
    { id: 'S001', name: 'David Vu', gender: 'Male', qualification: 'Excellent', experience: '3 years', phone: '0123456789', dob: '12/05/2004', image: 'https://ui-avatars.com/api/?name=DV&background=3b82f6&color=fff' },
    { id: 'L001', name: 'Dan Xuan', gender: 'Female', qualification: 'PhD', experience: '12 years', phone: '0987654321', dob: '24/11/1985', image: 'https://ui-avatars.com/api/?name=DX&background=aa3bff&color=fff' },
    { id: 'S002', name: 'Hoang Nam', gender: 'Male', qualification: 'Good', experience: '2 years', phone: '0345678912', dob: '05/01/2005', image: 'https://ui-avatars.com/api/?name=HN&background=10b981&color=fff' },
    { id: 'L002', name: 'Minh Chau', gender: 'Female', qualification: 'Master', experience: '8 years', phone: '0765432109', dob: '15/03/1990', image: 'https://ui-avatars.com/api/?name=MC&background=f59e0b&color=fff' },
  ];

  const [searchQuery, setSearchQuery] = useState('');

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-8 text-[var(--theme-text)] pb-10"
    >
      {/* Header & Back Button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/admin/departments')}
            className="flex items-center gap-2 px-4 py-2.5 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] text-[var(--theme-text)]/40 hover:text-[var(--theme-primary)] hover:bg-[var(--theme-hover)] transition-all shadow-none group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs font-black uppercase tracking-widest">Back</span>
          </button>
          <div>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[var(--theme-text)]/40 mb-1">
              <Link to="/admin/dashboard" className="hover:text-[var(--theme-primary)] hover:no-underline transition-colors no-underline">admin site</Link>
              <span>/</span>
              <Link to="/admin/departments" className="hover:text-[var(--theme-primary)] hover:no-underline transition-colors no-underline">Department Manage</Link>
              <span>/</span>
              <span className="text-[var(--theme-primary)]">View Department</span>
            </div>
            <h2 className="text-3xl font-black tracking-tight">{departmentInfo.name} Details</h2>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Column: Department Info */}
        <div className="xl:col-span-1 space-y-6">
          <div className="bg-[var(--theme-sidebarBg)] p-8 rounded-[8px] border border-[var(--theme-border)] shadow-none relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--theme-primary)]/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 bg-[var(--theme-primary)] rounded-[8px] flex items-center justify-center text-white mb-6 shadow-none">
                <Building2 size={32} />
              </div>
              
              <h3 className="text-xl font-black mb-6 uppercase tracking-tight">Department Info</h3>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-[var(--theme-text)]/30 tracking-widest">Department Name</label>
                  <p className="font-black text-lg text-[var(--theme-text)]">{departmentInfo.name}</p>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-[var(--theme-text)]/30 tracking-widest">Head of Department</label>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[var(--theme-hover)] flex items-center justify-center text-[var(--theme-primary)]">
                      <Briefcase size={14} />
                    </div>
                    <p className="font-bold text-[var(--theme-text)]">{departmentInfo.head}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-[var(--theme-primary)]/10 p-8 rounded-[8px] border border-[var(--theme-primary)]/10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-[var(--theme-sidebarBg)] rounded-[8px] flex items-center justify-center text-[var(--theme-primary)] shadow-none border border-[var(--theme-border)]">
                <Users size={24} />
              </div>
              <div>
                <p className="text-[var(--theme-primary)] font-black text-xl">4</p>
                <p className="text-[var(--theme-primary)]/60 text-[10px] font-black uppercase tracking-widest">Active Members</p>
              </div>
            </div>
            <p className="text-[var(--theme-text)]/60 text-xs font-bold leading-relaxed">
              This department currently has 2 active lecturers and 2 enrolled students.
            </p>
          </div>
        </div>

        {/* Right Column: Members Table */}
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-[var(--theme-sidebarBg)] rounded-[8px] border border-[var(--theme-border)] shadow-none overflow-hidden flex flex-col h-full">
            <div className="px-8 py-6 border-b border-[var(--theme-border)] flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[var(--theme-hover)]/10">
              <h3 className="font-black text-sm uppercase tracking-widest text-[var(--theme-text)]/70">Department Members</h3>
              
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/30" size={16} />
                <input 
                  type="text" 
                  placeholder="Filter members..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/20 font-bold text-xs transition-all"
                />
              </div>
            </div>

            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-[var(--theme-text)]/30 text-[10px] font-black uppercase tracking-widest border-b border-[var(--theme-border)] bg-[var(--theme-hover)]/30">
                    <th className="py-5 px-6">ID</th>
                    <th className="py-5 px-6">Name</th>
                    <th className="py-5 px-6 text-center">Gender</th>
                    <th className="py-5 px-6">Qualification</th>
                    <th className="py-5 px-6">Experience</th>
                    <th className="py-5 px-6">Phone number</th>
                    <th className="py-5 px-6">DOB</th>
                    <th className="py-5 px-6">Image path</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--theme-border)]">
                  {members.map((member, idx) => (
                    <tr key={idx} className="group hover:bg-[var(--theme-hover)]/20 transition-all duration-300 text-xs hover:no-underline">
                      <td className="py-5 px-6 font-normal group-hover:no-underline">{member.id}</td>
                      <td className="py-5 px-6 font-normal group-hover:text-[var(--theme-primary)] transition-colors group-hover:no-underline">
                        <span className="text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] font-normal group-hover:no-underline">{member.name}</span>
                      </td>
                      <td className="py-5 px-6 text-center font-normal group-hover:no-underline">{member.gender}</td>
                      <td className="py-5 px-6 text-[var(--theme-text)]/70 font-normal group-hover:no-underline">{member.qualification}</td>
                      <td className="py-5 px-6 text-[var(--theme-text)]/70 font-normal group-hover:no-underline">{member.experience}</td>
                      <td className="py-5 px-6 text-[var(--theme-text)]/70 font-normal group-hover:no-underline">{member.phone}</td>
                      <td className="py-5 px-6 text-[var(--theme-text)]/70 font-normal group-hover:no-underline">{member.dob}</td>
                      <td className="py-5 px-6 group-hover:no-underline">
                        <div className="w-8 h-8 rounded-[8px] overflow-hidden border border-[var(--theme-border)] group-hover:border-[var(--theme-primary)]/30 transition-all">
                          <img src={member.image} className="w-full h-full object-cover" alt="" />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ViewDepartment;
