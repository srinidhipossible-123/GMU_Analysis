import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const StudentRiskTable = ({ students, onViewProfile, onGenerateReport }) => {
  const getRiskBadge = (level) => {
    const configs = {
      'High': { color: '#FF4757', bg: 'rgba(255, 71, 87, 0.1)', icon: 'AlertTriangle' },
      'Moderate': { color: '#FFD700', bg: 'rgba(255, 215, 0, 0.1)', icon: 'AlertCircle' },
      'Low': { color: '#00FF88', bg: 'rgba(0, 255, 136, 0.1)', icon: 'CheckCircle' }
    };
    const config = configs?.[level];
    
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ backgroundColor: config?.bg }}>
        <Icon name={config?.icon} size={14} color={config?.color} />
        <span className="text-xs font-semibold" style={{ color: config?.color }}>{level}</span>
      </div>
    );
  };

  return (
    <div className="glass-card rounded-xl overflow-hidden">
      <div className="p-4 md:p-6 border-b border-border">
        <h3 className="text-lg md:text-xl font-bold text-foreground">At-Risk Students</h3>
        <p className="text-sm text-muted-foreground mt-1">Students requiring immediate attention</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-accent/5 border-b border-border">
            <tr>
              <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Student</th>
              <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">Department</th>
              <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Risk Level</th>
              <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden lg:table-cell">Risk Score</th>
              <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden lg:table-cell">Primary Factor</th>
              <th className="px-4 md:px-6 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {students?.map((student) => (
              <tr key={student?.id} className="hover:bg-accent/5 transition-colors">
                <td className="px-4 md:px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Image 
                      src={student?.avatar} 
                      alt={student?.avatarAlt}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground truncate">{student?.name}</p>
                      <p className="text-xs text-muted-foreground">{student?.usn}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 md:px-6 py-4 hidden md:table-cell">
                  <span className="text-sm text-foreground">{student?.department}</span>
                </td>
                <td className="px-4 md:px-6 py-4">
                  {getRiskBadge(student?.riskLevel)}
                </td>
                <td className="px-4 md:px-6 py-4 hidden lg:table-cell">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 max-w-[100px] h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full"
                        style={{ 
                          width: `${student?.riskScore}%`,
                          backgroundColor: student?.riskLevel === 'High' ? '#FF4757' : student?.riskLevel === 'Moderate' ? '#FFD700' : '#00FF88'
                        }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-foreground whitespace-nowrap">{student?.riskScore}%</span>
                  </div>
                </td>
                <td className="px-4 md:px-6 py-4 hidden lg:table-cell">
                  <span className="text-sm text-muted-foreground">{student?.primaryFactor}</span>
                </td>
                <td className="px-4 md:px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Eye"
                      onClick={() => onViewProfile(student?.id)}
                      className="hidden md:flex"
                    >
                      View
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      iconName="Eye"
                      onClick={() => onViewProfile(student?.id)}
                      className="md:hidden"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentRiskTable;