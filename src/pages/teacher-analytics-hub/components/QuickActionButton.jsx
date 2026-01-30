import React from 'react';
import Icon from '../../../components/AppIcon';

const QuickActionButton = ({ icon, label, onClick, color = 'accent' }) => {
  const colorClasses = {
    accent: 'bg-accent/10 border-accent/30 hover:bg-accent/20 text-accent',
    success: 'bg-success/10 border-success/30 hover:bg-success/20 text-success',
    warning: 'bg-warning/10 border-warning/30 hover:bg-warning/20 text-warning',
    error: 'bg-error/10 border-error/30 hover:bg-error/20 text-error',
    secondary: 'bg-secondary/10 border-secondary/30 hover:bg-secondary/20 text-secondary'
  };

  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center gap-2 p-4 rounded-lg border transition-all duration-300 hover:shadow-stellar-glow ${colorClasses?.[color]}`}
    >
      <Icon name={icon} size={24} />
      <span className="text-xs font-semibold text-center">{label}</span>
    </button>
  );
};

export default QuickActionButton;