import React from 'react';
import Layout from '../../components/ui/Layout';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import StatsCard from './components/StatsCars';
import DepartmentPerformanceChart from './components/DepartmentPerformanceChart';
import RecentActivityList from './components/RecentActivityList';
import SystemHealthMonitor from './components/SystemHealthMonitor';
import TeacherManagementTable from './components/TeacherManagementTable';

const AdminDashboard = () => {
  const overviewStats = [
    {
      id: 1,
      title: 'Total Faculties (UG + PG)',
      value: '7',
      change: '',
      changeType: 'positive',
      trend: 'GM University level',
      icon: 'Users',
      iconColor: 'var(--color-accent)',
    },
    {
      id: 2,
      title: 'UG Programmes (All Faculties)',
      value: '45',
      change: '',
      changeType: 'positive',
      trend: 'FET, FCIT, FBAS, FCM, GMSL',
      icon: 'Layers3',
      iconColor: 'var(--color-nebula-blue)',
    },
    {
      id: 3,
      title: 'PG Faculties',
      value: 'FET, FCIT, FBAS, FCM, GMSAS, GMBS',
      change: '',
      changeType: 'positive',
      trend: 'Hierarchy aligned with GMU structure',
      icon: 'School',
      iconColor: 'var(--color-warning)',
    },
    {
      id: 4,
      title: 'Current Academic Focus',
      value: 'UG Programmes',
      change: '',
      changeType: 'positive',
      trend: 'VC / Pro-VC snapshot',
      icon: 'Target',
      iconColor: 'var(--color-success)',
    },
  ];

  const departmentPerformance = [
    // UG faculties
    { department: 'FET (UG)', totalStudents: 16, atRisk: 2 },
    { department: 'FCIT (UG)', totalStudents: 4, atRisk: 1 },
    { department: 'FBAS (UG)', totalStudents: 11, atRisk: 1 },
    { department: 'FCM (UG)', totalStudents: 11, atRisk: 1 },
    { department: 'GMSL (UG)', totalStudents: 3, atRisk: 0 },
    // PG faculties
    { department: 'FET (PG)', totalStudents: 6, atRisk: 1 },
    { department: 'FCIT (PG)', totalStudents: 5, atRisk: 1 },
    { department: 'FBAS (PG)', totalStudents: 8, atRisk: 1 },
    { department: 'FCM (PG)', totalStudents: 7, atRisk: 1 },
    { department: 'GMSAS (PG)', totalStudents: 4, atRisk: 0 },
    { department: 'GMBS (PG)', totalStudents: 5, atRisk: 0 },
  ];

  const ugFacultySummary = [
    { code: 'FET', label: 'Faculty of Engineering & Technology', programmes: 16 },
    { code: 'FCIT', label: 'Faculty of Computing & IT', programmes: 4 },
    { code: 'FBAS', label: 'Faculty of Basic & Applied Sciences', programmes: 11 },
    { code: 'FCM', label: 'Faculty of Commerce & Management', programmes: 11 },
    { code: 'GMSL', label: 'GM School of Law', programmes: 3 },
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'upload',
      title: 'Semester 5 internal marks uploaded for CSE department',
      description: 'Internal assessment scores have been synchronized with the analytics system.',
      timestamp: new Date().toISOString(),
    },
    {
      id: 2,
      type: 'alert',
      title: 'High-risk alert generated for 27 students',
      description: 'AI model detected critical risk patterns based on attendance and performance.',
      timestamp: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
    },
    {
      id: 3,
      type: 'user',
      title: 'New HOD account created for Robotics department',
      description: 'Access granted with department-level analytics permissions.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 4,
      type: 'report',
      title: 'Monthly risk analysis report generated',
      description: 'Comprehensive PDF shared with management and HODs.',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    },
  ];

  const systemHealthMetrics = [
    { id: 1, label: 'Analytics Engine Uptime', value: 99, icon: 'Cpu' },
    { id: 2, label: 'Data Pipeline Health', value: 96, icon: 'Database' },
    { id: 3, label: 'API Response Time', value: 92, icon: 'Activity' },
    { id: 4, label: 'Student Portal Availability', value: 98, icon: 'Globe2' },
  ];

  const teachers = [
    {
      id: 1,
      name: 'Dr. Anil Kumar',
      email: 'anil.kumar@gmu.edu',
      department: 'CSE',
      studentCount: 186,
      status: 'active',
      avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_10977c15f-1763295924025.png',
      avatarAlt: 'Professional headshot of Indian male faculty with glasses wearing formal shirt',
    },
    {
      id: 2,
      name: 'Prof. Priya Nair',
      email: 'priya.nair@gmu.edu',
      department: 'ISE',
      studentCount: 164,
      status: 'active',
      avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_1e835542f-1763297671952.png',
      avatarAlt: 'Professional headshot of Indian female faculty with short hair wearing blazer',
    },
    {
      id: 3,
      name: 'Dr. Rohan Mehta',
      email: 'rohan.mehta@gmu.edu',
      department: 'ECE',
      studentCount: 142,
      status: 'active',
      avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_1ab1ab82e-1763292906040.png',
      avatarAlt: 'Professional headshot of Indian male faculty with beard wearing suit',
    },
    {
      id: 4,
      name: 'Prof. Sneha Kulkarni',
      email: 'sneha.kulkarni@gmu.edu',
      department: 'ME',
      studentCount: 128,
      status: 'active',
      avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_18e23b0ba-1763300956208.png',
      avatarAlt: 'Professional headshot of Indian female faculty with long hair wearing saree',
    },
  ];

  const handleGenerateReport = () => {
    console.log('Generating consolidated institute-level report');
  };

  const handleSyncNow = () => {
    console.log('Triggering data sync with ERP and LMS systems');
  };

  const handleAddTeacher = () => {
    console.log('Opening add teacher flow');
  };

  const handleEditTeacher = (teacher) => {
    console.log('Editing teacher', teacher);
  };

  const handleDeleteTeacher = (teacher) => {
    console.log('Deleting teacher', teacher);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
              VC / Pro-VC University Dashboard
            </h1>
            <p className="text-sm md:text-base text-muted-foreground cosmic-text">
              GM University hierarchy overview across UG & PG faculties, aligned with your VC / Pro-VC role.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              iconName="RefreshCw"
              onClick={handleSyncNow}
            >
              Sync Data
            </Button>
            <Button
              variant="default"
              size="sm"
              iconName="FileText"
              onClick={handleGenerateReport}
            >
              Export Report
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
          {overviewStats.map((stat) => (
            <StatsCard
              key={stat.id}
              title={stat.title}
              value={stat.value}
              change={stat.change}
              changeType={stat.changeType}
              trend={stat.trend}
              icon={stat.icon}
              iconColor={stat.iconColor}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6">
          <div className="xl:col-span-2">
            <DepartmentPerformanceChart data={departmentPerformance} />
          </div>
          <div className="xl:col-span-1">
            <SystemHealthMonitor metrics={systemHealthMetrics} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          <div className="lg:col-span-2">
            <TeacherManagementTable
              teachers={teachers}
              onAdd={handleAddTeacher}
              onEdit={handleEditTeacher}
              onDelete={handleDeleteTeacher}
            />
          </div>
          <div className="lg:col-span-1">
            <RecentActivityList activities={recentActivities} />
          </div>
        </div>

        <div className="glass-card rounded-xl p-4 md:p-6">
          <h3 className="text-base md:text-lg font-semibold text-foreground mb-4">
            UG Faculties – Programme Count (Current Scope)
          </h3>
          <div className="space-y-3">
            {ugFacultySummary.map((fac) => (
              <div
                key={fac.code}
                className="flex items-center justify-between border border-border/60 rounded-lg px-3 py-2 md:px-4 md:py-3"
              >
                <div>
                  <p className="text-sm md:text-base font-semibold text-foreground">
                    {fac.code}
                  </p>
                  <p className="text-xs md:text-sm text-muted-foreground cosmic-text">
                    {fac.label}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xl md:text-2xl font-bold text-accent">
                    {fac.programmes}
                  </p>
                  <p className="text-xs text-muted-foreground cosmic-text">UG Programmes</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-xl p-4 md:p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
              <Icon name="Sparkles" size={24} color="var(--color-accent)" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base md:text-lg font-bold text-foreground mb-2">
                AI Governance Insights
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                The analytics engine has identified a consistent improvement in risk reduction across departments
                where early interventions are deployed within the first four weeks of the semester. Departments
                with structured mentoring programs show a 32% lower probability of students entering the high-risk
                category by mid-semester.
              </p>
              <div className="flex flex-wrap gap-2">
                <div className="px-3 py-1.5 rounded-full bg-success/10 border border-success/20">
                  <span className="text-xs font-semibold text-success">Intervention Success: 81%</span>
                </div>
                <div className="px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20">
                  <span className="text-xs font-semibold text-accent">Coverage: 92% of students</span>
                </div>
                <div className="px-3 py-1.5 rounded-full bg-warning/10 border border-warning/20">
                  <span className="text-xs font-semibold text-warning">Data Freshness: &lt; 15 min</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;

