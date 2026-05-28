import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar as CalendarIcon, 
  Award, 
  BookOpen, 
  Building2, 
  School,
  Shield,
  Briefcase,
  Edit2,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

const LecturerProfile = () => {
  const { user } = useAuth();
  
  // Custom states for edit mode (simulated)
  const [isEditing, setIsEditing] = useState(false);
  const [personalInfo, setPersonalInfo] = useState({
    name: user?.name || 'Trần Văn Giảng Viên',
    dob: '15/08/1982',
    gender: 'Nam',
    email: 'gv001@school.edu.vn',
    phone: '0987 654 321',
    address: '456 Đại lộ Lê Lợi, Quận 1, TP. Hồ Chí Minh',
    imagePath: ''
  });
  
  const [formData, setFormData] = useState({ ...personalInfo });
  const [message, setMessage] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setPersonalInfo({ ...formData });
    setIsEditing(false);
    setMessage({ type: 'success', text: 'Cập nhật thông tin cá nhân giảng viên thành công!' });
    setTimeout(() => setMessage(null), 3000);
  };

  // Mock academic/teaching details matching LecturerDashboard / LecturerList
  const teachingInfo = {
    id: user?.username || 'GV001',
    role: 'Lecturer',
    department: 'Information Technology',
    title: 'Phó Giáo sư, Tiến sĩ (Associate Professor, Ph.D.)',
    office: 'Block A, Room 402',
    teachingLoad: '12 Tín chỉ / Học kỳ',
    employmentType: 'Biên chế chính thức (Full-time Tenure)',
    experience: '15 năm giảng dạy',
    status: 'Đang công tác (Active)'
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 text-[var(--theme-text)] max-w-5xl mx-auto pb-10"
    >
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[var(--theme-text)]/40 mb-2">
          <Link to="/lecturer/dashboard" className="hover:text-[var(--theme-primary)] hover:no-underline transition-colors no-underline">Lecturer Dashboard</Link>
          <span>/</span>
          <span className="text-[var(--theme-primary)]">Lecturer Profile</span>
        </div>
        <h2 className="text-2xl font-black tracking-tight">Hồ Sơ Giảng Viên</h2>
        <p className="text-sm text-[var(--theme-text)]/50 font-bold">Xem và điều chỉnh thông tin giảng dạy, cá nhân.</p>
      </div>

      {message && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-[8px] flex items-center gap-3 border ${
            message.type === 'success' 
              ? 'bg-green-500/10 border-green-500/20 text-green-600' 
              : 'bg-red-500/10 border-red-500/20 text-red-600'
          }`}
        >
          {message.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
          <span className="text-sm font-bold">{message.text}</span>
        </motion.div>
      )}

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Column: Avatar and Short Info */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] p-6 rounded-[8px] flex flex-col items-center text-center relative overflow-hidden transition-all duration-300">
            <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-primaryDark)] opacity-80" />
            
            <div className="relative mt-8 mb-4">
              <div className="w-28 h-28 bg-gradient-to-tr from-[var(--theme-primary)] to-[var(--theme-primaryDark)] rounded-full p-[3px] shadow-none">
                <div className="w-full h-full bg-[var(--theme-sidebarBg)] rounded-full flex items-center justify-center text-[var(--theme-primary)] font-black text-4xl overflow-hidden">
                  {personalInfo.name[0]}
                </div>
              </div>
              <span className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 border-2 border-[var(--theme-sidebarBg)] rounded-full"></span>
            </div>

            <h3 className="font-black text-lg mt-2 leading-tight">{personalInfo.name}</h3>
            <p className="text-xs text-[var(--theme-text)]/40 font-black mt-1 font-mono uppercase tracking-widest">{teachingInfo.id}</p>
            
            <div className="mt-4 px-3 py-1 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] rounded-[8px] text-[10px] font-black uppercase tracking-wider">
              Mã GV: {teachingInfo.id}
            </div>

            <div className="w-full border-t border-[var(--theme-border)] mt-6 pt-4 space-y-3 text-left">
              <div className="flex justify-between items-center text-xs">
                <span className="text-[var(--theme-text)]/40 font-bold">Chức vụ</span>
                <span className="font-black text-[var(--theme-primary)] uppercase tracking-wider text-[10px]">Giảng viên</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[var(--theme-text)]/40 font-bold">Khoa quản lý</span>
                <span className="font-bold">{teachingInfo.department}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[var(--theme-text)]/40 font-bold">Trạng thái</span>
                <span className="text-green-500 font-bold">{teachingInfo.status}</span>
              </div>
            </div>
          </div>

          {/* Quick Teaching Stats */}
          <div className="bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] p-6 rounded-[8px] space-y-4">
            <h4 className="font-black text-xs uppercase tracking-widest text-[var(--theme-text)]/40">Học thuật & Giảng dạy</h4>
            <div className="space-y-3 text-xs font-normal">
              <div className="flex justify-between items-center">
                <span className="text-[var(--theme-text)]/40 font-bold">Học hàm/Học vị</span>
                <span className="font-bold text-right text-[11px]">{teachingInfo.title.split(' (')[0]}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[var(--theme-text)]/40 font-bold">Định mức giảng dạy</span>
                <span className="font-bold">{teachingInfo.teachingLoad}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[var(--theme-text)]/40 font-bold">Thâm niên</span>
                <span className="font-bold">{teachingInfo.experience}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Detailed Info Form & Teaching Details */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Personal Information Card */}
          <div className="bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] p-6 sm:p-8 rounded-[8px] space-y-6">
            <div className="flex justify-between items-center border-b border-[var(--theme-border)] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-[8px] bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] flex items-center justify-center">
                  <User size={18} />
                </div>
                <div>
                  <h3 className="font-black text-base text-[var(--theme-text)]">Thông Tin Hồ Sơ Giảng Viên</h3>
                  <p className="text-[10px] text-[var(--theme-text)]/40 font-bold">Thông tin cá nhân cơ bản và liên hệ.</p>
                </div>
              </div>
              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="h-8 px-4 border border-[var(--theme-border)] hover:bg-[var(--theme-hover)] text-[var(--theme-text)]/75 rounded-[8px] flex items-center gap-2 transition-all text-xs font-bold"
                >
                  <Edit2 size={13} />
                  Chỉnh sửa
                </button>
              )}
            </div>

            {isEditing ? (
              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-[var(--theme-text)]/40 ml-1">Họ và tên</label>
                    <input 
                      type="text" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleInputChange}
                      required
                      className="w-full px-3.5 py-2.5 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/20 text-sm font-bold"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-[var(--theme-text)]/40 ml-1">Ngày sinh</label>
                    <input 
                      type="text" 
                      name="dob" 
                      value={formData.dob} 
                      onChange={handleInputChange}
                      required
                      placeholder="dd/mm/yyyy"
                      className="w-full px-3.5 py-2.5 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/20 text-sm font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-[var(--theme-text)]/40 ml-1">Giới tính</label>
                    <select 
                      name="gender" 
                      value={formData.gender} 
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/20 text-sm font-bold"
                    >
                      <option value="Nam">Nam</option>
                      <option value="Nữ">Nữ</option>
                      <option value="Khác">Khác</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-[var(--theme-text)]/40 ml-1">Số điện thoại</label>
                    <input 
                      type="text" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/20 text-sm font-bold"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-[var(--theme-text)]/40 ml-1">Địa chỉ Email</label>
                  <input 
                    type="email" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleInputChange}
                    required
                    className="w-full px-3.5 py-2.5 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/20 text-sm font-bold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-[var(--theme-text)]/40 ml-1">Địa chỉ liên hệ</label>
                  <textarea 
                    name="address" 
                    value={formData.address} 
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-3.5 py-2.5 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/20 text-sm font-bold resize-none"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFormData({ ...personalInfo });
                      setIsEditing(false);
                    }}
                    className="h-9 px-5 bg-[var(--theme-hover)] hover:bg-[var(--theme-border)] rounded-[8px] text-xs font-black uppercase transition-all"
                  >
                    Hủy bỏ
                  </button>
                  <button
                    type="submit"
                    className="h-9 px-6 bg-[var(--theme-primary)] text-white hover:opacity-90 rounded-[8px] text-xs font-black uppercase transition-all"
                  >
                    Lưu thay đổi
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8 text-sm">
                <div className="flex items-start gap-3">
                  <User className="text-[var(--theme-text)]/35 shrink-0 mt-0.5" size={16} />
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-black uppercase text-[var(--theme-text)]/40 tracking-wider">Họ và tên</p>
                    <p className="font-bold text-[var(--theme-text)]">{personalInfo.name}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CalendarIcon className="text-[var(--theme-text)]/35 shrink-0 mt-0.5" size={16} />
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-black uppercase text-[var(--theme-text)]/40 tracking-wider">Ngày sinh</p>
                    <p className="font-bold text-[var(--theme-text)]">{personalInfo.dob}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Shield className="text-[var(--theme-text)]/35 shrink-0 mt-0.5" size={16} />
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-black uppercase text-[var(--theme-text)]/40 tracking-wider">Giới tính</p>
                    <p className="font-bold text-[var(--theme-text)]">{personalInfo.gender}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="text-[var(--theme-text)]/35 shrink-0 mt-0.5" size={16} />
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-black uppercase text-[var(--theme-text)]/40 tracking-wider">Số điện thoại</p>
                    <p className="font-bold text-[var(--theme-text)]">{personalInfo.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:col-span-2">
                  <Mail className="text-[var(--theme-text)]/35 shrink-0 mt-0.5" size={16} />
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-black uppercase text-[var(--theme-text)]/40 tracking-wider">Email cơ quan</p>
                    <p className="font-bold text-[var(--theme-text)]">{personalInfo.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:col-span-2">
                  <MapPin className="text-[var(--theme-text)]/35 shrink-0 mt-0.5" size={16} />
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-black uppercase text-[var(--theme-text)]/40 tracking-wider">Địa chỉ liên hệ</p>
                    <p className="font-bold text-[var(--theme-text)] leading-relaxed">{personalInfo.address}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Professional Teaching Details Card */}
          <div className="bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] p-6 sm:p-8 rounded-[8px] space-y-6">
            <div className="flex items-center gap-2.5 border-b border-[var(--theme-border)] pb-4">
              <div className="w-9 h-9 rounded-[8px] bg-blue-500/10 text-blue-500 flex items-center justify-center">
                <School size={18} />
              </div>
              <div>
                <h3 className="font-black text-base text-[var(--theme-text)]">Hồ Sơ Giảng Dạy & Công Tác</h3>
                <p className="text-[10px] text-[var(--theme-text)]/40 font-bold">Chi tiết nơi công tác và chức danh chuyên môn.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8 text-sm">
              <div className="flex items-start gap-3">
                <Building2 className="text-[var(--theme-text)]/35 shrink-0 mt-0.5" size={16} />
                <div className="space-y-0.5">
                  <p className="text-[10px] font-black uppercase text-[var(--theme-text)]/40 tracking-wider">Khoa công tác</p>
                  <p className="font-bold text-[var(--theme-text)]">{teachingInfo.department}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Award className="text-[var(--theme-text)]/35 shrink-0 mt-0.5" size={16} />
                <div className="space-y-0.5">
                  <p className="text-[10px] font-black uppercase text-[var(--theme-text)]/40 tracking-wider">Học hàm / Học vị</p>
                  <p className="font-bold text-[var(--theme-text)]">{teachingInfo.title}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="text-[var(--theme-text)]/35 shrink-0 mt-0.5" size={16} />
                <div className="space-y-0.5">
                  <p className="text-[10px] font-black uppercase text-[var(--theme-text)]/40 tracking-wider">Văn phòng làm việc</p>
                  <p className="font-bold text-[var(--theme-text)]">{teachingInfo.office}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Briefcase className="text-[var(--theme-text)]/35 shrink-0 mt-0.5" size={16} />
                <div className="space-y-0.5">
                  <p className="text-[10px] font-black uppercase text-[var(--theme-text)]/40 tracking-wider">Hình thức hợp đồng</p>
                  <p className="font-bold text-[var(--theme-text)]">{teachingInfo.employmentType}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
        
      </div>
    </motion.div>
  );
};

export default LecturerProfile;
