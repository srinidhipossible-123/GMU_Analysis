import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ExtracurricularActivities = ({ activities }) => {
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'sports': return 'Dumbbell';
      case 'cultural': return 'Music';
      case 'technical': return 'Code';
      case 'social': return 'Users';
      default: return 'Activity';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'sports': return '#00FF88';
      case 'cultural': return '#FFD700';
      case 'technical': return '#00D4FF';
      case 'social': return '#2D1B69';
      default: return '#B8C5D6';
    }
  };

  return (
    <div className="glass-card rounded-lg p-4 md:p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
          <Icon name="Sparkles" size={20} color="var(--color-secondary)" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-foreground">
            Extracurricular Activities
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground cosmic-text">
            Beyond academics engagement
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {activities?.map((activity, index) => (
          <div 
            key={index}
            className="bg-card/50 border border-border rounded-lg overflow-hidden hover:border-accent/50 transition-all group"
          >
            {activity?.image && (
              <div className="relative w-full h-40 md:h-48 overflow-hidden">
                <Image
                  src={activity?.image}
                  alt={activity?.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div 
                  className="absolute top-3 right-3 px-3 py-1 rounded-lg backdrop-blur-md border"
                  style={{ 
                    backgroundColor: `${getCategoryColor(activity?.category)}40`,
                    borderColor: getCategoryColor(activity?.category)
                  }}
                >
                  <span 
                    className="text-xs font-semibold capitalize"
                    style={{ color: getCategoryColor(activity?.category) }}
                  >
                    {activity?.category}
                  </span>
                </div>
              </div>
            )}
            
            <div className="p-4">
              <div className="flex items-start gap-3 mb-3">
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ 
                    backgroundColor: `${getCategoryColor(activity?.category)}20`,
                    borderColor: getCategoryColor(activity?.category),
                    borderWidth: '1px'
                  }}
                >
                  <Icon 
                    name={getCategoryIcon(activity?.category)} 
                    size={18} 
                    color={getCategoryColor(activity?.category)} 
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm md:text-base font-semibold text-foreground mb-1 line-clamp-2">
                    {activity?.title}
                  </h4>
                  <p className="text-xs text-muted-foreground cosmic-text">
                    {activity?.role} • {activity?.duration}
                  </p>
                </div>
              </div>
              
              <p className="text-xs md:text-sm text-muted-foreground cosmic-text mb-3 line-clamp-3">
                {activity?.description}
              </p>
              
              {activity?.achievements && activity?.achievements?.length > 0 && (
                <div className="space-y-2">
                  {activity?.achievements?.map((achievement, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <Icon name="Award" size={14} color="#FFD700" className="mt-0.5 flex-shrink-0" />
                      <span className="text-xs text-foreground">{achievement}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExtracurricularActivities;