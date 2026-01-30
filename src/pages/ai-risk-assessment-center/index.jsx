import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/ui/Layout';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import RiskLevelCard from './components/RiskLevelCard';
import RiskFactorChart from './components/RiskFactorChart';
import StudentRiskTable from './components/StudentRiskTable';
import InterventionRecommendations from './components/InterventionRecommendations';
import PredictiveModelCard from './components/PredictiveModelCard';
import FilterPanel from './components/FilterPanel';

const AIRiskAssessmentCenter = () => {
  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    department: 'all',
    riskLevel: 'all',
    semester: 'all',
    riskFactor: 'all',
    minRiskScore: '',
    maxRiskScore: ''
  });

  const riskOverview = [
  {
    level: 'High Risk',
    count: 47,
    percentage: 12,
    trend: -8,
    color: '#FF4757',
    icon: 'AlertTriangle'
  },
  {
    level: 'Moderate Risk',
    count: 128,
    percentage: 32,
    trend: 5,
    color: '#FFD700',
    icon: 'AlertCircle'
  },
  {
    level: 'Low Risk',
    count: 225,
    percentage: 56,
    trend: 3,
    color: '#00FF88',
    icon: 'CheckCircle'
  }];


  const riskFactorData = [
  { factor: 'Attendance', high: 28, moderate: 45, low: 127 },
  { factor: 'Academic', high: 35, moderate: 52, low: 113 },
  { factor: 'Engagement', high: 18, moderate: 38, low: 144 },
  { factor: 'Assignments', high: 22, moderate: 41, low: 137 },
  { factor: 'Behavior', high: 12, moderate: 25, low: 163 }];


  const atRiskStudents = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    usn: '1GM21CS045',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_10977c15f-1763295924025.png",
    avatarAlt: 'Professional headshot of Indian male student with short black hair wearing blue shirt',
    department: 'CSE',
    riskLevel: 'High',
    riskScore: 87,
    primaryFactor: 'Low Attendance'
  },
  {
    id: 2,
    name: 'Priya Sharma',
    usn: '1GM21EC023',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_17591a98c-1763295472530.png",
    avatarAlt: 'Professional headshot of Indian female student with long black hair wearing white top',
    department: 'ECE',
    riskLevel: 'High',
    riskScore: 82,
    primaryFactor: 'Academic Performance'
  },
  {
    id: 3,
    name: 'Amit Patel',
    usn: '1GM21ME067',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1ab1ab82e-1763292906040.png",
    avatarAlt: 'Professional headshot of Indian male student with glasses and formal shirt',
    department: 'ME',
    riskLevel: 'High',
    riskScore: 79,
    primaryFactor: 'Assignment Submission'
  },
  {
    id: 4,
    name: 'Sneha Reddy',
    usn: '1GM21IS034',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_18e23b0ba-1763300956208.png",
    avatarAlt: 'Professional headshot of Indian female student with shoulder-length hair wearing blue dress',
    department: 'ISE',
    riskLevel: 'Moderate',
    riskScore: 68,
    primaryFactor: 'Low Engagement'
  },
  {
    id: 5,
    name: 'Vikram Singh',
    usn: '1GM21CV089',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_10977c15f-1763295924025.png",
    avatarAlt: 'Professional headshot of Indian male student with short hair wearing gray shirt',
    department: 'CIVIL',
    riskLevel: 'Moderate',
    riskScore: 64,
    primaryFactor: 'Behavioral Issues'
  }];


  const interventionRecommendations = [
  {
    id: 1,
    priority: 'Critical',
    title: 'Immediate Academic Counseling Required',
    description: 'Students with CGPA below 6.0 and attendance below 75% need urgent intervention. Schedule one-on-one sessions with academic counselors within 48 hours.',
    affectedStudents: 23,
    successRate: 78,
    timeline: '2-4 weeks',
    assignedTo: 'Academic Counselors'
  },
  {
    id: 2,
    priority: 'High',
    title: 'Attendance Improvement Program',
    description: 'Implement mandatory attendance tracking with weekly parent notifications for students below 80% attendance. Provide flexible makeup classes.',
    affectedStudents: 45,
    successRate: 85,
    timeline: '4-6 weeks',
    assignedTo: 'Class Coordinators'
  },
  {
    id: 3,
    priority: 'High',
    title: 'Peer Mentoring Initiative',
    description: 'Pair at-risk students with high-performing peers for study groups and academic support. Monitor progress through bi-weekly check-ins.',
    affectedStudents: 38,
    successRate: 72,
    timeline: '6-8 weeks',
    assignedTo: 'Student Mentors'
  },
  {
    id: 4,
    priority: 'Medium',
    title: 'Assignment Support Workshops',
    description: 'Conduct weekly workshops on time management and assignment completion strategies. Provide additional resources and deadline extensions where needed.',
    affectedStudents: 52,
    successRate: 68,
    timeline: '4-6 weeks',
    assignedTo: 'Faculty Advisors'
  }];


  const predictiveModelData = [
  { month: 'Jan', riskScore: 45 },
  { month: 'Feb', riskScore: 52 },
  { month: 'Mar', riskScore: 48 },
  { month: 'Apr', riskScore: 55 },
  { month: 'May', riskScore: 62 },
  { month: 'Jun', riskScore: 58 }];


  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleApplyFilters = () => {
    console.log('Applying filters:', filters);
  };

  const handleResetFilters = () => {
    setFilters({
      department: 'all',
      riskLevel: 'all',
      semester: 'all',
      riskFactor: 'all',
      minRiskScore: '',
      maxRiskScore: ''
    });
  };

  const handleViewProfile = (studentId) => {
    navigate('/student-profile-deep-dive', { state: { studentId } });
  };

  const handleImplementIntervention = (interventionId) => {
    console.log('Implementing intervention:', interventionId);
  };

  const handleExportReport = () => {
    console.log('Exporting comprehensive risk assessment report');
  };

  const handleBulkAssessment = () => {
    console.log('Running bulk risk assessment');
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
              AI Risk Assessment Center
            </h1>
            <p className="text-sm md:text-base text-muted-foreground cosmic-text">
              Automated student risk analysis with AI-powered intervention recommendations
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              iconName="RefreshCw"
              onClick={handleBulkAssessment}>

              Run Assessment
            </Button>
            <Button
              variant="default"
              iconName="Download"
              onClick={handleExportReport}>

              Export Report
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {riskOverview?.map((risk, index) =>
          <RiskLevelCard key={index} {...risk} />
          )}
        </div>

        <FilterPanel
          filters={filters}
          onFilterChange={handleFilterChange}
          onApplyFilters={handleApplyFilters}
          onResetFilters={handleResetFilters} />


        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          <RiskFactorChart data={riskFactorData} />
          <PredictiveModelCard
            modelData={predictiveModelData}
            accuracy={92}
            lastUpdated="27 Jan 2026, 09:00 AM" />

        </div>

        <StudentRiskTable
          students={atRiskStudents}
          onViewProfile={handleViewProfile}
          onGenerateReport={handleExportReport} />


        <InterventionRecommendations
          recommendations={interventionRecommendations}
          onImplement={handleImplementIntervention} />


        <div className="glass-card rounded-xl p-4 md:p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
              <Icon name="Lightbulb" size={24} color="var(--color-accent)" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base md:text-lg font-bold text-foreground mb-2">AI Insights</h3>
              <p className="text-sm text-muted-foreground mb-4">
                The AI model has identified a 15% increase in at-risk students in the CSE department over the past month. Primary contributing factors include declining attendance rates and late assignment submissions. Immediate intervention through the recommended counseling program could reduce risk levels by up to 40% within 4-6 weeks based on historical data.
              </p>
              <div className="flex flex-wrap gap-2">
                <div className="px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20">
                  <span className="text-xs font-semibold text-accent">Confidence: 92%</span>
                </div>
                <div className="px-3 py-1.5 rounded-full bg-success/10 border border-success/20">
                  <span className="text-xs font-semibold text-success">Model Accuracy: 89%</span>
                </div>
                <div className="px-3 py-1.5 rounded-full bg-warning/10 border border-warning/20">
                  <span className="text-xs font-semibold text-warning">Last Training: 20 Jan 2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>);

};

export default AIRiskAssessmentCenter;