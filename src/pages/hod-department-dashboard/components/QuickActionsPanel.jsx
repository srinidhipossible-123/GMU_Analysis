import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const QuickActionsPanel = ({ departmentName }) => {
  const navigate = useNavigate();

  const actions = [
    {
      label: 'AI Risk Assessment',
      icon: 'Brain',
      variant: 'default',
      onClick: () => navigate('/ai-risk-assessment-center')
    },
    {
      label: 'Generate Report',
      icon: 'FileText',
      variant: 'outline',
      onClick: () => console.log('Generate report')
    },
    {
      label: 'View All Students',
      icon: 'Users',
      variant: 'secondary',
      onClick: () => console.log('View all students')
    },
    {
      label: 'Teacher Analytics',
      icon: 'GraduationCap',
      variant: 'outline',
      onClick: () => navigate('/teacher-analytics-hub')
    }
  ];

  return (
    <div className="glass-card rounded-xl p-4 md:p-6">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-accent/20 flex items-center justify-center">
          <Icon name="Zap" size={20} color="var(--color-accent)" />
        </div>
        <div>
          <h3 className="text-base md:text-lg font-semibold text-foreground">Quick Actions</h3>
          <p className="text-xs md:text-sm text-muted-foreground cosmic-text">Frequently used tools for {departmentName}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {actions?.map((action, index) => (
          <Button
            key={index}
            variant={action?.variant}
            onClick={action?.onClick}
            iconName={action?.icon}
            iconPosition="left"
            fullWidth
          >
            {action?.label}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickActionsPanel;