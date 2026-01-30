import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const TrendAnalysisChart = ({ data, title, description }) => {
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="glass-card p-3 rounded-lg border border-accent/20">
          <p className="text-sm text-foreground font-semibold mb-2">{payload?.[0]?.payload?.semester}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-xs text-muted-foreground">
              {entry?.name}: <span className="text-accent font-semibold">{entry?.value}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card rounded-xl p-4 md:p-6">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
          <Icon name="TrendingUp" size={20} color="var(--color-secondary)" />
        </div>
        <div>
          <h3 className="text-base md:text-lg font-semibold text-foreground">{title}</h3>
          <p className="text-xs md:text-sm text-muted-foreground cosmic-text">{description}</p>
        </div>
      </div>

      <div className="w-full h-64 md:h-80" aria-label={title}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="semester" 
              stroke="var(--color-muted-foreground)" 
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)" 
              style={{ fontSize: '12px' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ fontSize: '12px', color: 'var(--color-muted-foreground)' }}
            />
            <Line 
              type="monotone" 
              dataKey="avgCGPA" 
              stroke="#00D4FF" 
              strokeWidth={3}
              dot={{ fill: '#00D4FF', r: 4 }}
              activeDot={{ r: 6 }}
              name="Average CGPA"
            />
            <Line 
              type="monotone" 
              dataKey="passRate" 
              stroke="#00FF88" 
              strokeWidth={3}
              dot={{ fill: '#00FF88', r: 4 }}
              activeDot={{ r: 6 }}
              name="Pass Rate %"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TrendAnalysisChart;