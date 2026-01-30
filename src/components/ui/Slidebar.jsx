import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import { useAuth } from '../../contexts/AuthContext';

const Sidebar = ({ isCollapsed = false, onToggleCollapse, isMobileOpen = false }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { role } = useAuth();

  const navigationItems = [
    {
      path: '/dashboard/vc',
      label: 'VC Dashboard',
      icon: 'LayoutDashboard',
      description: 'System-wide analytics and control center',
      allowedRoles: ['vc']
    },
    {
      path: '/dashboard/provc',
      label: 'Pro-VC Dashboard',
      icon: 'LayoutDashboard',
      description: 'PG-level and strategic overview',
      allowedRoles: ['provc']
    },
    {
      path: '/dashboard/dean',
      label: 'Dean Dashboard',
      icon: 'Building2',
      description: 'School-level insights and department comparison',
      allowedRoles: ['dean']
    },
    {
      path: '/dashboard/director',
      label: 'Director Dashboard',
      icon: 'Building2',
      description: 'Operational view for school director',
      allowedRoles: ['director']
    },
    {
      path: '/dashboard/hod',
      label: 'HOD Dashboard',
      icon: 'Building2',
      description: 'Department-level insights and management',
      allowedRoles: ['hod']
    },
    {
      path: '/dashboard/faculty',
      label: 'Class Teacher Dashboard',
      icon: 'GraduationCap',
      description: 'Faculty-specific student performance data',
      allowedRoles: ['faculty']
    },
    {
      path: '/student-profile-deep-dive',
      label: 'Student Profiles',
      icon: 'Users',
      description: 'Individual student analysis and tracking',
      allowedRoles: ['teacher']
    },
    {
      path: '/ai-risk-assessment-center',
      label: 'AI Risk Center',
      icon: 'AlertTriangle',
      description: 'Predictive analytics and intervention tools',
      allowedRoles: ['teacher']
    }
  ];

  const visibleNavigationItems = navigationItems.filter((item) => {
    if (!item.allowedRoles) return true;
    if (!role) return false;
    return item.allowedRoles.includes(role);
  });

  const handleNavigation = (path) => {
    navigate(path);
  };

  const isActive = (path) => {
    return location?.pathname === path;
  };

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${isMobileOpen ? 'mobile-open' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <Icon name="Rocket" size={24} color="var(--color-accent)" />
        </div>
        <span className="sidebar-logo-text">GMU Analytics</span>
      </div>
      <nav className="sidebar-nav">
        {visibleNavigationItems?.map((item) => (
          <button
            key={item?.path}
            onClick={() => handleNavigation(item?.path)}
            className={`sidebar-nav-item ${isActive(item?.path) ? 'active' : ''}`}
            title={isCollapsed ? item?.label : item?.description}
          >
            <Icon name={item?.icon} size={20} />
            <span>{item?.label}</span>
          </button>
        ))}
      </nav>
      <div className="absolute bottom-4 left-0 right-0 px-4">
        <button
          onClick={onToggleCollapse}
          className="sidebar-nav-item w-full hidden lg:flex"
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <Icon name={isCollapsed ? 'ChevronRight' : 'ChevronLeft'} size={20} />
          <span>Collapse</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;