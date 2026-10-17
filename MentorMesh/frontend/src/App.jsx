import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import FeaturesPage from './pages/FeaturesPage';
import HowItWorksPage from './pages/HowItWorksPage';
import PricingPage from './pages/PricingPage';
import ForStudentsPage from './pages/ForStudentsPage';
import ForStartupsPage from './pages/ForStartupsPage';
import ForMentorsPage from './pages/ForMentorsPage';
import ForCollegesPage from './pages/ForCollegesPage';
import ContactPage from './pages/ContactPage';
import PrivacyTermsPage from './pages/PrivacyTermsPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';

// Core MentorMesh AI Ecosystem Pages
import DashboardPage from './pages/DashboardPage';
import OpportunitiesPage from './pages/OpportunitiesPage';
import OpportunityGraphPage from './pages/OpportunityGraphPage';
import SkillGapPage from './pages/SkillGapPage';
import LearningRoadmapPage from './pages/LearningRoadmapPage';
import TeammateFinderPage from './pages/TeammateFinderPage';
import StartupLabPage from './pages/StartupLabPage';
import PortfolioPage from './pages/PortfolioPage';
import ApplicationsPage from './pages/ApplicationsPage';
import RecruiterDashboardPage from './pages/RecruiterDashboardPage';
import CollegeDashboardPage from './pages/CollegeDashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import NotificationsPage from './pages/NotificationsPage';
import CareerChatPage from './pages/CareerChatPage';
import TeamSkillMapPage from './pages/TeamSkillMapPage';

// Alumni & Mentorship Module
import AlumniDirectoryPage from './pages/AlumniDirectoryPage';
import AlumniProfilePage from './pages/AlumniProfilePage';
import RecommendationsPage from './pages/RecommendationsPage';
import MentorshipRequestPage from './pages/MentorshipRequestPage';
import MessageGeneratorPage from './pages/MessageGeneratorPage';
import RequestManagementPage from './pages/RequestManagementPage';
import ProfileEditPage from './pages/ProfileEditPage';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          {/* Public Marketing & Informational Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/for-students" element={<ForStudentsPage />} />
          <Route path="/for-startups" element={<ForStartupsPage />} />
          <Route path="/for-mentors" element={<ForMentorsPage />} />
          <Route path="/for-colleges" element={<ForCollegesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyTermsPage />} />
          <Route path="/terms" element={<PrivacyTermsPage />} />
          <Route path="/about" element={<AboutPage />} />

          {/* Mentorship & Alumni Public Explorers */}
          <Route path="/directory" element={<AlumniDirectoryPage />} />
          <Route path="/alumni/:id" element={<AlumniProfilePage />} />
          <Route path="/recommendations" element={<RecommendationsPage />} />
          <Route path="/generator" element={<MessageGeneratorPage />} />

          {/* Protected Ecosystem Core Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/opportunities"
            element={
              <ProtectedRoute>
                <OpportunitiesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/graph"
            element={
              <ProtectedRoute>
                <OpportunityGraphPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/skill-gap"
            element={
              <ProtectedRoute>
                <SkillGapPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/roadmap"
            element={
              <ProtectedRoute>
                <LearningRoadmapPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teammates"
            element={
              <ProtectedRoute>
                <TeammateFinderPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/career-chat"
            element={
              <ProtectedRoute>
                <CareerChatPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/team-skills"
            element={
              <ProtectedRoute>
                <TeamSkillMapPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/startup-lab"
            element={
              <ProtectedRoute>
                <StartupLabPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/portfolio"
            element={
              <ProtectedRoute>
                <PortfolioPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/applications"
            element={
              <ProtectedRoute>
                <ApplicationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/recruiter"
            element={
              <ProtectedRoute>
                <RecruiterDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/college"
            element={
              <ProtectedRoute>
                <CollegeDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <NotificationsPage />
              </ProtectedRoute>
            }
          />

          {/* Mentorship Requests & Profile Editing */}
          <Route
            path="/request/:alumniId"
            element={
              <ProtectedRoute>
                <MentorshipRequestPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/requests"
            element={
              <ProtectedRoute>
                <RequestManagementPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfileEditPage />
              </ProtectedRoute>
            }
          />

          {/* 404 Catch-All */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
