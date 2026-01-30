import React from 'react';
import Icon from '../../../components/AppIcon';

const StatCard = ({ title, value, subtitle, icon, trend, trendValue, color = 'accent' }) => {
  const colorClasses = {
    accent: 'text-accent bg-accent/10 border-accent/30',
    success: 'text-success bg-success/10 border-success/30',
    warning: 'text-warning bg-warning/10 border-warning/30',
    error: 'text-error bg-error/10 border-error/30',
    secondary: 'text-secondary bg-secondary/10 border-secondary/30'
  };

  const getTrendIcon = () => {
    if (trend === 'up') return 'TrendingUp';
    if (trend === 'down') return 'TrendingDown';
    return 'Minus';
  };

  const getTrendColor = () => {
    if (trend === 'up') return 'text-success';
    if (trend === 'down') return 'text-error';
    return 'text-muted-foreground';
  };

  return (
    <div className="glass-card rounded-lg p-4 md:p-6 hover:shadow-stellar-glow transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <p className="text-xs md:text-sm text-muted-foreground mb-1">{title}</p>
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground truncate">{value}</h3>
        </div>
        <div className={`w-12 h-12 md:w-14 md:h-14 rounded-lg flex items-center justify-center ${colorClasses?.[color]} flex-shrink-0`}>
          <Icon name={icon} size={24} />
        </div>
      </div>
      <div className="flex items-center justify-between">
        {subtitle && (
          <p className="text-xs text-muted-foreground cosmic-text">{subtitle}</p>
        )}
        {trend && trendValue && (
          <div className={`flex items-center gap-1 ${getTrendColor()}`}>
            <Icon name={getTrendIcon()} size={14} />
            <span className="text-xs font-semibold">{trendValue}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;