import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider } from './contexts/AuthContext';
import { AccessibilityProvider } from './contexts/AccessibilityContext';
import PrivateRoute from './components/auth/PrivateRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
// DashboardPage import will be added back
import DashboardPage from './pages/DashboardPage';
import StudyPage from './pages/StudyPage';
import AssessmentPage from './pages/AssessmentPage';
import ContentLibraryPage from './pages/ContentLibraryPage';
import AnalyticsPage from './pages/AnalyticsPage';
import SettingsPage from './pages/SettingsPage';
import { StudentDashboard, TeacherDashboard, AdminDashboard, ParentDashboard } from './pages/role-dashboards';
// Import role-based dashboards with explicit paths
import AccessibilityTools from './components/accessibility/AccessibilityTools';
import ResponsiveNavigation from './components/navigation/ResponsiveNavigation';
import './App.css';
import appTheme from './theme/theme';

// Create React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

// Using extracted professional theme from src/theme/theme.ts

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <AccessibilityProvider>
          <ThemeProvider theme={appTheme}>
            <CssBaseline />
            <Router>
              <div className="app full-height">
                <ResponsiveNavigation />
                <AccessibilityTools />
                <Routes>
                  {/* Public Routes */}
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  
                  {/* Protected Routes */}
                  <Route path="/dashboard" element={
                    <PrivateRoute>
                      <DashboardPage />
                    </PrivateRoute>
                  } />
                  
                  {/* Role-based Dashboards */}
                  <Route path="/dashboard/student" element={
                    <PrivateRoute>
                      <StudentDashboard />
                    </PrivateRoute>
                  } />
                  <Route path="/dashboard/teacher" element={
                    <PrivateRoute>
                      <TeacherDashboard />
                    </PrivateRoute>
                  } />
                  <Route path="/dashboard/admin" element={
                    <PrivateRoute>
                      <AdminDashboard />
                    </PrivateRoute>
                  } />
                  <Route path="/dashboard/parent" element={
                    <PrivateRoute>
                      <ParentDashboard />
                    </PrivateRoute>
                  } />
                  <Route path="/study" element={
                    <PrivateRoute>
                      <StudyPage />
                    </PrivateRoute>
                  } />
                  <Route path="/study/:moduleId" element={
                    <PrivateRoute>
                      <StudyPage />
                    </PrivateRoute>
                  } />
                  <Route path="/assessment" element={
                    <PrivateRoute>
                      <AssessmentPage />
                    </PrivateRoute>
                  } />
                  <Route path="/assessment/:assessmentId" element={
                    <PrivateRoute>
                      <AssessmentPage />
                    </PrivateRoute>
                  } />
                  <Route path="/library" element={
                    <PrivateRoute>
                      <ContentLibraryPage />
                    </PrivateRoute>
                  } />
                  <Route path="/analytics" element={
                    <PrivateRoute>
                      <AnalyticsPage />
                    </PrivateRoute>
                  } />
                  <Route path="/settings" element={
                    <PrivateRoute>
                      <SettingsPage />
                    </PrivateRoute>
                  } />
                  
                  {/* Default redirect */}
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
              </div>
            </Router>
          </ThemeProvider>
        </AccessibilityProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;
