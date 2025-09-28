import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Box,
  useTheme,
  useMediaQuery,
  Divider,
  Avatar
} from '@mui/material';
import {
  School,
  Dashboard,
  Assignment,
  LibraryBooks,
  Analytics,
  Settings,
  Logout,
  Menu,
  Close,
  Person
} from '@mui/icons-material';

const ResponsiveNavigation: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);
  
  // Close mobile menu on resize to desktop
  useEffect(() => {
    if (!isMobile && mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  }, [isMobile, mobileMenuOpen]);

  // Get role-specific menu items
  const getRoleSpecificMenuItems = () => {
    const baseItems = [
      { path: '/study', label: 'Study', icon: School },
      { path: '/assessment', label: 'Assessments', icon: Assignment },
      { path: '/library', label: 'Library', icon: LibraryBooks },
      { path: '/analytics', label: 'Analytics', icon: Analytics },
      { path: '/settings', label: 'Settings', icon: Settings },
    ];

    // Add role-specific dashboard path
    const dashboardItem = user?.role 
      ? { path: `/dashboard/${user.role}`, label: 'Dashboard', icon: Dashboard }
      : { path: '/dashboard', label: 'Dashboard', icon: Dashboard };

    return [dashboardItem, ...baseItems];
  };

  const menuItems = getRoleSpecificMenuItems();

  const handleNavigation = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/login');
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  // Don't show navigation on login/register pages
  if (location.pathname === '/login' || location.pathname === '/register') {
    return null;
  }

  return (
    <>
      <AppBar 
        position="sticky" 
        elevation={0}
        sx={{
          backgroundColor: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)', // Safari support
          borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
          color: 'text.primary'
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          {/* Brand */}
          <Box 
            display="flex" 
            alignItems="center" 
            gap={1}
            sx={{ cursor: 'pointer' }}
            onClick={() => handleNavigation('/dashboard')}
          >
            <School color="primary" sx={{ fontSize: { xs: 28, sm: 32 } }} />
            <Typography 
              variant="h6" 
              component="div" 
              sx={{ 
                fontWeight: 700,
                fontSize: { xs: '0.9rem', sm: '1.25rem' },
                display: { xs: 'none', sm: 'block' }
              }}
            >
              Universal Learning Platform
            </Typography>
            <Typography 
              variant="h6" 
              component="div" 
              sx={{ 
                fontWeight: 700,
                display: { xs: 'block', sm: 'none' }
              }}
            >
              ULP
            </Typography>
          </Box>

          {/* Desktop Navigation */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Button
                  key={item.path}
                  onClick={() => handleNavigation(item.path)}
                  startIcon={<Icon />}
                  variant={isActive ? 'contained' : 'text'}
                  size="medium"
                  sx={{
                    textTransform: 'none',
                    fontWeight: 500,
                    borderRadius: 2,
                    px: 2,
                    minWidth: 'auto',
                    ...(isActive && {
                      backgroundColor: 'primary.main',
                      color: 'white'
                    })
                  }}
                >
                  {item.label}
                </Button>
              );
            })}
            
            <IconButton
              onClick={handleLogout}
              color="inherit"
              sx={{ 
                ml: 1,
                '&:hover': {
                  backgroundColor: 'error.main',
                  color: 'white'
                }
              }}
              aria-label="Logout"
            >
              <Logout />
            </IconButton>
          </Box>

          {/* Mobile Menu Toggle */}
          <IconButton
            edge="end"
            color="inherit"
            aria-label="menu"
            onClick={toggleMobileMenu}
            sx={{ display: { xs: 'block', md: 'none' } }}
          >
            {mobileMenuOpen ? <Close /> : <Menu />}
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={toggleMobileMenu}
        ModalProps={{
          keepMounted: true // Better mobile performance
        }}
        PaperProps={{
          sx: {
            width: 280,
            backgroundColor: 'background.paper',
            backgroundImage: 'none'
          }
        }}
      >
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar sx={{ bgcolor: 'primary.main' }}>
            <Person />
          </Avatar>
          <Box>
            <Typography variant="subtitle1" fontWeight={600}>
              {user?.name || 'User'}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {user?.email || 'user@example.com'}
            </Typography>
          </Box>
        </Box>
        
        <Divider />
        
        <List sx={{ flex: 1 }}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <ListItem key={item.path} disablePadding>
                <ListItemButton 
                  onClick={() => handleNavigation(item.path)}
                  selected={isActive}
                  sx={{
                    borderRadius: 1,
                    mx: 1,
                    '&.Mui-selected': {
                      backgroundColor: 'primary.main',
                      color: 'white',
                      '& .MuiListItemIcon-root': {
                        color: 'white'
                      },
                      '&:hover': {
                        backgroundColor: 'primary.dark'
                      }
                    }
                  }}
                >
                  <ListItemIcon>
                    <Icon />
                  </ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
        
        <Divider />
        
        <Box sx={{ p: 2 }}>
          <Button
            fullWidth
            onClick={handleLogout}
            startIcon={<Logout />}
            variant="outlined"
            color="error"
            sx={{
              textTransform: 'none',
              fontWeight: 500
            }}
          >
            Logout
          </Button>
        </Box>
      </Drawer>
    </>
  );
};

export default ResponsiveNavigation;