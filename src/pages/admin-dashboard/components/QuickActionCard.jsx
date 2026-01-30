import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActionCard = ({ title, description, icon, iconColor, actionLabel, actionPath, badge }) => {
  const navigate = useNavigate();

  const handleAction = () => {
    if (actionPath) {
      navigate(actionPath);
    }
  };

  return (
    <div className="glass-card rounded-lg p-4 md:p-6 hover:shadow-stellar-glow transition-all duration-300 relative overflow-hidden">
      {badge && (
        <div className="absolute top-2 right-2 md:top-4 md:right-4 bg-accent text-primary px-2 py-1 rounded-full text-xs font-semibold">
          {badge}
        </div>
      )}
      
      <div 
        className="w-12 h-12 md:w-16 md:h-16 rounded-lg flex items-center justify-center mb-4"
        style={{ backgroundColor: `${iconColor}20` }}
      >
        <Icon name={icon} size={24} color={iconColor} />
      </div>
      
      <h3 className="text-base md:text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-xs md:text-sm text-muted-foreground cosmic-text mb-4 line-clamp-2">{description}</p>
      
      <Button 
        variant="outline" 
        onClick={handleAction}
        iconName="ArrowRight"
        iconPosition="right"
        className="w-full"
      >
        {actionLabel}
      </Button>
    </div>
  );
};

export default QuickActionCard;