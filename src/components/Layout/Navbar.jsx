import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, ChevronDown, User, LogOut, Menu, X, GraduationCap } from 'lucide-react';

const Navbar = ({ isCollapsed, setIsCollapsed }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="h-20 bg-[var(--theme-sidebarBg)]/80 backdrop-blur-md border-b border-[var(--theme-border)] flex items-center justify-between px-6 md:px-8 sticky top-0 z-40 transition-all duration-300">
      

      
      {/* Search & Mobile Toggle */}
      <div className="flex items-center gap-4 flex-1">
        {/* Hamburger Menu on Mobile/Tablet */}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="lg:hidden p-2 text-[var(--theme-text)]/60 hover:text-[var(--theme-primary)] hover:bg-[var(--theme-hover)] rounded-[8px] transition-all"
        >
          <Menu size={22} />
        </button>

        {/* Search Bar - Desktop View */}
        <div className="hidden md:flex relative w-full max-w-md group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/30 group-focus-within:text-[var(--theme-primary)] transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search students, courses..." 
            className="w-full pl-12 pr-4 py-2.5 bg-[var(--theme-hover)]/30 border border-transparent focus:bg-[var(--theme-sidebarBg)] focus:border-[var(--theme-primary)]/30 focus:ring-4 focus:ring-[var(--theme-primary)]/5 rounded-[8px] outline-none transition-all text-sm font-bold text-[var(--theme-text)]"
          />
        </div>

        {/* Search Icon Button - Mobile View (Closed state) */}
        {!isSearchExpanded && (
          <button 
            onClick={() => setIsSearchExpanded(true)}
            className="md:hidden p-2 text-[var(--theme-text)]/60 hover:text-[var(--theme-primary)] hover:bg-[var(--theme-hover)] rounded-[8px] transition-all"
          >
            <Search size={22} />
          </button>
        )}

        {/* Search Input Expanded - Mobile View */}
        {isSearchExpanded && (
          <div className="absolute inset-x-0 top-0 h-20 bg-[var(--theme-sidebarBg)] px-4 flex items-center gap-2 md:hidden animate-in fade-in slide-in-from-top-4 duration-200 z-50">
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--theme-text)]/30" size={18} />
              <input 
                autoFocus
                type="text" 
                placeholder="Search..." 
                className="w-full pl-12 pr-4 py-2.5 bg-[var(--theme-hover)]/30 border border-transparent focus:bg-[var(--theme-sidebarBg)] rounded-[8px] outline-none text-sm font-bold text-[var(--theme-text)]"
              />
            </div>
            <button 
              onClick={() => setIsSearchExpanded(false)}
              className="p-2.5 bg-[var(--theme-hover)]/40 hover:bg-[var(--theme-hover)] text-[var(--theme-text)]/60 hover:text-black rounded-[8px] transition-all"
            >
              <X size={20} />
            </button>
          </div>
        )}
      </div>
      
      {/* Right Icons */}
      <div className="flex items-center gap-3 sm:gap-6">
        <button className="relative p-2.5 text-[var(--theme-text)]/50 hover:text-[var(--theme-primary)] hover:bg-[var(--theme-primary)]/5 rounded-[8px] transition-all group">
          <Bell size={20} />
          <span className="absolute top-2 right-2 bg-red-500 border-2 border-[var(--theme-sidebarBg)] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse shadow-none">3</span>
        </button>

        <div className="h-8 w-[1px] bg-[var(--theme-border)] mx-1 sm:mx-2"></div>

        <div className="relative">
          <div 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 sm:gap-4 group cursor-pointer"
          >
            <div className="text-right hidden sm:block">
              <p className="text-sm font-black text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] transition-colors leading-none mb-1">{user?.name || 'Admin User'}</p>
              <p className="text-[10px] text-[var(--theme-text)]/40 font-black uppercase tracking-widest">{user?.role || 'Administrator'}</p>
            </div>
            <div className="relative">
              <div className="w-10 h-10 sm:w-11 sm:h-11 bg-gradient-to-tr from-[var(--theme-primary)] to-[var(--theme-primaryDark)] rounded-[8px] p-[2px] shadow-none transition-all duration-500">
                <div className="w-full h-full bg-[var(--theme-sidebarBg)] rounded-[6px] flex items-center justify-center text-[var(--theme-primary)] font-black text-lg overflow-hidden">
                  {user?.image ? (
                    <img src={user.image} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    user?.name?.[0] || 'A'
                  )}
                </div>
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-[var(--theme-sidebarBg)] rounded-full shadow-none"></div>
            </div>
            <ChevronDown size={14} className={`text-[var(--theme-text)]/30 group-hover:text-[var(--theme-primary)] transition-transform duration-300 hidden sm:block ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </div>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <>
              {/* Overlay transparent backdrop to close dropdown on click outside */}
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setIsDropdownOpen(false)}
              />
              
              <div className="absolute right-0 mt-2.5 w-52 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] py-1.5 shadow-xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="px-4 py-2 border-b border-[var(--theme-border)]">
                  <p className="text-xs font-bold text-[var(--theme-text)]/40 uppercase tracking-wider">Tài khoản</p>
                  <p className="text-xs font-black text-[var(--theme-text)] truncate mt-0.5">{user?.name}</p>
                </div>
                
                {/* Information Page Option for Student and Lecturer */}
                {(user?.role === 'STUDENT' || user?.role === 'LECTURER') && (
                  <button
                    onClick={() => {
                      setIsDropdownOpen(false);
                      navigate(user.role === 'STUDENT' ? '/student/profile' : '/lecturer/profile');
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-bold text-[var(--theme-text)]/75 hover:text-[var(--theme-primary)] hover:bg-[var(--theme-hover)]/30 flex items-center gap-2.5 transition-all"
                  >
                    <User size={14} className="text-[var(--theme-text)]/40" />
                    <span>Thông tin cá nhân</span>
                  </button>
                )}

                <button
                  onClick={() => {
                    setIsDropdownOpen(false);
                    handleLogout();
                  }}
                  className="w-full text-left px-4 py-2 text-xs font-bold text-red-500 hover:bg-red-50/50 flex items-center gap-2.5 transition-all"
                >
                  <LogOut size={14} className="text-red-400" />
                  <span>Đăng xuất</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;