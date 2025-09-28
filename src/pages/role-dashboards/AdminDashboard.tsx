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
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  ListItemSecondaryAction,
  IconButton,
  Divider
} from '@mui/material';
import { 
  AdminPanelSettings, 
  People, 
  BarChart,
  Security,
  Settings,
  Notifications,
  PersonAdd,
  SchoolOutlined,
  TrendingUp,
  Warning,
  CheckCircle,
  Error,
  MoreVert
} from '@mui/icons-material';
import PageLayout from '../../components/layout/PageLayout';
import StatCard from '../../components/ui/StatCard';
import { useAuth } from '../../contexts/AuthContext';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();

  const adminStats = [
    { label: 'Total Users', value: '2,847', icon: <People />, color: 'primary' as const },
    { label: 'Active Teachers', value: '156', icon: <SchoolOutlined />, color: 'info' as const },
    { label: 'System Uptime', value: '99.9%', icon: <TrendingUp />, color: 'success' as const },
    { label: 'Pending Issues', value: '12', icon: <Warning />, color: 'warning' as const }
  ];

  const systemAlerts = [
    { message: 'Database backup completed successfully', type: 'success', time: '2 hours ago' },
    { message: 'Server maintenance scheduled for tonight', type: 'info', time: '4 hours ago' },
    { message: 'High memory usage detected on server 2', type: 'warning', time: '6 hours ago' },
    { message: 'User registration spike detected', type: 'info', time: '1 day ago' }
  ];

  const recentActivities = [
    { action: 'New teacher registered', user: 'Dr. Sarah Wilson', time: '15 mins ago' },
    { action: 'Course content updated', user: 'Prof. Michael Brown', time: '1 hour ago' },
    { action: 'Student bulk import completed', user: 'System Admin', time: '2 hours ago' },
    { action: 'Security policy updated', user: 'Admin Panel', time: '1 day ago' }
  ];

  const pendingActions = [
    { title: 'Teacher Verification Requests', count: 8, priority: 'high' },
    { title: 'Course Approval Queue', count: 15, priority: 'medium' },
    { title: 'Student Account Reviews', count: 23, priority: 'low' },
    { title: 'System Update Available', count: 1, priority: 'high' }
  ];

  return (
    <PageLayout fullHeight>
      <Box sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
        {/* Welcome Header */}
        <Box sx={{ 
          background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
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
                <AdminPanelSettings fontSize="large" />
              </Avatar>
              <Box>
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                  System Control Panel
                </Typography>
                <Typography variant="h6" sx={{ opacity: 0.9 }}>
                  Welcome back, {user?.name || 'Administrator'}
                </Typography>
              </Box>
            </Box>
            <Box display="flex" gap={2} flexWrap="wrap">
              <Chip 
                label="Super Admin" 
                sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
                icon={<Security sx={{ color: 'white !important' }} />}
              />
              <Chip 
                label="Full Access" 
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
          {adminStats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </Box>

        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
          gap: 4 
        }}>
          {/* Left Column */}
          <Box>
            {/* Quick Actions */}
            <Card sx={{ mb: 3, borderRadius: 3, overflow: 'hidden' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight="bold" mb={3}>
                  Admin Actions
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
                    <PersonAdd />
                    Add Users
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
                    <BarChart />
                    Analytics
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
                    <Settings />
                    System Settings
                  </Button>
                </Box>
              </CardContent>
            </Card>

            {/* Pending Actions */}
            <Card sx={{ mb: 3, borderRadius: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight="bold" mb={3}>
                  Pending Actions
                </Typography>
                {pendingActions.map((action, index) => (
                  <Paper key={index} sx={{ 
                    p: 3, 
                    mb: 2, 
                    borderRadius: 2, 
                    border: '1px solid', 
                    borderColor: action.priority === 'high' ? 'error.main' : 
                                action.priority === 'medium' ? 'warning.main' : 'grey.300'
                  }}>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Box>
                        <Typography variant="subtitle1" fontWeight="bold">
                          {action.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {action.count} items requiring attention
                        </Typography>
                      </Box>
                      <Chip 
                        label={action.priority}
                        color={
                          action.priority === 'high' ? 'error' :
                          action.priority === 'medium' ? 'warning' : 'default'
                        }
                        size="small"
                      />
                    </Box>
                  </Paper>
                ))}
              </CardContent>
            </Card>
          </Box>

          {/* Right Column */}
          <Box>
            {/* System Alerts */}
            <Card sx={{ mb: 3, borderRadius: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                  <Typography variant="h6" fontWeight="bold">
                    System Alerts
                  </Typography>
                  <IconButton size="small">
                    <Notifications />
                  </IconButton>
                </Box>
                {systemAlerts.map((alert, index) => (
                  <Box key={index} sx={{ 
                    display: 'flex', 
                    alignItems: 'flex-start', 
                    gap: 2, 
                    p: 2, 
                    borderRadius: 2,
                    bgcolor: alert.type === 'success' ? 'success.50' : 
                             alert.type === 'warning' ? 'warning.50' : 'info.50',
                    border: '1px solid',
                    borderColor: alert.type === 'success' ? 'success.200' : 
                                 alert.type === 'warning' ? 'warning.200' : 'info.200',
                    mb: 2 
                  }}>
                    <Box sx={{ mt: 0.5 }}>
                      {alert.type === 'success' && <CheckCircle color="success" />}
                      {alert.type === 'warning' && <Warning color="warning" />}
                      {alert.type === 'info' && <Notifications color="info" />}
                      {alert.type === 'error' && <Error color="error" />}
                    </Box>
                    <Box flexGrow={1}>
                      <Typography variant="body2" fontWeight="bold">
                        {alert.message}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {alert.time}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </CardContent>
            </Card>

            {/* Recent Activities */}
            <Card sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight="bold" mb={3}>
                  Recent Activities
                </Typography>
                <List disablePadding>
                  {recentActivities.map((activity, index) => (
                    <React.Fragment key={index}>
                      <ListItem disablePadding sx={{ py: 1 }}>
                        <ListItemAvatar>
                          <Avatar sx={{ 
                            width: 40, 
                            height: 40, 
                            bgcolor: 'primary.main',
                            fontSize: '0.875rem'
                          }}>
                            {activity.user[0]}
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={activity.action}
                          secondary={`by ${activity.user} • ${activity.time}`}
                          primaryTypographyProps={{ variant: 'body2', fontWeight: 'medium' }}
                          secondaryTypographyProps={{ variant: 'caption' }}
                        />
                        <ListItemSecondaryAction>
                          <IconButton size="small">
                            <MoreVert />
                          </IconButton>
                        </ListItemSecondaryAction>
                      </ListItem>
                      {index < recentActivities.length - 1 && <Divider />}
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

export default AdminDashboard;