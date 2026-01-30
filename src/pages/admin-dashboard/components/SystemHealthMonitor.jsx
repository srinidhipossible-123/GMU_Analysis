import React from 'react';
import Icon from '../../../components/AppIcon';

const SystemHealthMonitor = ({ metrics }) => {
  const getHealthColor = (percentage) => {
    if (percentage >= 90) return 'var(--color-success)';
    if (percentage >= 70) return 'var(--color-warning)';
    return 'var(--color-error)';
  };

  const getHealthStatus = (percentage) => {
    if (percentage >= 90) return 'Excellent';
    if (percentage >= 70) return 'Good';
    if (percentage >= 50) return 'Fair';
    return 'Critical';
  };

  return (
    <div className="glass-card rounded-lg p-4 md:p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-base md:text-lg font-semibold text-foreground">System Health</h3>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
          <span className="text-xs text-success font-semibold">Live</span>
        </div>
      </div>
      <div className="space-y-4 md:space-y-6">
        {metrics?.map((metric) => (
          <div key={metric?.id}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Icon name={metric?.icon} size={18} color={getHealthColor(metric?.value)} />
                <span className="text-xs md:text-sm text-foreground font-medium">{metric?.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs md:text-sm font-bold" style={{ color: getHealthColor(metric?.value) }}>
                  {metric?.value}%
                </span>
                <span className="text-xs text-muted-foreground cosmic-text">
                  {getHealthStatus(metric?.value)}
                </span>
              </div>
            </div>
            <div className="w-full h-2 bg-muted/20 rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full transition-all duration-500"
                style={{ 
                  width: `${metric?.value}%`,
                  backgroundColor: getHealthColor(metric?.value)
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-muted-foreground cosmic-text mb-1">Uptime</p>
            <p className="text-sm md:text-base font-bold text-success">99.98%</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground cosmic-text mb-1">Last Check</p>
            <p className="text-sm md:text-base font-bold text-foreground">2 min ago</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemHealthMonitor;