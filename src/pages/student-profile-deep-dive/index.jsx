import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/ui/Layout';
import StudentHeader from './components/StudentHeader';
import AcademicPerformanceChart from './components/AcademicPerformanceChart';
import SubjectPerformanceGrid from './components/SubjectPerformanceGrid';
import AIInsightsPanel from './components/AIInsightsPanel';
import AttendanceAnalysis from './components/AttendanceAnalysis';
import AcademicMilestones from './components/AcademicMilestones';
import ExtracurricularActivities from './components/ExtracurricularActivities';
import InterventionHistory from './components/InterventionHistory';

const StudentProfileDeepDive = () => {
  const navigate = useNavigate();

  const studentData = {
    name: "Arjun Sharma",
    usn: "1GM21CS045",
    department: "Computer Science & Engineering",
    semester: 6,
    section: "A",
    email: "arjun.sharma@gmu.edu.in",
    profileImage: "https://img.rocket.new/generatedImages/rocket_gen_img_161280329-1763301853399.png",
    profileImageAlt: "Professional headshot of young Indian male student with short black hair wearing blue shirt and warm smile",
    cgpa: 8.45,
    attendance: 82,
    assignmentsCompleted: 28,
    totalAssignments: 32,
    backlogs: 1,
    riskLevel: "moderate"
  };

  const performanceData = [
  { semester: "Sem 1", sgpa: 7.8, cgpa: 7.8 },
  { semester: "Sem 2", sgpa: 8.2, cgpa: 8.0 },
  { semester: "Sem 3", sgpa: 8.5, cgpa: 8.17 },
  { semester: "Sem 4", sgpa: 8.7, cgpa: 8.3 },
  { semester: "Sem 5", sgpa: 8.4, cgpa: 8.32 },
  { semester: "Sem 6", sgpa: 8.6, cgpa: 8.45 }];


  const subjectData = [
  {
    name: "Machine Learning",
    code: "CS601",
    grade: "A",
    internalMarks: 42,
    attendance: 88,
    assignmentsSubmitted: 5,
    totalAssignments: 5
  },
  {
    name: "Web Technologies",
    code: "CS602",
    grade: "S",
    internalMarks: 48,
    attendance: 92,
    assignmentsSubmitted: 6,
    totalAssignments: 6
  },
  {
    name: "Database Management Systems",
    code: "CS603",
    grade: "B",
    internalMarks: 38,
    attendance: 75,
    assignmentsSubmitted: 4,
    totalAssignments: 5
  },
  {
    name: "Computer Networks",
    code: "CS604",
    grade: "A",
    internalMarks: 44,
    attendance: 85,
    assignmentsSubmitted: 5,
    totalAssignments: 5
  },
  {
    name: "Software Engineering",
    code: "CS605",
    grade: "C",
    internalMarks: 32,
    attendance: 68,
    assignmentsSubmitted: 3,
    totalAssignments: 5
  },
  {
    name: "Operating Systems",
    code: "CS606",
    grade: "A",
    internalMarks: 45,
    attendance: 90,
    assignmentsSubmitted: 5,
    totalAssignments: 5
  }];


  const aiInsights = {
    predictions: [
    {
      metric: "End Semester CGPA",
      prediction: "Expected to achieve 8.5-8.7 CGPA if current performance continues",
      confidence: 85,
      risk: "low"
    },
    {
      metric: "Software Engineering Performance",
      prediction: "At risk of failing if attendance and assignment submission don't improve",
      confidence: 78,
      risk: "high"
    },
    {
      metric: "Overall Academic Trajectory",
      prediction: "Moderate improvement trend with focus needed on weak subjects",
      confidence: 82,
      risk: "moderate"
    }],

    strengths: [
    "Strong in Web Technologies",
    "Excellent Machine Learning aptitude",
    "Consistent performer in practicals",
    "Good peer collaboration skills"]

  };

  const recommendations = [
  {
    title: "Immediate Attention: Software Engineering",
    description: "Schedule one-on-one mentoring sessions to address conceptual gaps. Focus on improving attendance from 68% to minimum 75% within 2 weeks.",
    priority: "high"
  },
  {
    title: "Attendance Improvement Plan",
    description: "Create a structured attendance tracking system. Set weekly attendance goals and monitor progress through mobile app notifications.",
    priority: "high"
  },
  {
    title: "Assignment Completion Strategy",
    description: "Implement a time management workshop focusing on balancing multiple assignments. Pair with high-performing peer for study group.",
    priority: "medium"
  },
  {
    title: "Leverage Strengths in ML & Web Tech",
    description: "Encourage participation in hackathons and project competitions to build confidence and showcase abilities to potential recruiters.",
    priority: "low"
  }];


  const attendanceData = [
  { subject: "ML", percentage: 88 },
  { subject: "Web Tech", percentage: 92 },
  { subject: "DBMS", percentage: 75 },
  { subject: "CN", percentage: 85 },
  { subject: "SE", percentage: 68 },
  { subject: "OS", percentage: 90 }];


  const milestones = [
  {
    type: "achievement",
    title: "First Class with Distinction - Semester 5",
    description: "Achieved SGPA of 8.4 with excellent performance in core subjects",
    date: "December 2025",
    details: ["SGPA: 8.4", "No backlogs", "3 A+ grades"]
  },
  {
    type: "project",
    title: "Smart Campus Management System",
    description: "Led team of 4 students to develop full-stack web application using MERN stack",
    date: "November 2025",
    details: ["Team Lead", "MERN Stack", "Deployed on AWS"]
  },
  {
    type: "certification",
    title: "AWS Certified Cloud Practitioner",
    description: "Successfully completed AWS Cloud Practitioner certification with 85% score",
    date: "October 2025",
    details: ["Score: 85%", "Valid till Oct 2028"]
  },
  {
    type: "exam",
    title: "Mid-Semester Excellence",
    description: "Scored highest marks in Machine Learning mid-semester examination",
    date: "September 2025",
    details: ["Marks: 48/50", "Class Topper"]
  },
  {
    type: "achievement",
    title: "Hackathon Winner - TechFest 2025",
    description: "Won first prize in 24-hour coding hackathon with AI-powered solution",
    date: "August 2025",
    details: ["Prize: ₹50,000", "AI/ML Track", "Team of 3"]
  }];


  const activities = [
  {
    category: "technical",
    title: "Coding Club - Core Committee Member",
    role: "Technical Lead",
    duration: "Aug 2024 - Present",
    description: "Organizing weekly coding workshops, managing club website, and mentoring junior students in competitive programming and web development.",
    achievements: [
    "Conducted 15+ workshops with 200+ participants",
    "Increased club membership by 40%"],

    image: "https://img.rocket.new/generatedImages/rocket_gen_img_12a040020-1766866891228.png",
    imageAlt: "Group of diverse students collaborating on laptops in modern computer lab with colorful code on screens"
  },
  {
    category: "sports",
    title: "University Cricket Team",
    role: "Vice Captain",
    duration: "Jan 2024 - Present",
    description: "Representing university in inter-collegiate cricket tournaments and leading team training sessions.",
    achievements: [
    "Led team to semi-finals in State Championship",
    "Best All-rounder Award 2025"],

    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1278de595-1767095536780.png",
    imageAlt: "Cricket players in white uniforms celebrating victory on green field with stadium in background"
  },
  {
    category: "cultural",
    title: "Music Society - Guitarist",
    role: "Performer",
    duration: "Sep 2023 - Present",
    description: "Performing at college cultural events and annual fests, specializing in rock and fusion music.",
    achievements: [
    "Performed at 8 major college events",
    "Band reached finals in Battle of Bands"],

    image: "https://images.unsplash.com/photo-1718180797261-400c61f71c5a",
    imageAlt: "Young musician playing electric guitar on stage with colorful lights and enthusiastic crowd in background"
  },
  {
    category: "social",
    title: "NSS Volunteer",
    role: "Active Volunteer",
    duration: "Jul 2023 - Present",
    description: "Participating in community service activities including rural education programs and environmental awareness campaigns.",
    achievements: [
    "Completed 120+ volunteer hours",
    "Led digital literacy program for 50+ villagers"],

    image: "https://img.rocket.new/generatedImages/rocket_gen_img_10f41a59f-1767718186099.png",
    imageAlt: "Volunteers in blue shirts teaching children in rural classroom with colorful educational posters on walls"
  }];


  const interventions = [
  {
    title: "Academic Counseling Session",
    description: "One-on-one counseling session with faculty advisor to discuss performance concerns in Software Engineering subject.",
    initiatedBy: "Dr. Priya Menon",
    date: "15 Jan 2026",
    status: "completed",
    actions: [
    "Identified conceptual gaps in SDLC and Agile methodologies",
    "Created personalized study plan with weekly milestones",
    "Assigned peer mentor for additional support"],

    outcome: {
      type: "positive",
      description: "Student showed 15% improvement in next internal assessment",
      improvement: "15%"
    }
  },
  {
    title: "Attendance Improvement Plan",
    description: "Structured intervention to address declining attendance in Software Engineering and DBMS subjects.",
    initiatedBy: "HOD - CSE Department",
    date: "08 Jan 2026",
    status: "in-progress",
    actions: [
    "Daily attendance monitoring through mobile app",
    "Weekly progress review meetings",
    "Parent notification system activated"],

    outcome: {
      type: "neutral",
      description: "Attendance improved from 68% to 72% in 2 weeks",
      improvement: "4%"
    }
  },
  {
    title: "Assignment Submission Workshop",
    description: "Time management and productivity workshop to help with assignment completion rates.",
    initiatedBy: "Student Counselor",
    date: "20 Dec 2025",
    status: "completed",
    actions: [
    "Attended 3-hour workshop on time management",
    "Implemented Pomodoro technique for study sessions",
    "Created assignment tracking spreadsheet"],

    outcome: {
      type: "positive",
      description: "100% assignment submission rate in following month",
      improvement: "25%"
    }
  },
  {
    title: "Peer Mentoring Program",
    description: "Paired with high-performing senior student for academic guidance and motivation.",
    initiatedBy: "Class Coordinator",
    date: "10 Dec 2025",
    status: "in-progress",
    actions: [
    "Weekly study sessions with mentor",
    "Shared notes and study materials",
    "Regular progress check-ins"]

  }];


  const handleBack = () => {
    navigate('/teacher-analytics-hub');
  };

  const handleExport = () => {
    console.log('Exporting student profile...');
  };

  return (
    <Layout>
      <div className="space-y-4 md:space-y-6 lg:space-y-8">
        <StudentHeader
          student={studentData}
          onBack={handleBack}
          onExport={handleExport} />


        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          <div className="lg:col-span-2 space-y-4 md:space-y-6 lg:space-y-8">
            <AcademicPerformanceChart data={performanceData} type="line" />
            <SubjectPerformanceGrid subjects={subjectData} />
            <AttendanceAnalysis data={attendanceData} overall={studentData?.attendance} />
          </div>

          <div className="space-y-4 md:space-y-6 lg:space-y-8">
            <AIInsightsPanel
              insights={aiInsights}
              recommendations={recommendations} />

          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 lg:gap-8">
          <AcademicMilestones milestones={milestones} />
          <InterventionHistory interventions={interventions} />
        </div>

        <ExtracurricularActivities activities={activities} />
      </div>
    </Layout>);

};

export default StudentProfileDeepDive;