import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const DepartmentPerformanceChart = ({ data }) => {
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="glass-card p-3 rounded-lg border border-accent/20">
          <p className="text-sm font-semibold text-foreground mb-2">{payload?.[0]?.payload?.department}</p>
          <p className="text-xs text-success">Students: {payload?.[0]?.value}</p>
          <p className="text-xs text-warning">At Risk: {payload?.[1]?.value}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card rounded-lg p-4 md:p-6">
      <h3 className="text-base md:text-lg font-semibold text-foreground mb-4">Department Performance Overview</h3>
      <div className="w-full h-64 md:h-80" aria-label="Department Performance Bar Chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="department" 
              stroke="var(--color-muted-foreground)"
              tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)"
              tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="circle"
            />
            <Bar 
              dataKey="totalStudents" 
              fill="var(--color-accent)" 
              name="Total Students"
              radius={[8, 8, 0, 0]}
            />
            <Bar 
              dataKey="atRisk" 
              fill="var(--color-warning)" 
              name="At Risk"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DepartmentPerformanceChart;