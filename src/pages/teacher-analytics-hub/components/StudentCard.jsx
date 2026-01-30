import React from 'react';
import { useNavigate } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StudentCard = ({ student }) => {
  const navigate = useNavigate();

  const getRiskColor = (level) => {
    switch (level) {
      case 'high':
        return 'text-error';
      case 'medium':
        return 'text-warning';
      case 'low':
        return 'text-success';
      default:
        return 'text-muted-foreground';
    }
  };

  const getRiskBgColor = (level) => {
    switch (level) {
      case 'high':
        return 'bg-error/10 border-error/30';
      case 'medium':
        return 'bg-warning/10 border-warning/30';
      case 'low':
        return 'bg-success/10 border-success/30';
      default:
        return 'bg-muted/10 border-border';
    }
  };

  const handleViewProfile = () => {
    navigate('/student-profile-deep-dive', { state: { studentId: student?.id } });
  };

  return (
    <div className="glass-card rounded-lg p-4 md:p-6 hover:shadow-stellar-glow transition-all duration-300">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4">
        <div className="relative flex-shrink-0">
          <Image
            src={student?.avatar}
            alt={student?.avatarAlt}
            className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-2 border-accent/30"
          />
          <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center ${getRiskBgColor(student?.riskLevel)} border-2 border-card`}>
            <Icon 
              name={student?.riskLevel === 'high' ? 'AlertTriangle' : student?.riskLevel === 'medium' ? 'AlertCircle' : 'CheckCircle'} 
              size={14} 
              className={getRiskColor(student?.riskLevel)}
            />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-base md:text-lg font-semibold text-foreground mb-1 truncate">
            {student?.name}
          </h3>
          <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Icon name="Hash" size={14} />
              {student?.rollNumber}
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1">
              <Icon name="BookOpen" size={14} />
              Sem {student?.semester}
            </span>
          </div>
        </div>

        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${getRiskBgColor(student?.riskLevel)} ${getRiskColor(student?.riskLevel)} whitespace-nowrap`}>
          {student?.riskLevel?.charAt(0)?.toUpperCase() + student?.riskLevel?.slice(1)} Risk
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-4">
        <div className="bg-accent/5 rounded-lg p-3 border border-accent/20">
          <div className="text-xs text-muted-foreground mb-1">CGPA</div>
          <div className="text-lg md:text-xl font-bold text-accent">{student?.cgpa}</div>
        </div>
        <div className="bg-accent/5 rounded-lg p-3 border border-accent/20">
          <div className="text-xs text-muted-foreground mb-1">Attendance</div>
          <div className="text-lg md:text-xl font-bold text-foreground">{student?.attendance}%</div>
        </div>
        <div className="bg-accent/5 rounded-lg p-3 border border-accent/20">
          <div className="text-xs text-muted-foreground mb-1">Assignments</div>
          <div className="text-lg md:text-xl font-bold text-foreground">{student?.assignmentsCompleted}/{student?.totalAssignments}</div>
        </div>
        <div className="bg-accent/5 rounded-lg p-3 border border-accent/20">
          <div className="text-xs text-muted-foreground mb-1">Last Active</div>
          <div className="text-xs md:text-sm font-semibold text-foreground">{student?.lastActive}</div>
        </div>
      </div>
      {student?.aiRecommendation && (
        <div className="bg-secondary/10 border border-secondary/30 rounded-lg p-3 mb-4">
          <div className="flex items-start gap-2">
            <Icon name="Sparkles" size={16} className="text-accent flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-accent mb-1">AI Recommendation</div>
              <p className="text-xs text-muted-foreground line-clamp-2">{student?.aiRecommendation}</p>
            </div>
          </div>
        </div>
      )}
      <div className="flex flex-col sm:flex-row gap-2">
        <Button
          variant="default"
          onClick={handleViewProfile}
          iconName="Eye"
          iconPosition="left"
          className="flex-1"
        >
          View Profile
        </Button>
        <Button
          variant="outline"
          iconName="MessageSquare"
          iconPosition="left"
          className="flex-1"
        >
          Contact
        </Button>
      </div>
    </div>
  );
};

export default StudentCard;