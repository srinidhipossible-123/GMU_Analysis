import React from 'react';
import Icon from '../../../components/AppIcon';

const SubjectPerformanceGrid = ({ subjects }) => {
  const getGradeColor = (grade) => {
    if (grade === 'S' || grade === 'A') return '#00FF88';
    if (grade === 'B' || grade === 'C') return '#FFD700';
    return '#FF4757';
  };

  const getPerformanceIcon = (grade) => {
    if (grade === 'S' || grade === 'A') return 'TrendingUp';
    if (grade === 'B' || grade === 'C') return 'Minus';
    return 'TrendingDown';
  };

  return (
    <div className="glass-card rounded-lg p-4 md:p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
          <Icon name="BookOpen" size={20} color="var(--color-secondary)" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-foreground">
            Subject Performance
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground cosmic-text">
            Current semester detailed analysis
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        {subjects?.map((subject, index) => (
          <div 
            key={index}
            className="bg-card/50 border border-border rounded-lg p-4 hover:border-accent/50 transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <h4 className="text-sm md:text-base font-semibold text-foreground mb-1 line-clamp-2">
                  {subject?.name}
                </h4>
                <p className="text-xs text-muted-foreground cosmic-text">
                  {subject?.code}
                </p>
              </div>
              <div 
                className="flex items-center gap-1 px-3 py-1 rounded-lg ml-2 flex-shrink-0"
                style={{ 
                  backgroundColor: `${getGradeColor(subject?.grade)}20`,
                  borderColor: getGradeColor(subject?.grade),
                  borderWidth: '1px'
                }}
              >
                <Icon 
                  name={getPerformanceIcon(subject?.grade)} 
                  size={14} 
                  color={getGradeColor(subject?.grade)} 
                />
                <span 
                  className="text-sm font-bold"
                  style={{ color: getGradeColor(subject?.grade) }}
                >
                  {subject?.grade}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs md:text-sm">
                <span className="text-muted-foreground">Internal Marks</span>
                <span className="font-semibold text-foreground whitespace-nowrap">
                  {subject?.internalMarks}/50
                </span>
              </div>
              <div className="flex items-center justify-between text-xs md:text-sm">
                <span className="text-muted-foreground">Attendance</span>
                <span 
                  className="font-semibold whitespace-nowrap"
                  style={{ color: subject?.attendance >= 75 ? '#00FF88' : '#FF4757' }}
                >
                  {subject?.attendance}%
                </span>
              </div>
              <div className="flex items-center justify-between text-xs md:text-sm">
                <span className="text-muted-foreground">Assignments</span>
                <span className="font-semibold text-foreground whitespace-nowrap">
                  {subject?.assignmentsSubmitted}/{subject?.totalAssignments}
                </span>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-border">
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="h-2 rounded-full transition-all duration-500"
                  style={{ 
                    width: `${(subject?.internalMarks / 50) * 100}%`,
                    backgroundColor: getGradeColor(subject?.grade)
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubjectPerformanceGrid;