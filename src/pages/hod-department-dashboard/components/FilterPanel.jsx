import React from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FilterPanel = ({ 
  selectedSemester, 
  onSemesterChange, 
  selectedYear, 
  onYearChange,
  selectedRiskLevel,
  onRiskLevelChange,
  onResetFilters,
  semesters,
  years,
  riskLevels
}) => {
  return (
    <div className="glass-card rounded-xl p-4 md:p-6">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
            <Icon name="Filter" size={20} color="var(--color-secondary)" />
          </div>
          <div>
            <h3 className="text-base md:text-lg font-semibold text-foreground">Advanced Filters</h3>
            <p className="text-xs md:text-sm text-muted-foreground cosmic-text">Refine your student analytics</p>
          </div>
        </div>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onResetFilters}
          iconName="RotateCcw"
          iconPosition="left"
        >
          Reset
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Select
          label="Academic Year"
          placeholder="Select year"
          options={years}
          value={selectedYear}
          onChange={onYearChange}
        />

        <Select
          label="Semester"
          placeholder="Select semester"
          options={semesters}
          value={selectedSemester}
          onChange={onSemesterChange}
        />

        <Select
          label="Risk Level"
          placeholder="All risk levels"
          options={riskLevels}
          value={selectedRiskLevel}
          onChange={onRiskLevelChange}
          clearable
        />
      </div>
    </div>
  );
};

export default FilterPanel;