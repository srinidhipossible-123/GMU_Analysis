import React from 'react';
import Icon from '../../../components/AppIcon';

const DepartmentComparisonCard = ({ departments }) => {
  const getPerformanceColor = (score) => {
    if (score >= 8.5) return '#00FF88';
    if (score >= 7.0) return '#00D4FF';
    if (score >= 6.0) return '#FFD700';
    return '#FF4757';
  };

  return (
    <div className="glass-card rounded-xl p-4 md:p-6">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
          <Icon name="GitCompare" size={20} color="var(--color-secondary)" />
        </div>
        <div>
          <h3 className="text-base md:text-lg font-semibold text-foreground">Department Comparison</h3>
          <p className="text-xs md:text-sm text-muted-foreground cosmic-text">Cross-departmental performance analysis</p>
        </div>
      </div>
      <div className="space-y-4">
        {departments?.map((dept, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs md:text-sm text-foreground font-medium">{dept?.name}</span>
              <span className="text-xs md:text-sm text-accent font-bold">{dept?.avgCGPA}</span>
            </div>
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full transition-all duration-500"
                style={{ 
                  width: `${(dept?.avgCGPA / 10) * 100}%`,
                  backgroundColor: getPerformanceColor(dept?.avgCGPA)
                }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{dept?.totalStudents} students</span>
              <span>{dept?.passRate}% pass rate</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DepartmentComparisonCard;