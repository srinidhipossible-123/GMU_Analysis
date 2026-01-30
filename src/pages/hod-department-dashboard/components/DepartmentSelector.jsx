import React from 'react';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const DepartmentSelector = ({ selectedDepartment, onDepartmentChange, departments }) => {
  return (
    <div className="glass-card rounded-xl p-4 md:p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-accent/20 flex items-center justify-center">
          <Icon name="Building2" size={20} color="var(--color-accent)" />
        </div>
        <div>
          <h3 className="text-base md:text-lg font-semibold text-foreground">Department Selection</h3>
          <p className="text-xs md:text-sm text-muted-foreground cosmic-text">Choose your department to view analytics</p>
        </div>
      </div>
      
      <Select
        label="Select Department"
        placeholder="Choose a department"
        options={departments}
        value={selectedDepartment}
        onChange={onDepartmentChange}
        searchable
        required
      />
    </div>
  );
};

export default DepartmentSelector;