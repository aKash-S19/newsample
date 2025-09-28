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
  Paper
} from '@mui/material';
import { 
  Book, 
  Quiz, 
  Assignment, 
  TrendingUp, 
  Schedule,
  Star,
  PlayArrow,
  Group
} from '@mui/icons-material';
import PageLayout from '../../components/layout/PageLayout';
import StatCard from '../../components/ui/StatCard';
import { useAuth } from '../../contexts/AuthContext';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();

  const studentStats = [
    { label: 'Courses Enrolled', value: '8', icon: <Book />, color: 'primary' as const },
    { label: 'Assignments Due', value: '5', icon: <Assignment />, color: 'warning' as const },
    { label: 'Quiz Score Average', value: '87%', icon: <Quiz />, color: 'success' as const },
    { label: 'Study Streak', value: '12 days', icon: <TrendingUp />, color: 'info' as const }
  ];

  const upcomingClasses = [
    { subject: 'Mathematics', time: '9:00 AM', duration: '50 min', instructor: 'Dr. Smith' },
    { subject: 'Physics', time: '11:00 AM', duration: '45 min', instructor: 'Prof. Johnson' },
    { subject: 'Chemistry', time: '2:00 PM', duration: '60 min', instructor: 'Dr. Brown' }
  ];

  const recentAssignments = [
    { title: 'Algebra Problem Set', subject: 'Mathematics', dueDate: 'Today', status: 'pending', progress: 60 },
    { title: 'Newton\'s Laws Essay', subject: 'Physics', dueDate: 'Tomorrow', status: 'in-progress', progress: 80 },
    { title: 'Chemical Bonding Quiz', subject: 'Chemistry', dueDate: 'Friday', status: 'not-started', progress: 0 }
  ];

  const achievements = [
    { title: 'Perfect Attendance', icon: '🎯', description: 'Attended all classes this month' },
    { title: 'Quiz Master', icon: '🏆', description: 'Scored 90+ on 5 consecutive quizzes' },
    { title: 'Early Bird', icon: '⏰', description: 'Submitted 10 assignments early' }
  ];

  return (
    <PageLayout fullHeight>
      <Box sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
        {/* Welcome Header */}
        <Box sx={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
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
                {user?.name?.[0] || 'S'}
              </Avatar>
              <Box>
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                  Welcome back, {user?.name || 'Student'}!
                </Typography>
                <Typography variant="h6" sx={{ opacity: 0.9 }}>
                  Ready to continue your learning journey?
                </Typography>
              </Box>
            </Box>
            <Box display="flex" gap={2} flexWrap="wrap">
              <Chip 
                label="Level 5 Learner" 
                sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
                icon={<Star sx={{ color: 'gold !important' }} />}
              />
              <Chip 
                label="12 Day Streak" 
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
          {studentStats.map((stat, index) => (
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
                    startIcon={<PlayArrow />}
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
                    <PlayArrow />
                    Study Now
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
                    <Quiz />
                    Take Quiz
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
                    <Assignment />
                    Assignments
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
                    Study Groups
                  </Button>
                </Box>
              </CardContent>
            </Card>

            {/* Recent Assignments */}
            <Card sx={{ mb: 3, borderRadius: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight="bold" mb={3}>
                  Recent Assignments
                </Typography>
                {recentAssignments.map((assignment, index) => (
                  <Paper key={index} sx={{ p: 3, mb: 2, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                    <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                      <Box>
                        <Typography variant="subtitle1" fontWeight="bold">
                          {assignment.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {assignment.subject} • Due: {assignment.dueDate}
                        </Typography>
                      </Box>
                      <Chip 
                        label={assignment.status.replace('-', ' ')}
                        color={
                          assignment.status === 'pending' ? 'warning' :
                          assignment.status === 'in-progress' ? 'info' : 'default'
                        }
                        size="small"
                      />
                    </Box>
                    <Box display="flex" alignItems="center" gap={2}>
                      <LinearProgress 
                        variant="determinate" 
                        value={assignment.progress} 
                        sx={{ flexGrow: 1, height: 8, borderRadius: 4 }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        {assignment.progress}%
                      </Typography>
                    </Box>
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
                  Today's Schedule
                </Typography>
                {upcomingClasses.map((classItem, index) => (
                  <Box key={index} sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 2, 
                    p: 2, 
                    borderRadius: 2,
                    bgcolor: index % 2 === 0 ? 'grey.50' : 'transparent',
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
                        {classItem.time} • {classItem.duration}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {classItem.instructor}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight="bold" mb={3}>
                  Recent Achievements
                </Typography>
                {achievements.map((achievement, index) => (
                  <Box key={index} sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 2, 
                    p: 2, 
                    borderRadius: 2,
                    bgcolor: 'success.50',
                    border: '1px solid',
                    borderColor: 'success.200',
                    mb: 2 
                  }}>
                    <Typography variant="h4">
                      {achievement.icon}
                    </Typography>
                    <Box>
                      <Typography variant="subtitle2" fontWeight="bold">
                        {achievement.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {achievement.description}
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

export default StudentDashboard;