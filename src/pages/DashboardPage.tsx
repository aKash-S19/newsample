import React from 'react';
import { Navigate } from 'react-router-dom';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';

// Smart dashboard router that redirects to role-specific dashboards
const DashboardPage: React.FC = () => {
  const { user, isLoading } = useAuth();
  
  // Show loading while auth state is being determined
  if (isLoading) {
    return (
      <Box 
        display="flex" 
        flexDirection="column"
        justifyContent="center" 
        alignItems="center" 
        minHeight="100vh"
        gap={2}
      >
        <CircularProgress size={60} />
        <Typography variant="h6" color="text.secondary">
          Loading your personalized dashboard...
        </Typography>
      </Box>
    );
  }
  
  // Redirect to role-based dashboard
  if (user?.role) {
    return <Navigate to={`/dashboard/${user.role}`} replace />;
  }
  
  // Fallback to student dashboard if no role is specified
  return <Navigate to="/dashboard/student" replace />;
};

// Explicit export
export default DashboardPage;