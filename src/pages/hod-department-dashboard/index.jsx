import React, { useState, useEffect } from 'react';
import Layout from '../../components/ui/Layout';
import DepartmentSelector from './components/DepartmentSelector';
import FilterPanel from './components/FilterPanel';
import DepartmentStatsCard from './components/DepartmentStatsCard';
import PerformanceChart from './components/PerformanceChart';
import TrendAnalysisChart from './components/TrendAnalysisChart';
import StudentRiskTable from './components/StudentRiskTable';
import DepartmentComparisonCard from './components/DepartmentComparisionCard';
import QuickActionsPanel from './components/QuickActionsPanel';
import Icon from '../../components/AppIcon';
import { useAuth } from '../../contexts/AuthContext';

const HODDepartmentDashboard = () => {
  const { user } = useAuth();
  const [selectedDepartment, setSelectedDepartment] = useState('cse');
  const [selectedSemester, setSelectedSemester] = useState('');
  const [selectedYear, setSelectedYear] = useState('2025-26');
  const [selectedRiskLevel, setSelectedRiskLevel] = useState('');

  // Auto-select department for HODs
  useEffect(() => {
    if (user?.role === 'hod' && user?.department) {
      setSelectedDepartment(user.department.toLowerCase());
    }
  }, [user]);

  const departments = [
  { value: 'cse', label: 'Computer Science & Engineering (CSE)' },
  { value: 'cse-ds-iot', label: 'CSE - Data Science & IoT' },
  { value: 'cse-aiml', label: 'CSE - AI & Machine Learning' },
  { value: 'me', label: 'Mechanical Engineering (ME)' },
  { value: 'civil', label: 'Civil Engineering' },
  { value: 'ece', label: 'Electronics & Communication (ECE)' },
  { value: 'eee', label: 'Electrical & Electronics (EEE)' },
  { value: 'ise', label: 'Information Science & Engineering (ISE)' },
  { value: 'cse-cloud', label: 'CSE - Cloud Computing' },
  { value: 'cse-it', label: 'CSE - Information Technology' },
  { value: 'cse-bs', label: 'CSE - Business Systems' },
  { value: 'cse-cyber', label: 'CSE - Cyber Security' },
  { value: 'robotics', label: 'Robotics & Automation' },
  { value: 'biotech', label: 'Biotechnology' }];


  const semesters = [
  { value: '1', label: 'Semester 1' },
  { value: '2', label: 'Semester 2' },
  { value: '3', label: 'Semester 3' },
  { value: '4', label: 'Semester 4' },
  { value: '5', label: 'Semester 5' },
  { value: '6', label: 'Semester 6' },
  { value: '7', label: 'Semester 7' },
  { value: '8', label: 'Semester 8' }];


  const years = [
  { value: '2025-26', label: '2025-26' },
  { value: '2024-25', label: '2024-25' },
  { value: '2023-24', label: '2023-24' },
  { value: '2022-23', label: '2022-23' }];


  const riskLevels = [
  { value: 'high', label: '🔴 High Risk' },
  { value: 'moderate', label: '🟡 Moderate Risk' },
  { value: 'low', label: '🟢 Low Risk' }];


  const departmentStats = {
    totalStudents: 342,
    avgCGPA: 7.85,
    passRate: 92.4,
    atRiskStudents: 28
  };

  const performanceData = [
  { name: 'Sem 1', excellent: 45, good: 78, average: 32, poor: 8 },
  { name: 'Sem 2', excellent: 52, good: 82, average: 28, poor: 6 },
  { name: 'Sem 3', excellent: 58, good: 85, average: 25, poor: 5 },
  { name: 'Sem 4', excellent: 62, good: 88, average: 22, poor: 4 },
  { name: 'Sem 5', excellent: 68, good: 92, average: 18, poor: 3 },
  { name: 'Sem 6', excellent: 72, good: 95, average: 15, poor: 2 }];


  const trendData = [
  { semester: 'Sem 1', avgCGPA: 7.2, passRate: 88 },
  { semester: 'Sem 2', avgCGPA: 7.4, passRate: 89 },
  { semester: 'Sem 3', avgCGPA: 7.6, passRate: 90 },
  { semester: 'Sem 4', avgCGPA: 7.7, passRate: 91 },
  { semester: 'Sem 5', avgCGPA: 7.8, passRate: 92 },
  { semester: 'Sem 6', avgCGPA: 7.85, passRate: 92.4 }];


  const atRiskStudents = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    usn: '1GM21CS045',
    cgpa: 5.8,
    attendance: 68,
    riskLevel: 'high',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_10977c15f-1763295924025.png",
    avatarAlt: 'Professional headshot of young Indian male student with short black hair wearing blue shirt'
  },
  {
    id: 2,
    name: 'Priya Sharma',
    usn: '1GM21CS067',
    cgpa: 6.2,
    attendance: 72,
    riskLevel: 'moderate',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_17591a98c-1763295472530.png",
    avatarAlt: 'Professional headshot of young Indian female student with long black hair wearing white top'
  },
  {
    id: 3,
    name: 'Amit Patel',
    usn: '1GM21CS089',
    cgpa: 5.5,
    attendance: 65,
    riskLevel: 'high',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1ab1ab82e-1763292906040.png",
    avatarAlt: 'Professional headshot of young Indian male student with glasses and formal attire'
  },
  {
    id: 4,
    name: 'Sneha Reddy',
    usn: '1GM21CS102',
    cgpa: 6.5,
    attendance: 75,
    riskLevel: 'moderate',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e835542f-1763297671952.png",
    avatarAlt: 'Professional headshot of young Indian female student with shoulder-length hair wearing formal blazer'
  },
  {
    id: 5,
    name: 'Vikram Singh',
    usn: '1GM21CS124',
    cgpa: 5.2,
    attendance: 62,
    riskLevel: 'high',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_10977c15f-1763295924025.png",
    avatarAlt: 'Professional headshot of young Indian male student with short hair wearing casual shirt'
  }];


  const comparisonData = [
  { name: 'Computer Science & Engineering', avgCGPA: 7.85, totalStudents: 342, passRate: 92.4 },
  { name: 'CSE - AI & Machine Learning', avgCGPA: 8.12, totalStudents: 156, passRate: 94.2 },
  { name: 'Information Science & Engineering', avgCGPA: 7.68, totalStudents: 298, passRate: 91.1 },
  { name: 'Electronics & Communication', avgCGPA: 7.42, totalStudents: 276, passRate: 89.8 },
  { name: 'Mechanical Engineering', avgCGPA: 7.25, totalStudents: 312, passRate: 88.5 }];


  const handleResetFilters = () => {
    setSelectedSemester('');
    setSelectedYear('2025-26');
    setSelectedRiskLevel('');
  };

  const getDepartmentName = () => {
    const dept = departments?.find((d) => d?.value === selectedDepartment);
    return dept ? dept?.label : 'Department';
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
              Department Analytics Dashboard
            </h1>
            <p className="text-sm md:text-base text-muted-foreground cosmic-text">
              Comprehensive student performance insights for {getDepartmentName()}
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
            <Icon name="Calendar" size={16} />
            <span>Last updated: 27/01/2026 09:07 AM</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          <div className="lg:col-span-2">
            <DepartmentSelector
              selectedDepartment={selectedDepartment}
              onDepartmentChange={setSelectedDepartment}
              departments={departments} />

          </div>
          <div className="lg:col-span-1">
            <QuickActionsPanel departmentName={getDepartmentName()} />
          </div>
        </div>

        <FilterPanel
          selectedSemester={selectedSemester}
          onSemesterChange={setSelectedSemester}
          selectedYear={selectedYear}
          onYearChange={setSelectedYear}
          selectedRiskLevel={selectedRiskLevel}
          onRiskLevelChange={setSelectedRiskLevel}
          onResetFilters={handleResetFilters}
          semesters={semesters}
          years={years}
          riskLevels={riskLevels} />


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <DepartmentStatsCard
            title="Total Students"
            value={departmentStats?.totalStudents}
            change="+12"
            icon="Users"
            iconColor="var(--color-accent)"
            trend="up" />

          <DepartmentStatsCard
            title="Average CGPA"
            value={departmentStats?.avgCGPA}
            change="+0.15"
            icon="TrendingUp"
            iconColor="var(--color-success)"
            trend="up" />

          <DepartmentStatsCard
            title="Pass Rate"
            value={`${departmentStats?.passRate}%`}
            change="+2.1%"
            icon="Award"
            iconColor="var(--color-warning)"
            trend="up" />

          <DepartmentStatsCard
            title="At-Risk Students"
            value={departmentStats?.atRiskStudents}
            change="-5"
            icon="AlertTriangle"
            iconColor="var(--color-error)"
            trend="up" />

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          <div className="lg:col-span-2">
            <PerformanceChart
              data={performanceData}
              title="Semester-wise Performance Distribution"
              description="Student performance categories across semesters" />

          </div>
          <div className="lg:col-span-1">
            <DepartmentComparisonCard departments={comparisonData} />
          </div>
        </div>

        <TrendAnalysisChart
          data={trendData}
          title="Academic Performance Trends"
          description="CGPA and pass rate progression over semesters" />


        <StudentRiskTable
          students={atRiskStudents}
          title="Students Requiring Attention" />


        <div className="glass-card rounded-xl p-4 md:p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-accent/20 flex items-center justify-center">
              <Icon name="Lightbulb" size={20} color="var(--color-accent)" />
            </div>
            <div>
              <h3 className="text-base md:text-lg font-semibold text-foreground">AI-Powered Insights</h3>
              <p className="text-xs md:text-sm text-muted-foreground cosmic-text">Automated recommendations for department improvement</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="p-4 rounded-lg bg-success/10 border border-success/20">
              <p className="text-sm text-foreground mb-2">
                <strong>Positive Trend:</strong> Average CGPA has improved by 8.3% over the last three semesters
              </p>
              <p className="text-xs text-muted-foreground cosmic-text">
                Continue current teaching methodologies and consider sharing best practices with other departments
              </p>
            </div>
            <div className="p-4 rounded-lg bg-warning/10 border border-warning/20">
              <p className="text-sm text-foreground mb-2">
                <strong>Attention Required:</strong> 28 students identified as at-risk based on attendance and CGPA patterns
              </p>
              <p className="text-xs text-muted-foreground cosmic-text">
                Recommend immediate intervention through mentorship programs and additional tutoring sessions
              </p>
            </div>
            <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
              <p className="text-sm text-foreground mb-2">
                <strong>Predictive Analysis:</strong> Based on current trends, expect 94% pass rate in upcoming semester
              </p>
              <p className="text-xs text-muted-foreground cosmic-text">
                Focus on students with CGPA below 6.0 to achieve this target and improve overall department performance
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>);

};

export default HODDepartmentDashboard;