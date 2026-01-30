import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InterventionRecommendations = ({ recommendations = [], onImplement }) => {
  if (!Array.isArray(recommendations) || recommendations.length === 0) {
    return null;
  }

  const getPriorityColor = (priority) => {
    const value = priority?.toLowerCase?.() || '';
    if (value === 'critical') return 'text-error bg-error/10 border-error/30';
    if (value === 'high') return 'text-warning bg-warning/10 border-warning/30';
    return 'text-accent bg-accent/10 border-accent/30';
  };

  const getPriorityIcon = (priority) => {
    const value = priority?.toLowerCase?.() || '';
    if (value === 'critical') return 'AlertOctagon';
    if (value === 'high') return 'AlertTriangle';
    return 'AlertCircle';
  };

  return (
    <div className="glass-card rounded-xl p-4 md:p-6 space-y-4">
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
            <Icon name="Stethoscope" size={20} color="var(--color-secondary)" />
          </div>
          <div>
            <h3 className="text-base md:text-lg font-semibold text-foreground">
              Intervention Recommendations
            </h3>
            <p className="text-xs md:text-sm text-muted-foreground cosmic-text">
              AI-assisted action plan for at-risk students
            </p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 text-xs text-muted-foreground">
          <Icon name="Sparkles" size={16} />
          <span>Prioritized by AI risk model</span>
        </div>
      </div>

      <div className="space-y-3">
        {recommendations.map((item) => (
          <div
            key={item?.id}
            className="rounded-lg border border-border/60 bg-background/60 p-3 md:p-4 flex flex-col md:flex-row md:items-start gap-3 md:gap-4"
          >
            <div className="flex items-start gap-3 flex-1">
              <div className="mt-1">
                <div className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] font-semibold uppercase tracking-wide ${getPriorityColor(item?.priority)}`}>
                  <Icon
                    name={getPriorityIcon(item?.priority)}
                    size={12}
                    className="mr-1"
                  />
                  <span>{item?.priority || 'Medium'}</span>
                </div>
              </div>
              <div className="space-y-1">
                <h4 className="text-sm md:text-base font-semibold text-foreground">
                  {item?.title}
                </h4>
                <p className="text-xs md:text-sm text-muted-foreground">
                  {item?.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-1 text-[11px] md:text-xs text-muted-foreground">
                  {item?.affectedStudents != null && (
                    <span className="px-2 py-1 rounded-full bg-accent/5">
                      <Icon name="Users" size={12} className="mr-1" />
                      {item.affectedStudents} students
                    </span>
                  )}
                  {item?.successRate != null && (
                    <span className="px-2 py-1 rounded-full bg-success/5">
                      <Icon name="TrendingUp" size={12} className="mr-1" />
                      Est. success: {item.successRate}%
                    </span>
                  )}
                  {item?.timeline && (
                    <span className="px-2 py-1 rounded-full bg-secondary/5">
                      <Icon name="Clock" size={12} className="mr-1" />
                      Timeline: {item.timeline}
                    </span>
                  )}
                  {item?.assignedTo && (
                    <span className="px-2 py-1 rounded-full bg-secondary/5">
                      <Icon name="UserCircle2" size={12} className="mr-1" />
                      Owner: {item.assignedTo}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex md:flex-col items-stretch md:items-end gap-2 md:gap-2">
              <Button
                size="sm"
                variant="success"
                iconName="PlayCircle"
                onClick={() => onImplement?.(item?.id)}
              >
                Implement
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InterventionRecommendations;
