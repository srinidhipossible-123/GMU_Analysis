import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/ui/Layout';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import StudentCard from './components/StudentCard';
import StatCard from './components/StatCard';
import PerformanceChart from './components/PerformanceChart';
import QuickActionButton from './components/QuickActionButton';
import FilterPanel from './components/FilterPanel';
import RecentActivity from './components/RecentActivity';
import { useAuth } from '../../contexts/AuthContext';

const TeacherAnalyticsHub = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [filters, setFilters] = useState({
    search: '',
    semester: 'all',
    riskLevel: 'all',
    sortBy: 'name'
  });

  const mockStudents = [
  {
    id: 1,
    name: "Aarav Sharma",
    rollNumber: "CSE21001",
    semester: 5,
    cgpa: 8.7,
    attendance: 92,
    assignmentsCompleted: 18,
    totalAssignments: 20,
    riskLevel: "low",
    lastActive: "2 hours ago",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_10977c15f-1763295924025.png",
    avatarAlt: "Professional headshot of young Indian male student with short black hair wearing blue shirt",
    aiRecommendation: "Excellent performance. Consider recommending for advanced projects and research opportunities."
  },
  {
    id: 2,
    name: "Priya Patel",
    rollNumber: "CSE21002",
    semester: 5,
    cgpa: 6.2,
    attendance: 68,
    assignmentsCompleted: 12,
    totalAssignments: 20,
    riskLevel: "high",
    lastActive: "1 day ago",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_18e23b0ba-1763300956208.png",
    avatarAlt: "Professional headshot of young Indian female student with long black hair wearing traditional attire",
    aiRecommendation: "Immediate intervention required. Schedule one-on-one counseling session. Low attendance and assignment completion rates indicate disengagement."
  },
  {
    id: 3,
    name: "Rohan Verma",
    rollNumber: "CSE21003",
    semester: 5,
    cgpa: 7.5,
    attendance: 78,
    assignmentsCompleted: 15,
    totalAssignments: 20,
    riskLevel: "medium",
    lastActive: "5 hours ago",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1ab1ab82e-1763292906040.png",
    avatarAlt: "Professional headshot of young Indian male student with glasses and formal shirt",
    aiRecommendation: "Moderate risk. Recommend additional tutoring sessions for core subjects. Monitor attendance closely."
  },
  {
    id: 4,
    name: "Ananya Singh",
    rollNumber: "CSE21004",
    semester: 5,
    cgpa: 9.1,
    attendance: 95,
    assignmentsCompleted: 20,
    totalAssignments: 20,
    riskLevel: "low",
    lastActive: "30 min ago",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e835542f-1763297671952.png",
    avatarAlt: "Professional headshot of young Indian female student with short hair wearing professional attire",
    aiRecommendation: "Outstanding performance across all metrics. Ideal candidate for leadership roles and peer mentoring programs."
  },
  {
    id: 5,
    name: "Vikram Reddy",
    rollNumber: "CSE21005",
    semester: 5,
    cgpa: 7.0,
    attendance: 82,
    assignmentsCompleted: 16,
    totalAssignments: 20,
    riskLevel: "medium",
    lastActive: "3 hours ago",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1ce60a699-1763292378021.png",
    avatarAlt: "Professional headshot of young Indian male student with curly hair wearing casual shirt",
    aiRecommendation: "Consistent performance but room for improvement. Suggest participation in study groups and practical workshops."
  },
  {
    id: 6,
    name: "Sneha Gupta",
    rollNumber: "CSE21006",
    semester: 5,
    cgpa: 5.8,
    attendance: 65,
    assignmentsCompleted: 11,
    totalAssignments: 20,
    riskLevel: "high",
    lastActive: "2 days ago",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_18e23b0ba-1763300956208.png",
    avatarAlt: "Professional headshot of young Indian female student with long hair wearing traditional dress",
    aiRecommendation: "Critical attention needed. Multiple missed deadlines and low engagement. Recommend parent-teacher meeting and academic counseling."
  },
  {
    id: 7,
    name: "Arjun Kumar",
    rollNumber: "CSE21007",
    semester: 5,
    cgpa: 8.3,
    attendance: 88,
    assignmentsCompleted: 17,
    totalAssignments: 20,
    riskLevel: "low",
    lastActive: "1 hour ago",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1ce60a699-1763292378021.png",
    avatarAlt: "Professional headshot of young Indian male student with neat hair wearing formal blazer",
    aiRecommendation: "Strong academic performance. Encourage participation in competitive coding and hackathons."
  },
  {
    id: 8,
    name: "Ishita Joshi",
    rollNumber: "CSE21008",
    semester: 5,
    cgpa: 7.8,
    attendance: 85,
    assignmentsCompleted: 16,
    totalAssignments: 20,
    riskLevel: "low",
    lastActive: "4 hours ago",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e835542f-1763297671952.png",
    avatarAlt: "Professional headshot of young Indian female student with medium length hair wearing modern outfit",
    aiRecommendation: "Good overall performance. Recommend advanced elective courses to enhance skill set."
  }];


  const performanceData = [
  { name: 'Week 1', value: 75 },
  { name: 'Week 2', value: 78 },
  { name: 'Week 3', value: 82 },
  { name: 'Week 4', value: 80 },
  { name: 'Week 5', value: 85 },
  { name: 'Week 6', value: 88 }];


  const attendanceData = [
  { name: 'Mon', value: 92 },
  { name: 'Tue', value: 88 },
  { name: 'Wed', value: 85 },
  { name: 'Thu', value: 90 },
  { name: 'Fri', value: 87 }];


  const recentActivities = [
  {
    id: 1,
    type: 'assignment',
    description: "Priya Patel submitted \'Data Structures Assignment 3\' late",
    timestamp: "15 minutes ago"
  },
  {
    id: 2,
    type: 'grade',
    description: "Ananya Singh scored 98/100 in Algorithm Analysis Quiz",
    timestamp: "1 hour ago"
  },
  {
    id: 3,
    type: 'attendance',
    description: "Vikram Reddy marked absent for Database Management lecture",
    timestamp: "2 hours ago"
  },
  {
    id: 4,
    type: 'message',
    description: "Rohan Verma sent a query about project guidelines",
    timestamp: "3 hours ago"
  },
  {
    id: 5,
    type: 'assignment',
    description: "Aarav Sharma submitted \'Machine Learning Project\' early",
    timestamp: "5 hours ago"
  },
  {
    id: 6,
    type: 'attendance',
    description: "Sneha Gupta marked present after 3 consecutive absences",
    timestamp: "1 day ago"
  }];


  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      semester: 'all',
      riskLevel: 'all',
      sortBy: 'name'
    });
  };

  const filteredAndSortedStudents = useMemo(() => {
    let result = [...mockStudents];

    if (filters?.search) {
      const searchLower = filters?.search?.toLowerCase();
      result = result?.filter((student) =>
      student?.name?.toLowerCase()?.includes(searchLower) ||
      student?.rollNumber?.toLowerCase()?.includes(searchLower)
      );
    }

    if (filters?.semester !== 'all') {
      result = result?.filter((student) => student?.semester?.toString() === filters?.semester);
    }

    if (filters?.riskLevel !== 'all') {
      result = result?.filter((student) => student?.riskLevel === filters?.riskLevel);
    }

    switch (filters?.sortBy) {
      case 'name':
        result?.sort((a, b) => a?.name?.localeCompare(b?.name));
        break;
      case 'cgpa':
        result?.sort((a, b) => b?.cgpa - a?.cgpa);
        break;
      case 'attendance':
        result?.sort((a, b) => a?.attendance - b?.attendance);
        break;
      case 'risk':
        const riskOrder = { high: 0, medium: 1, low: 2 };
        result?.sort((a, b) => riskOrder?.[a?.riskLevel] - riskOrder?.[b?.riskLevel]);
        break;
      default:
        break;
    }

    return result;
  }, [mockStudents, filters]);

  const stats = useMemo(() => {
    const totalStudents = mockStudents?.length;
    const avgCGPA = (mockStudents?.reduce((sum, s) => sum + s?.cgpa, 0) / totalStudents)?.toFixed(2);
    const avgAttendance = Math.round(mockStudents?.reduce((sum, s) => sum + s?.attendance, 0) / totalStudents);
    const highRiskCount = mockStudents?.filter((s) => s?.riskLevel === 'high')?.length;
    const assignmentCompletion = Math.round(
      mockStudents?.reduce((sum, s) => sum + s?.assignmentsCompleted, 0) /
      mockStudents?.reduce((sum, s) => sum + s?.totalAssignments, 0) * 100
    );

    return {
      totalStudents,
      avgCGPA,
      avgAttendance,
      highRiskCount,
      assignmentCompletion
    };
  }, [mockStudents]);

  const handleQuickAction = (action) => {
    switch (action) {
      case 'ai-insights':navigate('/ai-risk-assessment-center');
        break;
      case 'export':
        console.log('Exporting student data...');
        break;
      case 'schedule':console.log('Opening schedule manager...');
        break;
      case 'messages':console.log('Opening messages...');
        break;
      default:
        break;
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
              Teacher Analytics Hub
            </h1>
            <p className="text-sm md:text-base text-muted-foreground cosmic-text">
              Monitor your students' performance and access AI-powered insights
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              iconName="Download"
              iconPosition="left"
              onClick={() => handleQuickAction('export')}>

              Export Data
            </Button>
            <Button
              variant="default"
              iconName="Sparkles"
              iconPosition="left"
              onClick={() => handleQuickAction('ai-insights')}>

              AI Insights
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <StatCard
            title="Total Students"
            value={stats?.totalStudents}
            subtitle="Assigned to you"
            icon="Users"
            color="accent" />

          <StatCard
            title="Average CGPA"
            value={stats?.avgCGPA}
            subtitle="Class performance"
            icon="Award"
            trend="up"
            trendValue="+0.3"
            color="success" />

          <StatCard
            title="Avg Attendance"
            value={`${stats?.avgAttendance}%`}
            subtitle="This semester"
            icon="Calendar"
            trend="down"
            trendValue="-2%"
            color="warning" />

          <StatCard
            title="High Risk"
            value={stats?.highRiskCount}
            subtitle="Need attention"
            icon="AlertTriangle"
            color="error"
            trend={undefined}
            trendValue={undefined} />

          <StatCard
            title="Assignment Rate"
            value={`${stats?.assignmentCompletion}%`}
            subtitle="Completion rate"
            icon="FileText"
            trend="up"
            trendValue="+5%"
            color="secondary" />

        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          <QuickActionButton
            icon="Sparkles"
            label="AI Insights"
            onClick={() => handleQuickAction('ai-insights')}
            color="accent" />

          <QuickActionButton
            icon="Download"
            label="Export Reports"
            onClick={() => handleQuickAction('export')}
            color="success" />

          <QuickActionButton
            icon="Calendar"
            label="Schedule"
            onClick={() => handleQuickAction('schedule')}
            color="warning" />

          <QuickActionButton
            icon="MessageSquare"
            label="Messages"
            onClick={() => handleQuickAction('messages')}
            color="secondary" />

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PerformanceChart
            data={performanceData}
            type="line"
            title="Class Performance Trend"
            height={300} />

          <PerformanceChart
            data={attendanceData}
            type="bar"
            title="Weekly Attendance Overview"
            height={300} />

        </div>

        <FilterPanel
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleResetFilters} />


        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg md:text-xl font-semibold text-foreground">
                Student Roster ({filteredAndSortedStudents?.length})
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {filteredAndSortedStudents?.length > 0 ?
              filteredAndSortedStudents?.map((student) =>
              <StudentCard key={student?.id} student={student} />
              ) :

              <div className="glass-card rounded-lg p-8 text-center">
                  <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <p className="text-foreground font-semibold mb-2">No students found</p>
                  <p className="text-sm text-muted-foreground">Try adjusting your filters</p>
                </div>
              }
            </div>
          </div>

          <div className="lg:col-span-1">
            <RecentActivity activities={recentActivities} />
          </div>
        </div>
      </div>
    </Layout>);

};

export default TeacherAnalyticsHub;