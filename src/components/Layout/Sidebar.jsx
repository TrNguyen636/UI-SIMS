import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  Building2, 
  BookOpen, 
  School, 
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Check,
  Palette,
  Calendar,
  ClipboardCheck
} from 'lucide-react';
import { useTheme, themes } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
  const { currentTheme, setCurrentTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showSettings, setShowSettings] = useState(false);
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(max-width: 1023px)').matches;
    }
    return false;
  });
  const settingsRef = useRef(null);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 1023px)');
    const handleResize = () => setIsMobile(media.matches);
    handleResize();
    
    if (media.addEventListener) {
      media.addEventListener('change', handleResize);
      return () => media.removeEventListener('change', handleResize);
    } else {
      media.addListener(handleResize);
      return () => media.removeListener(handleResize);
    }
  }, []);

  const adminMenus = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Students', path: '/admin/students', icon: GraduationCap },
    { name: 'Teachers', path: '/admin/teachers', icon: Users },
    { name: 'Departments', path: '/admin/departments', icon: Building2 },
    { name: 'Subjects', path: '/admin/subjects', icon: BookOpen },
    { name: 'Class', path: '/admin/classes', icon: School },
    { name: 'Course Material', path: '/admin/materials', icon: BookOpen },
  ];

  const studentMenus = [
    { name: 'Dashboard', path: '/student/dashboard', icon: LayoutDashboard },
    { name: 'My class', path: '/student/class', icon: School },
    { name: 'Course Material', path: '/student/materials', icon: BookOpen },
    { name: 'Assignment', path: '/student/assignments', icon: GraduationCap },
    { name: 'Schedule', path: '/student/schedule', icon: Calendar },
    { name: 'Attendance', path: '/student/attendance', icon: ClipboardCheck },
  ];

  const lecturerMenus = [
    { name: 'Dashboard', path: '/lecturer/dashboard', icon: LayoutDashboard },
    { name: 'My class', path: '/lecturer/class', icon: School },
    { name: 'Course Material', path: '/lecturer/materials', icon: BookOpen },
    { name: 'Assignment', path: '/lecturer/assignments', icon: GraduationCap },
    { name: 'Schedule', path: '/lecturer/schedule', icon: Calendar },
    { name: 'Attendance', path: '/lecturer/attendance', icon: ClipboardCheck },
  ];

  const menus = user?.role === 'STUDENT' 
    ? studentMenus 
    : user?.role === 'LECTURER' 
      ? lecturerMenus 
      : adminMenus;

  const sidebarVariants = {
    expanded: { width: '256px' },
    collapsed: { width: '80px' }
  };

  const showFullSidebar = isMobile ? true : !isCollapsed;

  // Close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (settingsRef.current && !settingsRef.current.contains(event.target)) {
        setShowSettings(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <motion.aside 
      initial={false}
      animate={isMobile ? "expanded" : (isCollapsed ? "collapsed" : "expanded")}
      variants={sidebarVariants}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className={`bg-[var(--theme-sidebarBg)] border-r border-[var(--theme-border)] flex flex-col fixed left-0 top-0 h-screen z-50 shadow-none transition-all duration-300 ${
        isMobile 
          ? (isCollapsed ? 'translate-x-0' : '-translate-x-full') 
          : 'translate-x-0'
      }`}
    >
      {/* Logo Section */}
      <div className="h-20 flex items-center px-4 relative">
        <div className="flex items-center w-full overflow-hidden">
          <div className="flex-shrink-0 w-12 h-12 bg-[var(--theme-primary)] rounded-[8px] flex items-center justify-center shadow-none transition-colors duration-300">
            <GraduationCap className="text-white" size={26} strokeWidth={2.5} />
          </div>
          
          <AnimatePresence mode="wait">
            {showFullSidebar && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="ml-3 whitespace-nowrap"
              >
                <h1 className="text-xl font-bold text-[var(--theme-text)] tracking-tight">
                  SIMS <span className="text-[var(--theme-primary)]">
                    {user?.role === 'STUDENT' ? 'Student' : user?.role === 'LECTURER' ? 'Lecturer' : 'Admin'}
                  </span>
                </h1>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Toggle Button */}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-1/2 -translate-y-1/2 w-7 h-7 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-full flex items-center justify-center shadow-none text-[var(--theme-textMuted)] hover:text-[var(--theme-primary)] transition-all z-50 cursor-pointer hidden lg:flex"
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>
      
      {/* Navigation Section */}
      <nav className="flex-1 py-8 px-3 space-y-2 overflow-y-auto custom-scrollbar overflow-x-hidden">
        <AnimatePresence>
          {showFullSidebar && (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="px-4 text-[10px] font-bold text-[var(--theme-textMuted)] uppercase tracking-widest mb-4"
            >
              Main Menu
            </motion.p>
          )}
        </AnimatePresence>
        
        {menus.map((menu, index) => (
          <NavLink
            key={index}
            to={menu.path}
            className="no-underline hover:no-underline group"
          >
            {({ isActive }) => (
              <div className={`flex items-center px-4 py-3.5 rounded-[8px] transition-all duration-300 group relative no-underline hover:no-underline ${
                isActive 
                  ? 'bg-[var(--theme-hover)] text-[var(--theme-text)] font-black shadow-none ring-1 ring-[var(--theme-primary)]/10' 
                  : 'text-[var(--theme-text)]/60 hover:bg-[var(--theme-hover)]/40 hover:text-[var(--theme-text)] font-bold'
              }`}>
                <div className={`transition-transform duration-300 group-hover:scale-110 flex-shrink-0 ${isActive ? 'text-[var(--theme-primary)]' : ''}`}>
                  <menu.icon size={22} strokeWidth={isActive ? 3 : 2} />
                </div>
                
                <AnimatePresence>
                  {showFullSidebar && (
                    <motion.span 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="ml-3 text-sm whitespace-nowrap tracking-tight group-hover:no-underline"
                    >
                      {menu.name}
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Active Indicator Dot */}
                {isActive && (
                  <motion.div 
                    layoutId="activeIndicator"
                    className="absolute left-0 w-1.5 h-6 bg-[var(--theme-primary)] rounded-r-full shadow-none"
                  />
                )}

                {/* Tooltip for collapsed state */}
                {!showFullSidebar && (
                  <div className="absolute left-full ml-4 px-2 py-1 bg-gray-900 text-white text-xs rounded-[8px] opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-none">
                    {menu.name}
                  </div>
                )}
              </div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer Section (Settings & Logout) */}
      <div className="p-3 border-t border-[var(--theme-border)] space-y-1 relative" ref={settingsRef}>
        {/* Settings Button */}
        <div 
          onClick={() => setShowSettings(!showSettings)}
          className={`flex items-center px-4 py-3.5 rounded-[8px] transition-all duration-300 group relative cursor-pointer no-underline hover:no-underline ${
            showSettings 
              ? 'bg-[var(--theme-hover)] text-[var(--theme-text)] font-black' 
              : 'text-[var(--theme-text)]/60 hover:bg-[var(--theme-hover)]/40 hover:text-[var(--theme-text)] font-bold'
          }`}
        >
          <div className={`flex-shrink-0 transition-transform duration-300 ${showSettings ? 'rotate-90 text-[var(--theme-primary)]' : 'group-hover:rotate-45'}`}>
            <Settings size={22} strokeWidth={2.5} />
          </div>
          <AnimatePresence>
            {showFullSidebar && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="ml-3 text-sm whitespace-nowrap tracking-tight group-hover:no-underline"
              >
                Settings
              </motion.span>
            )}
          </AnimatePresence>
          {!showFullSidebar && (
            <div className="absolute left-full ml-4 px-2 py-1 bg-gray-900 text-white text-xs rounded-[8px] opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-none">
              Settings
            </div>
          )}
        </div>

        {/* Theme Popup */}
        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ opacity: 0, x: 20, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, y: -20, scale: 0.95 }}
              className="absolute left-full bottom-0 ml-4 w-64 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] shadow-none p-4 z-50 overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[var(--theme-border)]">
                <Palette size={18} className="text-[var(--theme-primary)]" />
                <h3 className="font-black text-[var(--theme-text)] text-sm uppercase tracking-wider">Theme Color</h3>
              </div>

              <div className="space-y-2">
                {Object.entries(themes).map(([key, theme]) => (
                  <button
                    key={key}
                    onClick={() => setCurrentTheme(key)}
                    className={`w-full flex items-center justify-between p-3 rounded-[8px] transition-all border-2 no-underline hover:no-underline ${
                      currentTheme === key 
                        ? 'bg-[var(--theme-hover)] border-[var(--theme-primary)] text-[var(--theme-text)] font-black' 
                        : 'border-transparent text-[var(--theme-text)]/60 hover:bg-[var(--theme-hover)]/30 hover:text-[var(--theme-text)] font-bold'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-5 h-5 rounded-full border-2 border-white shadow-none"
                        style={{ backgroundColor: theme.colors.primary }}
                      />
                      <span className="text-sm font-normal text-[var(--theme-text)]">{theme.name}</span>
                    </div>
                    {currentTheme === key && <Check size={16} strokeWidth={3} className="text-[var(--theme-primary)]" />}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button 
          onClick={handleLogout}
          className="flex items-center w-full px-4 py-3.5 text-[var(--theme-text)]/60 hover:text-red-500 hover:bg-red-50 rounded-[8px] transition-all duration-300 group relative font-bold no-underline hover:no-underline"
        >
          <div className="flex-shrink-0 transition-transform duration-300 group-hover:-translate-x-1">
            <LogOut size={22} strokeWidth={2.5} />
          </div>
          <AnimatePresence>
            {showFullSidebar && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="ml-3 text-sm whitespace-nowrap tracking-tight group-hover:no-underline"
              >
                Logout
              </motion.span>
            )}
          </AnimatePresence>
          {!showFullSidebar && (
            <div className="absolute left-full ml-4 px-2 py-1 bg-red-600 text-white text-xs rounded-[8px] opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-none">
              Logout
            </div>
          )}
        </button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
