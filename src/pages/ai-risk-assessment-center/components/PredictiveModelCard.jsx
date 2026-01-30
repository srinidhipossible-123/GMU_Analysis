import React from 'react';
import Icon from '../../../components/AppIcon';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const PredictiveModelCard = ({ modelData, accuracy, lastUpdated }) => {
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="glass-card p-3 rounded-lg border border-accent/20">
          <p className="text-xs text-muted-foreground mb-1">{payload?.[0]?.payload?.month}</p>
          <p className="text-sm font-semibold text-foreground">Predicted Risk: {payload?.[0]?.value}%</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card rounded-xl p-4 md:p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg md:text-xl font-bold text-foreground mb-1">Predictive Risk Model</h3>
          <p className="text-sm text-muted-foreground">6-month risk projection</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10">
          <Icon name="TrendingUp" size={14} color="var(--color-success)" />
          <span className="text-xs font-semibold text-success">{accuracy}% Accuracy</span>
        </div>
      </div>

      <div className="w-full h-48 md:h-64 mb-4" aria-label="Predictive Risk Model Line Chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={modelData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="month" 
              stroke="#B8C5D6" 
              tick={{ fill: '#B8C5D6', fontSize: 11 }}
            />
            <YAxis 
              stroke="#B8C5D6" 
              tick={{ fill: '#B8C5D6', fontSize: 11 }}
              domain={[0, 100]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey="riskScore" 
              stroke="#00D4FF" 
              strokeWidth={3}
              dot={{ fill: '#00D4FF', r: 4 }}
              activeDot={{ r: 6, fill: '#00D4FF' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center gap-2">
          <Icon name="RefreshCw" size={14} color="var(--color-muted-foreground)" />
          <span className="text-xs text-muted-foreground">Last updated: {lastUpdated}</span>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="Database" size={14} color="var(--color-accent)" />
          <span className="text-xs text-accent font-semibold">Live Data</span>
        </div>
      </div>
    </div>
  );
};

export default PredictiveModelCard;