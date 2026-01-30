import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityFeatures = () => {
  const features = [
    {
      icon: 'Shield',
      title: 'Secure Authentication',
      description: 'JWT-based authentication with bcrypt password hashing'
    },
    {
      icon: 'Lock',
      title: 'Data Protection',
      description: 'CORS configuration and input sanitization'
    },
    {
      icon: 'Eye',
      title: 'Role-Based Access',
      description: 'Granular permissions for Admin, HOD, and Faculty'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-6 md:mt-8">
      {features?.map((feature, index) => (
        <div
          key={index}
          className="glass-card p-4 md:p-6 rounded-lg border border-accent/10 hover:border-accent/30 transition-all duration-300 group"
        >
          <div className="flex flex-col items-center text-center">
            <div className="p-3 md:p-4 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-all duration-300 mb-3 md:mb-4">
              <Icon name={feature?.icon} size={24} className="text-accent" />
            </div>
            <h3 className="text-sm md:text-base font-semibold text-foreground mb-2">
              {feature?.title}
            </h3>
            <p className="text-xs md:text-sm text-muted-foreground cosmic-text">
              {feature?.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SecurityFeatures;