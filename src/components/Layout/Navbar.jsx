import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, ChevronDown, User, LogOut, Menu, X, GraduationCap } from 'lucide-react';

const Navbar = ({ isCollapsed, setIsCollapsed }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="h-20 bg-[var(--theme-sidebarBg)]/80 backdrop-blur-md border-b border-[var(--theme-border)] flex items-center justify-between px-6 md:px-8 sticky top-0 z-40 transition-all duration-300">
      
      {/* Centered Logo Brand Mark */}
      {!isSearchExpanded && (
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 pointer-events-none animate-in fade-in duration-300">
          <div className="w-9 h-9 bg-gradient-to-tr from-[var(--theme-primary)] to-[var(--theme-primaryDark)] rounded-[8px] flex items-center justify-center text-white shadow-none flex-shrink-0">
            <GraduationCap size={18} strokeWidth={2.5} />
          </div>
          <span className="text-base sm:text-lg font-black tracking-tight text-[var(--theme-text)] hidden xs:inline-block">
            SIMS <span className="text-[var(--theme-primary)] font-black">{user?.role === 'STUDENT' ? 'Student' : 'Admin'}</span>
          </span>
        </div>
      )}
      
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

        <div className="flex items-center gap-2 sm:gap-4 group cursor-pointer">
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
          <ChevronDown size={14} className="text-[var(--theme-text)]/30 group-hover:text-[var(--theme-primary)] transition-transform group-hover:rotate-180 duration-300 hidden sm:block" />
        </div>
      </div>
    </header>
  );
};

export default Navbar;