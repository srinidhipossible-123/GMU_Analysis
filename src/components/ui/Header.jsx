import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Input from './Input';

const Header = ({ isCollapsed = false, userName = 'User', userRole = 'User', onLogout }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleSearch = (e) => {
    e?.preventDefault();
    if (searchQuery?.trim()) {
      console.log('Searching for:', searchQuery);
    }
  };

  const handleLogout = async () => {
    try {
      await onLogout?.();
    } finally {
      navigate('/login-portal');
    }
  };

  const handleProfileClick = () => {
    console.log('Navigate to profile');
  };

  const handleSettingsClick = () => {
    console.log('Navigate to settings');
  };

  const notifications = [
    { id: 1, type: 'warning', message: '5 students at high risk', time: '2 min ago' },
    { id: 2, type: 'success', message: 'Department report generated', time: '15 min ago' },
    { id: 3, type: 'info', message: 'New AI insights available', time: '1 hour ago' }
  ];

  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications?.length;

  return (
    <header className={`header ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <div className="header-content">
        <div className="header-search">
          <form onSubmit={handleSearch}>
            <Input
              type="search"
              placeholder="Search students, departments, or analytics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              className="w-full"
            />
          </form>
        </div>

        <div className="header-actions">
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="header-action-btn"
              title="Notifications"
            >
              <Icon name="Bell" size={20} />
              {unreadCount > 0 && (
                <span className="header-badge">{unreadCount}</span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-12 w-80 bg-card border border-border rounded-lg shadow-cosmic p-4 z-50">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-foreground">Notifications</h3>
                  <button
                    onClick={() => setShowNotifications(false)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <Icon name="X" size={16} />
                  </button>
                </div>
                <div className="space-y-3">
                  {notifications?.map((notif) => (
                    <div
                      key={notif?.id}
                      className="p-3 rounded-lg bg-accent/5 border border-accent/20 hover:bg-accent/10 cursor-pointer transition-all"
                    >
                      <p className="text-sm text-foreground mb-1">{notif?.message}</p>
                      <p className="text-xs text-muted-foreground cosmic-text">{notif?.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button className="header-action-btn" title="Help & Documentation">
            <Icon name="HelpCircle" size={20} />
          </button>

          <button className="header-action-btn" title="Settings">
            <Icon name="Settings" size={20} />
          </button>

          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="header-user"
            >
              <div className="header-user-avatar">
                {userName?.charAt(0)?.toUpperCase()}
              </div>
              <div className="header-user-info hidden md:flex">
                <span className="header-user-name">{userName}</span>
                <span className="header-user-role">{userRole}</span>
              </div>
              <Icon name="ChevronDown" size={16} className="text-muted-foreground" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 top-14 w-56 bg-card border border-border rounded-lg shadow-cosmic p-2 z-50">
                <button
                  onClick={handleProfileClick}
                  className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-accent/10 text-left transition-all"
                >
                  <Icon name="User" size={18} />
                  <span className="text-sm text-foreground">Profile</span>
                </button>
                <button
                  onClick={handleSettingsClick}
                  className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-accent/10 text-left transition-all"
                >
                  <Icon name="Settings" size={18} />
                  <span className="text-sm text-foreground">Settings</span>
                </button>
                <div className="h-px bg-border my-2" />
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-error/10 text-left transition-all"
                >
                  <Icon name="LogOut" size={18} className="text-error" />
                  <span className="text-sm text-error">Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;