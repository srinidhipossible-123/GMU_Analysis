import React, { useState, useEffect } from 'react';
import Sidebar from './Slidebar';
import Header from './Header';
import MobileMenuButton from './MobileMenuButton';
import { useAuth } from '../../contexts/AuthContext';

const Layout = ({ children }) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { userProfile, role, signOut } = useAuth();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleToggleSidebar = () => {
    if (isMobile) {
      setIsMobileMenuOpen(!isMobileMenuOpen);
    } else {
      setIsSidebarCollapsed(!isSidebarCollapsed);
    }
  };

  const handleCloseMobileMenu = () => {
    if (isMobile) {
      setIsMobileMenuOpen(false);
    }
  };

  const roleLabel =
    role === 'admin' ? 'System Administrator'
    : role === 'hod' ? 'Department Head'
    : role === 'teacher' ? 'Faculty Member'
    : 'User';

  return (
    <div className="min-h-screen bg-background cosmic-bg">
      <MobileMenuButton 
        isOpen={isMobileMenuOpen} 
        onClick={handleToggleSidebar}
      />

      <Sidebar 
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={handleToggleSidebar}
        isMobileOpen={isMobileMenuOpen}
      />

      <Header 
        isCollapsed={isSidebarCollapsed}
        userName={userProfile?.name || userProfile?.email || 'User'}
        userRole={roleLabel}
        onLogout={signOut}
      />

      {isMobileMenuOpen && (
        <div 
          className="mobile-overlay active"
          onClick={handleCloseMobileMenu}
        />
      )}

      <main className={`main-content ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;