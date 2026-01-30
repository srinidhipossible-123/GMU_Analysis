import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const TeacherManagementTable = ({ teachers, onEdit, onDelete, onAdd }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('all');

  const filteredTeachers = teachers?.filter(teacher => {
    const matchesSearch = teacher?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         teacher?.email?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    const matchesDepartment = filterDepartment === 'all' || teacher?.department === filterDepartment;
    return matchesSearch && matchesDepartment;
  });

  const departments = ['all', ...new Set(teachers.map(t => t.department))];

  return (
    <div className="glass-card rounded-lg p-4 md:p-6">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
        <h3 className="text-base md:text-lg font-semibold text-foreground">Teacher Management</h3>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
          <Input
            type="search"
            placeholder="Search teachers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            className="w-full sm:w-64"
          />
          <select
            value={filterDepartment}
            onChange={(e) => setFilterDepartment(e?.target?.value)}
            className="px-4 py-2 rounded-lg bg-input border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          >
            {departments?.map(dept => (
              <option key={dept} value={dept}>
                {dept === 'all' ? 'All Departments' : dept}
              </option>
            ))}
          </select>
          <Button variant="default" iconName="UserPlus" iconPosition="left" onClick={onAdd}>
            Add Teacher
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-xs md:text-sm font-semibold text-muted-foreground">Teacher</th>
              <th className="text-left py-3 px-4 text-xs md:text-sm font-semibold text-muted-foreground hidden md:table-cell">Department</th>
              <th className="text-left py-3 px-4 text-xs md:text-sm font-semibold text-muted-foreground hidden lg:table-cell">Students</th>
              <th className="text-left py-3 px-4 text-xs md:text-sm font-semibold text-muted-foreground hidden lg:table-cell">Status</th>
              <th className="text-right py-3 px-4 text-xs md:text-sm font-semibold text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTeachers?.map((teacher) => (
              <tr key={teacher?.id} className="border-b border-border/50 hover:bg-accent/5 transition-all">
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <Image 
                      src={teacher?.avatar} 
                      alt={teacher?.avatarAlt}
                      className="w-8 h-8 md:w-10 md:h-10 rounded-full flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs md:text-sm font-medium text-foreground line-clamp-1">{teacher?.name}</p>
                      <p className="text-xs text-muted-foreground cosmic-text line-clamp-1">{teacher?.email}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4 hidden md:table-cell">
                  <span className="text-xs md:text-sm text-foreground">{teacher?.department}</span>
                </td>
                <td className="py-3 px-4 hidden lg:table-cell">
                  <span className="text-xs md:text-sm text-foreground font-semibold">{teacher?.studentCount}</span>
                </td>
                <td className="py-3 px-4 hidden lg:table-cell">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    teacher?.status === 'active' ? 'bg-success/20 text-success' : 'bg-muted/20 text-muted-foreground'
                  }`}>
                    {teacher?.status}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEdit(teacher)}
                      className="p-2 rounded-lg hover:bg-accent/10 transition-all"
                      title="Edit teacher"
                    >
                      <Icon name="Edit" size={16} color="var(--color-accent)" />
                    </button>
                    <button
                      onClick={() => onDelete(teacher)}
                      className="p-2 rounded-lg hover:bg-error/10 transition-all"
                      title="Delete teacher"
                    >
                      <Icon name="Trash2" size={16} color="var(--color-error)" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredTeachers?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Users" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4 opacity-50" />
          <p className="text-sm text-muted-foreground">No teachers found</p>
        </div>
      )}
    </div>
  );
};

export default TeacherManagementTable;