import React from 'react';
import Icon from '../../../components/AppIcon';

const RiskLevelCard = ({ level, count, percentage, trend, color, icon }) => {
  const getTrendIcon = () => {
    if (trend > 0) return 'TrendingUp';
    if (trend < 0) return 'TrendingDown';
    return 'Minus';
  };

  const getTrendColor = () => {
    if (level === 'High Risk') return trend < 0 ? 'text-success' : 'text-error';
    if (level === 'Moderate Risk') return trend < 0 ? 'text-success' : 'text-warning';
    return trend > 0 ? 'text-error' : 'text-success';
  };

  return (
    <div className="glass-card rounded-xl p-4 md:p-6 hover:shadow-stellar-glow transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 md:w-14 md:h-14 rounded-lg flex items-center justify-center`} style={{ backgroundColor: `${color}20` }}>
          <Icon name={icon} size={24} color={color} />
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full ${getTrendColor()} bg-current/10`}>
          <Icon name={getTrendIcon()} size={14} className={getTrendColor()} />
          <span className="text-xs font-semibold">{Math.abs(trend)}%</span>
        </div>
      </div>
      
      <h3 className="text-lg md:text-xl font-bold text-foreground mb-1">{level}</h3>
      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-3xl md:text-4xl font-bold" style={{ color }}>{count}</span>
        <span className="text-sm text-muted-foreground">students</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${percentage}%`, backgroundColor: color }}
          />
        </div>
        <span className="text-xs font-semibold text-muted-foreground">{percentage}%</span>
      </div>
    </div>
  );
};

export default RiskLevelCard;