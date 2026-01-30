import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const StudentRiskTable = ({ students, title }) => {
  const navigate = useNavigate();

  const getRiskBadge = (level) => {
    const configs = {
      high: { color: '#FF4757', bg: 'rgba(255, 71, 87, 0.2)', icon: 'AlertTriangle', label: 'High Risk' },
      moderate: { color: '#FFD700', bg: 'rgba(255, 215, 0, 0.2)', icon: 'AlertCircle', label: 'Moderate' },
      low: { color: '#00FF88', bg: 'rgba(0, 255, 136, 0.2)', icon: 'CheckCircle', label: 'Low Risk' }
    };
    const config = configs?.[level] || configs?.low;
    
    return (
      <div 
        className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs md:text-sm font-semibold"
        style={{ backgroundColor: config?.bg, color: config?.color }}
      >
        <Icon name={config?.icon} size={14} color={config?.color} />
        {config?.label}
      </div>
    );
  };

  const handleViewProfile = (studentId) => {
    navigate('/student-profile-deep-dive', { state: { studentId } });
  };

  return (
    <div className="glass-card rounded-xl p-4 md:p-6">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-error/20 flex items-center justify-center">
            <Icon name="Users" size={20} color="var(--color-error)" />
          </div>
          <div>
            <h3 className="text-base md:text-lg font-semibold text-foreground">{title}</h3>
            <p className="text-xs md:text-sm text-muted-foreground cosmic-text">Students requiring attention</p>
          </div>
        </div>
        <Button 
          variant="outline" 
          size="sm"
          iconName="Download"
          iconPosition="left"
        >
          Export
        </Button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-2 md:px-4 text-xs md:text-sm font-semibold text-muted-foreground">Student</th>
              <th className="text-left py-3 px-2 md:px-4 text-xs md:text-sm font-semibold text-muted-foreground">USN</th>
              <th className="text-left py-3 px-2 md:px-4 text-xs md:text-sm font-semibold text-muted-foreground">CGPA</th>
              <th className="text-left py-3 px-2 md:px-4 text-xs md:text-sm font-semibold text-muted-foreground">Attendance</th>
              <th className="text-left py-3 px-2 md:px-4 text-xs md:text-sm font-semibold text-muted-foreground">Risk Level</th>
              <th className="text-left py-3 px-2 md:px-4 text-xs md:text-sm font-semibold text-muted-foreground">Action</th>
            </tr>
          </thead>
          <tbody>
            {students?.map((student) => (
              <tr key={student?.id} className="border-b border-border/50 hover:bg-accent/5 transition-colors">
                <td className="py-3 px-2 md:px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden flex-shrink-0">
                      <Image 
                        src={student?.avatar} 
                        alt={student?.avatarAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-xs md:text-sm text-foreground font-medium whitespace-nowrap">{student?.name}</span>
                  </div>
                </td>
                <td className="py-3 px-2 md:px-4">
                  <span className="text-xs md:text-sm text-muted-foreground whitespace-nowrap">{student?.usn}</span>
                </td>
                <td className="py-3 px-2 md:px-4">
                  <span className="text-xs md:text-sm text-foreground font-semibold whitespace-nowrap">{student?.cgpa}</span>
                </td>
                <td className="py-3 px-2 md:px-4">
                  <span className="text-xs md:text-sm text-foreground whitespace-nowrap">{student?.attendance}%</span>
                </td>
                <td className="py-3 px-2 md:px-4">
                  {getRiskBadge(student?.riskLevel)}
                </td>
                <td className="py-3 px-2 md:px-4">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleViewProfile(student?.id)}
                    iconName="Eye"
                    iconPosition="left"
                  >
                    View
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentRiskTable;