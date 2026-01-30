import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StudentHeader = ({ student, onBack, onExport }) => {
  const getRiskColor = (level) => {
    switch (level) {
      case 'low': return '#00FF88';
      case 'moderate': return '#FFD700';
      case 'high': return '#FF4757';
      default: return '#B8C5D6';
    }
  };

  const getRiskIcon = (level) => {
    switch (level) {
      case 'low': return 'CheckCircle';
      case 'moderate': return 'AlertCircle';
      case 'high': return 'AlertTriangle';
      default: return 'HelpCircle';
    }
  };

  return (
    <div className="glass-card rounded-lg p-4 md:p-6 lg:p-8 mb-4 md:mb-6 lg:mb-8">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 md:gap-6 mb-6 md:mb-8">
        <Button
          variant="ghost"
          iconName="ArrowLeft"
          iconPosition="left"
          onClick={onBack}
          className="self-start"
        >
          Back to Dashboard
        </Button>
        
        <div className="flex flex-wrap items-center gap-2 md:gap-3">
          <Button
            variant="outline"
            iconName="Download"
            iconPosition="left"
            onClick={onExport}
          >
            Export Profile
          </Button>
          <Button
            variant="default"
            iconName="MessageSquare"
            iconPosition="left"
          >
            Contact Student
          </Button>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
        <div className="flex-shrink-0">
          <div className="relative w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-lg overflow-hidden border-2 border-accent/30">
            <Image
              src={student?.profileImage}
              alt={student?.profileImageAlt}
              className="w-full h-full object-cover"
            />
            <div 
              className="absolute top-2 right-2 w-4 h-4 md:w-5 md:h-5 rounded-full border-2 border-card"
              style={{ backgroundColor: getRiskColor(student?.riskLevel) }}
              title={`${student?.riskLevel} risk`}
            />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4 md:mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
                {student?.name}
              </h1>
              <p className="text-sm md:text-base text-muted-foreground cosmic-text mb-3 md:mb-4">
                {student?.usn} • {student?.department}
              </p>
              <div className="flex flex-wrap items-center gap-3 md:gap-4">
                <div className="flex items-center gap-2">
                  <Icon name="Calendar" size={16} color="var(--color-accent)" />
                  <span className="text-xs md:text-sm text-muted-foreground">
                    Semester {student?.semester}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="BookOpen" size={16} color="var(--color-accent)" />
                  <span className="text-xs md:text-sm text-muted-foreground">
                    Section {student?.section}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="Mail" size={16} color="var(--color-accent)" />
                  <span className="text-xs md:text-sm text-muted-foreground">
                    {student?.email}
                  </span>
                </div>
              </div>
            </div>

            <div 
              className="flex items-center gap-2 px-4 py-2 rounded-lg border-2 self-start"
              style={{ 
                borderColor: getRiskColor(student?.riskLevel),
                backgroundColor: `${getRiskColor(student?.riskLevel)}15`
              }}
            >
              <Icon 
                name={getRiskIcon(student?.riskLevel)} 
                size={20} 
                color={getRiskColor(student?.riskLevel)} 
              />
              <span 
                className="text-sm md:text-base font-semibold capitalize"
                style={{ color: getRiskColor(student?.riskLevel) }}
              >
                {student?.riskLevel} Risk
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            <div className="bg-accent/10 rounded-lg p-3 md:p-4 border border-accent/20">
              <p className="text-xs md:text-sm text-muted-foreground cosmic-text mb-1">Current CGPA</p>
              <p className="text-xl md:text-2xl lg:text-3xl font-bold text-accent">{student?.cgpa}</p>
            </div>
            <div className="bg-success/10 rounded-lg p-3 md:p-4 border border-success/20">
              <p className="text-xs md:text-sm text-muted-foreground cosmic-text mb-1">Attendance</p>
              <p className="text-xl md:text-2xl lg:text-3xl font-bold" style={{ color: '#00FF88' }}>
                {student?.attendance}%
              </p>
            </div>
            <div className="bg-secondary/10 rounded-lg p-3 md:p-4 border border-secondary/20">
              <p className="text-xs md:text-sm text-muted-foreground cosmic-text mb-1">Assignments</p>
              <p className="text-xl md:text-2xl lg:text-3xl font-bold text-secondary-foreground">
                {student?.assignmentsCompleted}/{student?.totalAssignments}
              </p>
            </div>
            <div className="bg-warning/10 rounded-lg p-3 md:p-4 border border-warning/20">
              <p className="text-xs md:text-sm text-muted-foreground cosmic-text mb-1">Backlogs</p>
              <p className="text-xl md:text-2xl lg:text-3xl font-bold" style={{ color: '#FFD700' }}>
                {student?.backlogs}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentHeader;