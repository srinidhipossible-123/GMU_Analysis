import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AIInsightsPanel = ({ insights, recommendations }) => {
  const getRiskColor = (level) => {
    switch (level) {
      case 'low': return '#00FF88';
      case 'moderate': return '#FFD700';
      case 'high': return '#FF4757';
      default: return '#B8C5D6';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return 'AlertTriangle';
      case 'medium': return 'AlertCircle';
      case 'low': return 'Info';
      default: return 'HelpCircle';
    }
  };

  return (
    <div className="glass-card rounded-lg p-4 md:p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-accent/20 flex items-center justify-center animate-stellar-glow">
          <Icon name="Brain" size={20} color="var(--color-accent)" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-foreground">
            AI-Powered Insights
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground cosmic-text">
            Predictive analysis and recommendations
          </p>
        </div>
      </div>
      <div className="space-y-4 md:space-y-6">
        <div className="bg-card/50 border border-accent/30 rounded-lg p-4 md:p-6">
          <h4 className="text-base md:text-lg font-semibold text-foreground mb-3 md:mb-4 flex items-center gap-2">
            <Icon name="Target" size={18} color="var(--color-accent)" />
            Performance Prediction
          </h4>
          <div className="space-y-3">
            {insights?.predictions?.map((prediction, index) => (
              <div key={index} className="flex items-start gap-3">
                <div 
                  className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                  style={{ backgroundColor: getRiskColor(prediction?.risk) }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm md:text-base text-foreground mb-1">
                    {prediction?.metric}
                  </p>
                  <p className="text-xs md:text-sm text-muted-foreground cosmic-text">
                    {prediction?.prediction}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex-1 bg-muted rounded-full h-2">
                      <div 
                        className="h-2 rounded-full transition-all duration-500"
                        style={{ 
                          width: `${prediction?.confidence}%`,
                          backgroundColor: getRiskColor(prediction?.risk)
                        }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {prediction?.confidence}% confidence
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card/50 border border-warning/30 rounded-lg p-4 md:p-6">
          <h4 className="text-base md:text-lg font-semibold text-foreground mb-3 md:mb-4 flex items-center gap-2">
            <Icon name="Lightbulb" size={18} color="#FFD700" />
            Recommended Actions
          </h4>
          <div className="space-y-3">
            {recommendations?.map((rec, index) => (
              <div 
                key={index}
                className="flex items-start gap-3 p-3 rounded-lg bg-background/50 border border-border hover:border-accent/50 transition-all"
              >
                <div 
                  className="w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ 
                    backgroundColor: `${getRiskColor(rec?.priority)}20`,
                    borderColor: getRiskColor(rec?.priority),
                    borderWidth: '1px'
                  }}
                >
                  <Icon 
                    name={getPriorityIcon(rec?.priority)} 
                    size={16} 
                    color={getRiskColor(rec?.priority)} 
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h5 className="text-sm md:text-base font-semibold text-foreground">
                      {rec?.title}
                    </h5>
                    <span 
                      className="text-xs px-2 py-1 rounded capitalize flex-shrink-0"
                      style={{ 
                        backgroundColor: `${getRiskColor(rec?.priority)}20`,
                        color: getRiskColor(rec?.priority)
                      }}
                    >
                      {rec?.priority}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-muted-foreground cosmic-text mb-3">
                    {rec?.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="CheckCircle"
                      iconPosition="left"
                    >
                      Mark Complete
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Calendar"
                      iconPosition="left"
                    >
                      Schedule
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card/50 border border-success/30 rounded-lg p-4 md:p-6">
          <h4 className="text-base md:text-lg font-semibold text-foreground mb-3 md:mb-4 flex items-center gap-2">
            <Icon name="TrendingUp" size={18} color="#00FF88" />
            Strengths Identified
          </h4>
          <div className="flex flex-wrap gap-2">
            {insights?.strengths?.map((strength, index) => (
              <div 
                key={index}
                className="px-3 py-2 rounded-lg bg-success/10 border border-success/30 flex items-center gap-2"
              >
                <Icon name="Star" size={14} color="#00FF88" />
                <span className="text-xs md:text-sm text-foreground">{strength}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIInsightsPanel;