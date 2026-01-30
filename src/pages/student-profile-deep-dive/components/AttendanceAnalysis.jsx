import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const AttendanceAnalysis = ({ data, overall }) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-accent/30 rounded-lg p-3 shadow-cosmic">
          <p className="text-sm font-semibold text-foreground mb-2">{label}</p>
          <p className="text-xs text-muted-foreground">
            <span style={{ color: payload?.[0]?.fill }}>Attendance: </span>
            <span className="font-semibold">{payload?.[0]?.value}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const getBarColor = (value) => {
    if (value >= 85) return '#00FF88';
    if (value >= 75) return '#FFD700';
    return '#FF4757';
  };

  return (
    <div className="glass-card rounded-lg p-4 md:p-6 lg:p-8">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-success/20 flex items-center justify-center">
            <Icon name="Calendar" size={20} color="#00FF88" />
          </div>
          <div>
            <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-foreground">
              Attendance Analysis
            </h3>
            <p className="text-xs md:text-sm text-muted-foreground cosmic-text">
              Subject-wise attendance tracking
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs md:text-sm text-muted-foreground cosmic-text">Overall</p>
          <p 
            className="text-2xl md:text-3xl lg:text-4xl font-bold"
            style={{ color: getBarColor(overall) }}
          >
            {overall}%
          </p>
        </div>
      </div>
      <div className="w-full h-64 md:h-80 lg:h-96 mb-4 md:mb-6" aria-label="Attendance Bar Chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 212, 255, 0.1)" />
            <XAxis 
              dataKey="subject" 
              stroke="var(--color-muted-foreground)"
              style={{ fontSize: '11px' }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)"
              style={{ fontSize: '12px' }}
              domain={[0, 100]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="percentage" radius={[8, 8, 0, 0]}>
              {data?.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(entry?.percentage)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
        <div className="bg-success/10 border border-success/30 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="CheckCircle" size={16} color="#00FF88" />
            <p className="text-xs md:text-sm text-muted-foreground cosmic-text">Excellent (&gt;85%)</p>
          </div>
          <p className="text-xl md:text-2xl font-bold" style={{ color: '#00FF88' }}>
            {data?.filter(d => d?.percentage >= 85)?.length} subjects
          </p>
        </div>
        <div className="bg-warning/10 border border-warning/30 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="AlertCircle" size={16} color="#FFD700" />
            <p className="text-xs md:text-sm text-muted-foreground cosmic-text">Moderate (75-85%)</p>
          </div>
          <p className="text-xl md:text-2xl font-bold" style={{ color: '#FFD700' }}>
            {data?.filter(d => d?.percentage >= 75 && d?.percentage < 85)?.length} subjects
          </p>
        </div>
        <div className="bg-error/10 border border-error/30 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="AlertTriangle" size={16} color="#FF4757" />
            <p className="text-xs md:text-sm text-muted-foreground cosmic-text">Critical (&lt;75%)</p>
          </div>
          <p className="text-xl md:text-2xl font-bold" style={{ color: '#FF4757' }}>
            {data?.filter(d => d?.percentage < 75)?.length} subjects
          </p>
        </div>
      </div>
    </div>
  );
};

export default AttendanceAnalysis;