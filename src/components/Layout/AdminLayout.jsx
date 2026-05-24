import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const AdminLayout = () => {
  // On desktop, false means expanded, true means collapsed
  // On mobile, false means hidden, true means open overlay
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] transition-colors duration-300 overflow-x-hidden">
      {/* Mobile Drawer Overlay Backdrop */}
      {isCollapsed && (
        <div 
          onClick={() => setIsCollapsed(false)} 
          className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-[2px] z-40 transition-opacity duration-300"
        />
      )}

      {/* Sidebar Navigation */}
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      
      {/* Main Content Area */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
        isCollapsed ? 'lg:pl-20' : 'lg:pl-64'
      } pl-0`}>
        <Navbar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} /> 
        
        <main className="flex-1 p-4 sm:p-6 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;