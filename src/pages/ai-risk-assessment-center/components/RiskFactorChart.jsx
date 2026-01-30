import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const RiskFactorChart = ({ data }) => {
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="glass-card p-3 rounded-lg border border-accent/20">
          <p className="text-sm font-semibold text-foreground mb-2">{payload?.[0]?.payload?.factor}</p>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FF4757' }} />
              <span className="text-xs text-muted-foreground">High: {payload?.[0]?.value}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FFD700' }} />
              <span className="text-xs text-muted-foreground">Moderate: {payload?.[1]?.value}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#00FF88' }} />
              <span className="text-xs text-muted-foreground">Low: {payload?.[2]?.value}</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card rounded-xl p-4 md:p-6">
      <h3 className="text-lg md:text-xl font-bold text-foreground mb-4">Risk Factors Distribution</h3>
      <div className="w-full h-64 md:h-80" aria-label="Risk Factors Distribution Bar Chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="factor" 
              stroke="#B8C5D6" 
              tick={{ fill: '#B8C5D6', fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis stroke="#B8C5D6" tick={{ fill: '#B8C5D6', fontSize: 12 }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="circle"
            />
            <Bar dataKey="high" fill="#FF4757" name="High Risk" radius={[8, 8, 0, 0]} />
            <Bar dataKey="moderate" fill="#FFD700" name="Moderate Risk" radius={[8, 8, 0, 0]} />
            <Bar dataKey="low" fill="#00FF88" name="Low Risk" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RiskFactorChart;