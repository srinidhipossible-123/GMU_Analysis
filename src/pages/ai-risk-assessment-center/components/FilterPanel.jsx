import React from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const FilterPanel = ({ filters, onFilterChange, onApplyFilters, onResetFilters }) => {
  const departmentOptions = [
    { value: 'all', label: 'All Departments' },
    { value: 'cse', label: 'Computer Science & Engineering' },
    { value: 'cse-ds-iot', label: 'CSE - Data Science & IoT' },
    { value: 'cse-aiml', label: 'CSE - AI & ML' },
    { value: 'me', label: 'Mechanical Engineering' },
    { value: 'civil', label: 'Civil Engineering' },
    { value: 'ece', label: 'Electronics & Communication' },
    { value: 'eee', label: 'Electrical & Electronics' },
    { value: 'ise', label: 'Information Science' }
  ];

  const riskLevelOptions = [
    { value: 'all', label: 'All Risk Levels' },
    { value: 'high', label: 'High Risk' },
    { value: 'moderate', label: 'Moderate Risk' },
    { value: 'low', label: 'Low Risk' }
  ];

  const semesterOptions = [
    { value: 'all', label: 'All Semesters' },
    { value: '1', label: 'Semester 1' },
    { value: '2', label: 'Semester 2' },
    { value: '3', label: 'Semester 3' },
    { value: '4', label: 'Semester 4' },
    { value: '5', label: 'Semester 5' },
    { value: '6', label: 'Semester 6' },
    { value: '7', label: 'Semester 7' },
    { value: '8', label: 'Semester 8' }
  ];

  const riskFactorOptions = [
    { value: 'all', label: 'All Risk Factors' },
    { value: 'attendance', label: 'Low Attendance' },
    { value: 'academic', label: 'Academic Performance' },
    { value: 'engagement', label: 'Low Engagement' },
    { value: 'assignments', label: 'Assignment Submission' },
    { value: 'behavior', label: 'Behavioral Issues' }
  ];

  return (
    <div className="glass-card rounded-xl p-4 md:p-6">
      <h3 className="text-lg md:text-xl font-bold text-foreground mb-4">Filter Students</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Select
          label="Department"
          options={departmentOptions}
          value={filters?.department}
          onChange={(value) => onFilterChange('department', value)}
        />
        
        <Select
          label="Risk Level"
          options={riskLevelOptions}
          value={filters?.riskLevel}
          onChange={(value) => onFilterChange('riskLevel', value)}
        />
        
        <Select
          label="Semester"
          options={semesterOptions}
          value={filters?.semester}
          onChange={(value) => onFilterChange('semester', value)}
        />
        
        <Select
          label="Primary Risk Factor"
          options={riskFactorOptions}
          value={filters?.riskFactor}
          onChange={(value) => onFilterChange('riskFactor', value)}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <Input
          type="number"
          label="Min Risk Score (%)"
          placeholder="0"
          value={filters?.minRiskScore}
          onChange={(e) => onFilterChange('minRiskScore', e?.target?.value)}
          min="0"
          max="100"
        />
        
        <Input
          type="number"
          label="Max Risk Score (%)"
          placeholder="100"
          value={filters?.maxRiskScore}
          onChange={(e) => onFilterChange('maxRiskScore', e?.target?.value)}
          min="0"
          max="100"
        />
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="default"
          iconName="Filter"
          onClick={onApplyFilters}
          className="flex-1"
        >
          Apply Filters
        </Button>
        <Button
          variant="outline"
          iconName="RotateCcw"
          onClick={onResetFilters}
          className="flex-1"
        >
          Reset Filters
        </Button>
      </div>
    </div>
  );
};

export default FilterPanel;