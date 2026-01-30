import React from 'react';
import Icon from '../../../components/AppIcon';

const AcademicMilestones = ({ milestones }) => {
  const getMilestoneIcon = (type) => {
    switch (type) {
      case 'achievement': return 'Award';
      case 'exam': return 'FileText';
      case 'project': return 'Briefcase';
      case 'certification': return 'Certificate';
      default: return 'Star';
    }
  };

  const getMilestoneColor = (type) => {
    switch (type) {
      case 'achievement': return '#00FF88';
      case 'exam': return '#00D4FF';
      case 'project': return '#FFD700';
      case 'certification': return '#2D1B69';
      default: return '#B8C5D6';
    }
  };

  return (
    <div className="glass-card rounded-lg p-4 md:p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-warning/20 flex items-center justify-center">
          <Icon name="Trophy" size={20} color="#FFD700" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-foreground">
            Academic Milestones
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground cosmic-text">
            Key achievements and progress markers
          </p>
        </div>
      </div>
      <div className="relative">
        <div className="absolute left-4 md:left-6 top-0 bottom-0 w-0.5 bg-accent/30" />
        
        <div className="space-y-4 md:space-y-6">
          {milestones?.map((milestone, index) => (
            <div key={index} className="relative pl-12 md:pl-16">
              <div 
                className="absolute left-0 w-8 h-8 md:w-12 md:h-12 rounded-lg flex items-center justify-center border-2"
                style={{ 
                  backgroundColor: `${getMilestoneColor(milestone?.type)}20`,
                  borderColor: getMilestoneColor(milestone?.type)
                }}
              >
                <Icon 
                  name={getMilestoneIcon(milestone?.type)} 
                  size={16} 
                  color={getMilestoneColor(milestone?.type)} 
                />
              </div>
              
              <div className="bg-card/50 border border-border rounded-lg p-4 hover:border-accent/50 transition-all">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 mb-2">
                  <h4 className="text-sm md:text-base font-semibold text-foreground">
                    {milestone?.title}
                  </h4>
                  <span className="text-xs text-muted-foreground cosmic-text whitespace-nowrap">
                    {milestone?.date}
                  </span>
                </div>
                <p className="text-xs md:text-sm text-muted-foreground cosmic-text mb-3">
                  {milestone?.description}
                </p>
                {milestone?.details && (
                  <div className="flex flex-wrap gap-2">
                    {milestone?.details?.map((detail, idx) => (
                      <span 
                        key={idx}
                        className="text-xs px-2 py-1 rounded-lg bg-accent/10 text-accent border border-accent/30"
                      >
                        {detail}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AcademicMilestones;