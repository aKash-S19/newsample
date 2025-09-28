import React from 'react';
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  Button, 
  Avatar,
  LinearProgress,
  Chip,
  Paper,
  IconButton
} from '@mui/material';
import { 
  School, 
  Group, 
  Schedule,
  Assessment,
  TrendingUp,
  Notifications,
  Edit,
  Visibility,
  Add,
  Dashboard,
  People,
  GradingOutlined
} from '@mui/icons-material';
import PageLayout from '../../components/layout/PageLayout';
import StatCard from '../../components/ui/StatCard';
import { useAuth } from '../../contexts/AuthContext';

const TeacherDashboard: React.FC = () => {
  const { user } = useAuth();

  const teacherStats = [
    { label: 'Classes Teaching', value: '6', icon: <School />, color: 'primary' as const },
    { label: 'Total Students', value: '142', icon: <People />, color: 'info' as const },
    { label: 'Assignments to Grade', value: '28', icon: <GradingOutlined />, color: 'warning' as const },
    { label: 'Average Class Score', value: '85%', icon: <TrendingUp />, color: 'success' as const }
  ];

  const upcomingClasses = [
    { subject: 'Advanced Mathematics', time: '9:00 AM', students: 24, room: 'Room 205' },
    { subject: 'Calculus I', time: '11:30 AM', students: 28, room: 'Room 301' },
    { subject: 'Statistics', time: '2:00 PM', students: 22, room: 'Room 205' }
  ];

  const recentAssignments = [
    { title: 'Quadratic Equations Test', class: 'Advanced Mathematics', submitted: 22, total: 24, avgScore: 87, dueDate: 'Yesterday' },
    { title: 'Integration Problems', class: 'Calculus I', submitted: 15, total: 28, avgScore: 0, dueDate: 'Tomorrow' },
    { title: 'Probability Quiz', class: 'Statistics', submitted: 18, total: 22, avgScore: 92, dueDate: 'Today' }
  ];

  const notifications = [
    { message: 'Sarah Johnson submitted her project early', time: '2 hours ago', type: 'success' },
    { message: 'Reminder: Parent-teacher meeting at 3 PM', time: '4 hours ago', type: 'info' },
    { message: '5 students need grade review for Math test', time: '1 day ago', type: 'warning' }
  ];

  return (
    <PageLayout fullHeight>
      <Box sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
        {/* Welcome Header */}
        <Box sx={{ 
          background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
          borderRadius: 3,
          p: 4,
          mb: 4,
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Box display="flex" alignItems="center" gap={3} mb={2}>
              <Avatar sx={{ width: 80, height: 80, bgcolor: 'rgba(255,255,255,0.2)' }}>
                {user?.name?.[0] || 'T'}
              </Avatar>
              <Box>
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                  Good morning, {user?.name || 'Teacher'}!
                </Typography>
                <Typography variant="h6" sx={{ opacity: 0.9 }}>
                  Your students are ready to learn today
                </Typography>
              </Box>
            </Box>
            <Box display="flex" gap={2} flexWrap="wrap">
              <Chip 
                label="Senior Educator" 
                sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
                icon={<School sx={{ color: 'white !important' }} />}
              />
              <Chip 
                label="5 Years Experience" 
                sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
              />
            </Box>
          </Box>
        </Box>

        {/* Stats Overview */}
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr 1fr' },
          gap: 3,
          mb: 4 
        }}>
          {teacherStats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </Box>

        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' },
          gap: 4 
        }}>
          {/* Left Column */}
          <Box>
            {/* Quick Actions */}
            <Card sx={{ mb: 3, borderRadius: 3, overflow: 'hidden' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight="bold" mb={3}>
                  Quick Actions
                </Typography>
                <Box sx={{ 
                  display: 'grid', 
                  gridTemplateColumns: { xs: '1fr 1fr', sm: '1fr 1fr 1fr 1fr' },
                  gap: 2 
                }}>
                  <Button
                    fullWidth
                    variant="outlined"
                    sx={{ 
                      borderRadius: 2, 
                      p: 2, 
                      height: 80,
                      flexDirection: 'column',
                      gap: 1,
                      borderColor: 'primary.main',
                      '&:hover': {
                        bgcolor: 'primary.main',
                        color: 'white'
                      }
                    }}
                  >
                    <Add />
                    Create Assignment
                  </Button>
                  <Button
                    fullWidth
                    variant="outlined"
                    sx={{ 
                      borderRadius: 2, 
                      p: 2, 
                      height: 80,
                      flexDirection: 'column',
                      gap: 1,
                      borderColor: 'secondary.main',
                      '&:hover': {
                        bgcolor: 'secondary.main',
                        color: 'white'
                      }
                    }}
                  >
                    <Assessment />
                    Grade Submissions
                  </Button>
                  <Button
                    fullWidth
                    variant="outlined"
                    sx={{ 
                      borderRadius: 2, 
                      p: 2, 
                      height: 80,
                      flexDirection: 'column',
                      gap: 1,
                      borderColor: 'success.main',
                      '&:hover': {
                        bgcolor: 'success.main',
                        color: 'white'
                      }
                    }}
                  >
                    <Dashboard />
                    Class Analytics
                  </Button>
                  <Button
                    fullWidth
                    variant="outlined"
                    sx={{ 
                      borderRadius: 2, 
                      p: 2, 
                      height: 80,
                      flexDirection: 'column',
                      gap: 1,
                      borderColor: 'warning.main',
                      '&:hover': {
                        bgcolor: 'warning.main',
                        color: 'white'
                      }
                    }}
                  >
                    <Group />
                    Manage Classes
                  </Button>
                </Box>
              </CardContent>
            </Card>

            {/* Assignment Management */}
            <Card sx={{ mb: 3, borderRadius: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                  <Typography variant="h6" fontWeight="bold">
                    Assignment Management
                  </Typography>
                  <Button variant="outlined" size="small" startIcon={<Add />}>
                    New Assignment
                  </Button>
                </Box>
                {recentAssignments.map((assignment, index) => (
                  <Paper key={index} sx={{ p: 3, mb: 2, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                    <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                      <Box>
                        <Typography variant="subtitle1" fontWeight="bold">
                          {assignment.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {assignment.class} • Due: {assignment.dueDate}
                        </Typography>
                      </Box>
                      <Box display="flex" gap={1}>
                        <IconButton size="small">
                          <Visibility />
                        </IconButton>
                        <IconButton size="small">
                          <Edit />
                        </IconButton>
                      </Box>
                    </Box>
                    <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                      <Typography variant="body2">
                        Submissions: {assignment.submitted}/{assignment.total}
                      </Typography>
                      {assignment.avgScore > 0 && (
                        <Chip 
                          label={`Avg: ${assignment.avgScore}%`}
                          color={assignment.avgScore >= 85 ? 'success' : assignment.avgScore >= 70 ? 'warning' : 'error'}
                          size="small"
                        />
                      )}
                    </Box>
                    <LinearProgress 
                      variant="determinate" 
                      value={(assignment.submitted / assignment.total) * 100} 
                      sx={{ height: 8, borderRadius: 4 }}
                    />
                  </Paper>
                ))}
              </CardContent>
            </Card>
          </Box>

          {/* Right Column */}
          <Box>
            {/* Today's Schedule */}
            <Card sx={{ mb: 3, borderRadius: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight="bold" mb={3}>
                  Today's Classes
                </Typography>
                {upcomingClasses.map((classItem, index) => (
                  <Box key={index} sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 2, 
                    p: 2, 
                    borderRadius: 2,
                    bgcolor: index % 2 === 0 ? 'primary.50' : 'transparent',
                    border: index % 2 === 0 ? '1px solid' : 'none',
                    borderColor: 'primary.200',
                    mb: 1 
                  }}>
                    <Box sx={{ 
                      width: 60, 
                      height: 60, 
                      borderRadius: 2, 
                      bgcolor: 'primary.main', 
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Schedule sx={{ color: 'white' }} />
                    </Box>
                    <Box flexGrow={1}>
                      <Typography variant="subtitle2" fontWeight="bold">
                        {classItem.subject}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {classItem.time} • {classItem.students} students
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {classItem.room}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </CardContent>
            </Card>

            {/* Recent Notifications */}
            <Card sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                  <Typography variant="h6" fontWeight="bold">
                    Notifications
                  </Typography>
                  <IconButton size="small">
                    <Notifications />
                  </IconButton>
                </Box>
                {notifications.map((notification, index) => (
                  <Box key={index} sx={{ 
                    display: 'flex', 
                    alignItems: 'flex-start', 
                    gap: 2, 
                    p: 2, 
                    borderRadius: 2,
                    bgcolor: notification.type === 'success' ? 'success.50' : 
                             notification.type === 'warning' ? 'warning.50' : 'info.50',
                    border: '1px solid',
                    borderColor: notification.type === 'success' ? 'success.200' : 
                                 notification.type === 'warning' ? 'warning.200' : 'info.200',
                    mb: 2 
                  }}>
                    <Box flexGrow={1}>
                      <Typography variant="body2" fontWeight="bold">
                        {notification.message}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {notification.time}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Box>
    </PageLayout>
  );
};

export default TeacherDashboard;