import React from 'react';
import Icon from '../../../components/AppIcon';

const RecentActivity = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'assignment':
        return 'FileText';
      case 'attendance':
        return 'Calendar';
      case 'grade':
        return 'Award';
      case 'message':
        return 'MessageSquare';
      default:
        return 'Activity';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'assignment':
        return 'text-accent bg-accent/10 border-accent/30';
      case 'attendance':
        return 'text-warning bg-warning/10 border-warning/30';
      case 'grade':
        return 'text-success bg-success/10 border-success/30';
      case 'message':
        return 'text-secondary bg-secondary/10 border-secondary/30';
      default:
        return 'text-muted-foreground bg-muted/10 border-border';
    }
  };

  return (
    <div className="glass-card rounded-lg p-4 md:p-6">
      <h3 className="text-base md:text-lg font-semibold text-foreground mb-4">Recent Activity</h3>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {activities?.map((activity) => (
          <div key={activity?.id} className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getActivityColor(activity?.type)} flex-shrink-0`}>
              <Icon name={getActivityIcon(activity?.type)} size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground mb-1">{activity?.description}</p>
              <p className="text-xs text-muted-foreground cosmic-text">{activity?.timestamp}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;