import React from 'react';
import Icon from '../../../components/AppIcon';

const InterventionHistory = ({ interventions }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return '#00FF88';
      case 'in-progress': return '#FFD700';
      case 'pending': return '#00D4FF';
      case 'cancelled': return '#FF4757';
      default: return '#B8C5D6';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return 'CheckCircle';
      case 'in-progress': return 'Clock';
      case 'pending': return 'AlertCircle';
      case 'cancelled': return 'XCircle';
      default: return 'HelpCircle';
    }
  };

  const getOutcomeIcon = (outcome) => {
    if (outcome === 'positive') return 'TrendingUp';
    if (outcome === 'neutral') return 'Minus';
    return 'TrendingDown';
  };

  return (
    <div className="glass-card rounded-lg p-4 md:p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-accent/20 flex items-center justify-center">
          <Icon name="History" size={20} color="var(--color-accent)" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-foreground">
            Intervention History
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground cosmic-text">
            Support actions and outcomes tracking
          </p>
        </div>
      </div>
      <div className="space-y-3 md:space-y-4">
        {interventions?.map((intervention, index) => (
          <div 
            key={index}
            className="bg-card/50 border border-border rounded-lg p-4 hover:border-accent/50 transition-all"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 mb-3">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ 
                    backgroundColor: `${getStatusColor(intervention?.status)}20`,
                    borderColor: getStatusColor(intervention?.status),
                    borderWidth: '1px'
                  }}
                >
                  <Icon 
                    name={getStatusIcon(intervention?.status)} 
                    size={18} 
                    color={getStatusColor(intervention?.status)} 
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm md:text-base font-semibold text-foreground mb-1">
                    {intervention?.title}
                  </h4>
                  <p className="text-xs text-muted-foreground cosmic-text">
                    Initiated by {intervention?.initiatedBy} • {intervention?.date}
                  </p>
                </div>
              </div>
              <span 
                className="text-xs px-3 py-1 rounded-lg capitalize self-start flex-shrink-0"
                style={{ 
                  backgroundColor: `${getStatusColor(intervention?.status)}20`,
                  color: getStatusColor(intervention?.status),
                  borderColor: getStatusColor(intervention?.status),
                  borderWidth: '1px'
                }}
              >
                {intervention?.status}
              </span>
            </div>

            <p className="text-xs md:text-sm text-muted-foreground cosmic-text mb-3 pl-0 md:pl-13">
              {intervention?.description}
            </p>

            {intervention?.actions && intervention?.actions?.length > 0 && (
              <div className="pl-0 md:pl-13 mb-3">
                <p className="text-xs font-semibold text-foreground mb-2">Actions Taken:</p>
                <ul className="space-y-1">
                  {intervention?.actions?.map((action, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <Icon name="ChevronRight" size={12} className="mt-0.5 flex-shrink-0" color="var(--color-accent)" />
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {intervention?.outcome && (
              <div 
                className="pl-0 md:pl-13 pt-3 border-t border-border flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <Icon 
                    name={getOutcomeIcon(intervention?.outcome?.type)} 
                    size={16} 
                    color={getStatusColor(intervention?.outcome?.type === 'positive' ? 'completed' : intervention?.outcome?.type === 'neutral' ? 'in-progress' : 'cancelled')} 
                  />
                  <span className="text-xs md:text-sm font-semibold text-foreground">
                    Outcome: {intervention?.outcome?.description}
                  </span>
                </div>
                {intervention?.outcome?.improvement && (
                  <span 
                    className="text-xs px-2 py-1 rounded"
                    style={{ 
                      backgroundColor: '#00FF8820',
                      color: '#00FF88'
                    }}
                  >
                    +{intervention?.outcome?.improvement}
                  </span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default InterventionHistory;