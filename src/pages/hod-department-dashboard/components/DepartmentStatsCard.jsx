import React from 'react';
import Icon from '../../../components/AppIcon';

const DepartmentStatsCard = ({ title, value, change, icon, iconColor, trend }) => {
  const isPositive = trend === 'up';
  const trendColor = isPositive ? 'text-success' : 'text-error';
  const trendIcon = isPositive ? 'TrendingUp' : 'TrendingDown';

  return (
    <div className="glass-card rounded-xl p-4 md:p-6 hover:shadow-stellar-glow transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 md:w-14 md:h-14 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${iconColor}20` }}>
          <Icon name={icon} size={24} color={iconColor} />
        </div>
        {change && (
          <div className={`flex items-center gap-1 ${trendColor}`}>
            <Icon name={trendIcon} size={16} />
            <span className="text-xs md:text-sm font-semibold">{change}</span>
          </div>
        )}
      </div>
      
      <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">{value}</h3>
      <p className="text-xs md:text-sm text-muted-foreground cosmic-text">{title}</p>
    </div>
  );
};

export default DepartmentStatsCard;