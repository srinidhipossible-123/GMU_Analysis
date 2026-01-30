import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';


const RecentActivityList = ({ activities }) => {
  const getActivityIcon = (type) => {
    const icons = {
      upload: 'Upload',
      user: 'UserPlus',
      alert: 'AlertTriangle',
      report: 'FileText',
      system: 'Settings'
    };
    return icons?.[type] || 'Activity';
  };

  const getActivityColor = (type) => {
    const colors = {
      upload: 'var(--color-accent)',
      user: 'var(--color-success)',
      alert: 'var(--color-warning)',
      report: 'var(--color-nebula-blue)',
      system: 'var(--color-muted-foreground)'
    };
    return colors?.[type] || 'var(--color-accent)';
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const activityTime = new Date(timestamp);
    const diffMs = now - activityTime;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  };

  return (
    <div className="glass-card rounded-lg p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base md:text-lg font-semibold text-foreground">Recent Activity</h3>
        <Button variant="ghost" iconName="RefreshCw" iconPosition="left" className="text-xs md:text-sm">
          Refresh
        </Button>
      </div>
      <div className="space-y-3 md:space-y-4">
        {activities?.map((activity) => (
          <div 
            key={activity?.id}
            className="flex items-start gap-3 md:gap-4 p-3 rounded-lg hover:bg-accent/5 transition-all cursor-pointer"
          >
            <div 
              className="w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${getActivityColor(activity?.type)}20` }}
            >
              <Icon name={getActivityIcon(activity?.type)} size={18} color={getActivityColor(activity?.type)} />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-1">
                <p className="text-xs md:text-sm text-foreground font-medium line-clamp-2">{activity?.title}</p>
                <span className="text-xs text-muted-foreground cosmic-text whitespace-nowrap">
                  {formatTime(activity?.timestamp)}
                </span>
              </div>
              <p className="text-xs text-muted-foreground cosmic-text line-clamp-1">{activity?.description}</p>
              {activity?.user && (
                <div className="flex items-center gap-2 mt-2">
                  <Image 
                    src={activity?.userAvatar} 
                    alt={activity?.userAvatarAlt}
                    className="w-5 h-5 rounded-full"
                  />
                  <span className="text-xs text-muted-foreground">{activity?.user}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivityList;