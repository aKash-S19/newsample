import React from 'react';
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  Button, 
  Avatar,
  Chip,
  Paper,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
  Badge
} from '@mui/material';
import { 
  FamilyRestroom, 
  Assignment, 
  Schedule,
  TrendingUp,
  Message,
  Event,
  Grade,
  Person,
  CalendarToday,
  Phone,
  Email
} from '@mui/icons-material';
import PageLayout from '../../components/layout/PageLayout';
import StatCard from '../../components/ui/StatCard';
import { useAuth } from '../../contexts/AuthContext';

const ParentDashboard: React.FC = () => {
  const { user } = useAuth();

  const childrenStats = [
    { label: 'Children Enrolled', value: '2', icon: <Person />, color: 'primary' as const },
    { label: 'Active Assignments', value: '8', icon: <Assignment />, color: 'warning' as const },
    { label: 'Average Grades', value: 'B+', icon: <Grade />, color: 'success' as const },
    { label: 'Attendance Rate', value: '96%', icon: <TrendingUp />, color: 'info' as const }
  ];

  const children = [
    {
      name: 'Emma Johnson',
      age: 14,
      grade: 'Grade 9',
      school: 'Central High School',
      recentGrades: [87, 92, 89, 94],
      attendance: 98,
      upcomingEvents: 2
    },
    {
      name: 'Luke Johnson',
      age: 11,
      grade: 'Grade 6',
      school: 'Riverside Elementary',
      recentGrades: [95, 88, 91, 86],
      attendance: 94,
      upcomingEvents: 1
    }
  ];

  const upcomingEvents = [
    { title: 'Parent-Teacher Conference', child: 'Emma Johnson', date: 'Tomorrow', time: '3:00 PM', type: 'meeting' },
    { title: 'Science Fair Presentation', child: 'Luke Johnson', date: 'Friday', time: '10:00 AM', type: 'event' },
    { title: 'Math Test', child: 'Emma Johnson', date: 'Monday', time: '9:00 AM', type: 'assignment' }
  ];

  const recentMessages = [
    { from: 'Ms. Sarah Davis (Math Teacher)', message: 'Emma did excellent work on her algebra project!', time: '2 hours ago', child: 'Emma Johnson' },
    { from: 'Mr. Peter Wilson (Science)', message: 'Reminder: Science fair project due Friday', time: '1 day ago', child: 'Luke Johnson' },
    { from: 'School Administration', message: 'School will be closed next Monday for professional development', time: '2 days ago', child: 'Both children' }
  ];

  const calculateAverage = (grades: number[]) => {
    return grades.length > 0 ? Math.round(grades.reduce((a, b) => a + b, 0) / grades.length) : 0;
  };

  return (
    <PageLayout fullHeight>
      <Box sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
        {/* Welcome Header */}
        <Box sx={{ 
          background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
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
                <FamilyRestroom fontSize="large" />
              </Avatar>
              <Box>
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                  Family Dashboard
                </Typography>
                <Typography variant="h6" sx={{ opacity: 0.9 }}>
                  Welcome back, {user?.name || 'Parent'}! Stay connected with your children's education
                </Typography>
              </Box>
            </Box>
            <Box display="flex" gap={2} flexWrap="wrap">
              <Chip 
                label={`Parent of ${children.length}`} 
                sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
                icon={<FamilyRestroom sx={{ color: 'white !important' }} />}
              />
              <Chip 
                label="Active Guardian" 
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
          {childrenStats.map((stat, index) => (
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
            {/* Children Overview */}
            <Card sx={{ mb: 3, borderRadius: 3, overflow: 'hidden' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight="bold" mb={3}>
                  Children Progress
                </Typography>
                {children.map((child, index) => (
                  <Paper key={index} sx={{ p: 3, mb: 3, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                    <Box display="flex" alignItems="center" gap={2} mb={2}>
                      <Avatar sx={{ bgcolor: 'primary.main', width: 50, height: 50 }}>
                        {child.name[0]}
                      </Avatar>
                      <Box flexGrow={1}>
                        <Typography variant="h6" fontWeight="bold">
                          {child.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {child.grade} • {child.school}
                        </Typography>
                      </Box>
                      {child.upcomingEvents > 0 && (
                        <Badge badgeContent={child.upcomingEvents} color="warning">
                          <Event />
                        </Badge>
                      )}
                    </Box>
                    
                    <Box sx={{ mb: 2 }}>
                      <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                        <Typography variant="body2" fontWeight="medium">
                          Recent Average: {calculateAverage(child.recentGrades)}%
                        </Typography>
                        <Chip 
                          label={calculateAverage(child.recentGrades) >= 90 ? 'Excellent' : 
                                 calculateAverage(child.recentGrades) >= 80 ? 'Good' : 'Needs Improvement'}
                          color={calculateAverage(child.recentGrades) >= 90 ? 'success' : 
                                 calculateAverage(child.recentGrades) >= 80 ? 'primary' : 'warning'}
                          size="small"
                        />
                      </Box>
                      <LinearProgress 
                        variant="determinate" 
                        value={calculateAverage(child.recentGrades)} 
                        sx={{ height: 8, borderRadius: 4 }}
                      />
                    </Box>

                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2">
                        Attendance: {child.attendance}%
                      </Typography>
                      <Box display="flex" gap={1}>
                        <Button size="small" variant="outlined" startIcon={<Message />}>
                          Messages
                        </Button>
                        <Button size="small" variant="outlined" startIcon={<Grade />}>
                          Grades
                        </Button>
                      </Box>
                    </Box>
                  </Paper>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card sx={{ mb: 3, borderRadius: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight="bold" mb={3}>
                  Quick Actions
                </Typography>
                <Box sx={{ 
                  display: 'grid', 
                  gridTemplateColumns: { xs: '1fr 1fr', sm: '1fr 1fr 1fr' },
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
                    <Message />
                    Contact Teachers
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
                    <CalendarToday />
                    View Schedule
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
                    <Phone />
                    Emergency Contact
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Box>

          {/* Right Column */}
          <Box>
            {/* Upcoming Events */}
            <Card sx={{ mb: 3, borderRadius: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight="bold" mb={3}>
                  Upcoming Events
                </Typography>
                {upcomingEvents.map((event, index) => (
                  <Box key={index} sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 2, 
                    p: 2, 
                    borderRadius: 2,
                    bgcolor: event.type === 'meeting' ? 'primary.50' : 
                             event.type === 'assignment' ? 'warning.50' : 'success.50',
                    border: '1px solid',
                    borderColor: event.type === 'meeting' ? 'primary.200' : 
                                 event.type === 'assignment' ? 'warning.200' : 'success.200',
                    mb: 2 
                  }}>
                    <Box sx={{ 
                      width: 50, 
                      height: 50, 
                      borderRadius: 2, 
                      bgcolor: event.type === 'meeting' ? 'primary.main' : 
                               event.type === 'assignment' ? 'warning.main' : 'success.main', 
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {event.type === 'meeting' && <Schedule sx={{ color: 'white' }} />}
                      {event.type === 'assignment' && <Assignment sx={{ color: 'white' }} />}
                      {event.type === 'event' && <Event sx={{ color: 'white' }} />}
                    </Box>
                    <Box flexGrow={1}>
                      <Typography variant="subtitle2" fontWeight="bold">
                        {event.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {event.child}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {event.date} at {event.time}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </CardContent>
            </Card>

            {/* Recent Messages */}
            <Card sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                  <Typography variant="h6" fontWeight="bold">
                    Recent Messages
                  </Typography>
                  <Badge badgeContent={recentMessages.length} color="primary">
                    <Email />
                  </Badge>
                </Box>
                <List disablePadding>
                  {recentMessages.map((message, index) => (
                    <React.Fragment key={index}>
                      <ListItem disablePadding sx={{ py: 1 }}>
                        <ListItemAvatar>
                          <Avatar sx={{ 
                            width: 40, 
                            height: 40, 
                            bgcolor: 'secondary.main',
                            fontSize: '0.875rem'
                          }}>
                            {message.from[0]}
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={message.from}
                          secondary={
                            <Box>
                              <Typography variant="body2" sx={{ mb: 0.5 }}>
                                {message.message}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {message.child} • {message.time}
                              </Typography>
                            </Box>
                          }
                          primaryTypographyProps={{ variant: 'subtitle2', fontWeight: 'medium' }}
                        />
                      </ListItem>
                      {index < recentMessages.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Box>
    </PageLayout>
  );
};

export default ParentDashboard;