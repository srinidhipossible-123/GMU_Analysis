import React from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const FilterPanel = ({ filters, onFilterChange, onReset }) => {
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

  const riskLevelOptions = [
    { value: 'all', label: 'All Risk Levels' },
    { value: 'high', label: 'High Risk' },
    { value: 'medium', label: 'Medium Risk' },
    { value: 'low', label: 'Low Risk' }
  ];

  const sortByOptions = [
    { value: 'name', label: 'Name (A-Z)' },
    { value: 'cgpa', label: 'CGPA (High to Low)' },
    { value: 'attendance', label: 'Attendance (Low to High)' },
    { value: 'risk', label: 'Risk Level (High to Low)' }
  ];

  return (
    <div className="glass-card rounded-lg p-4 md:p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base md:text-lg font-semibold text-foreground">Filter Students</h3>
        <Button
          variant="ghost"
          onClick={onReset}
          iconName="RotateCcw"
          iconPosition="left"
          size="sm"
        >
          Reset
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Input
          type="search"
          placeholder="Search by name or roll number..."
          value={filters?.search}
          onChange={(e) => onFilterChange('search', e?.target?.value)}
        />

        <Select
          options={semesterOptions}
          value={filters?.semester}
          onChange={(value) => onFilterChange('semester', value)}
          placeholder="Select semester"
        />

        <Select
          options={riskLevelOptions}
          value={filters?.riskLevel}
          onChange={(value) => onFilterChange('riskLevel', value)}
          placeholder="Select risk level"
        />

        <Select
          options={sortByOptions}
          value={filters?.sortBy}
          onChange={(value) => onFilterChange('sortBy', value)}
          placeholder="Sort by"
        />
      </div>
    </div>
  );
};

export default FilterPanel;