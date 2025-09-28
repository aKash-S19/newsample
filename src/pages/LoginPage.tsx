import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import {
  Box,
  Button,
  TextField,
  FormControlLabel,
  Checkbox,
  Alert,
  IconButton,
  InputAdornment,
  Card,
  CardContent,
  Typography,
  Chip,
  Divider
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  School,
  VoiceChat,
  Login as LoginIcon,
  PersonAdd
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { useAuth, DEMO_CREDENTIALS } from '../contexts/AuthContext';
import { useAccessibility } from '../contexts/AccessibilityContext';
import PageLayout from '../components/layout/PageLayout';

interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

const LoginCard = styled(Card)(() => ({
  maxWidth: 'min(450px, 90vw)',
  width: '100%',
  backdropFilter: 'blur(20px)',
  backgroundColor: 'rgba(255, 255, 255, 0.95)',
  border: '1px solid rgba(15, 23, 42, 0.08)',
  borderRadius: 'clamp(16px, 2vw, 24px)',
  boxShadow: '0 8px 32px -8px rgba(15, 23, 42, 0.12), 0 0 0 1px rgba(255, 255, 255, 0.05)',
  overflow: 'visible',
  position: 'relative',
  margin: 'auto',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 'clamp(4px, 0.5vw, 6px)',
    borderRadius: 'clamp(16px, 2vw, 24px) clamp(16px, 2vw, 24px) 0 0',
    background: 'linear-gradient(90deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%)',
    zIndex: 1
  }
}));

const DemoGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: theme.spacing(3),
  marginTop: theme.spacing(4),
  maxWidth: 900,
  width: '100%'
}));

const DemoCard = styled(Card)(() => ({
  position: 'relative',
  cursor: 'pointer',
  transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
  backgroundColor: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(15, 23, 42, 0.08)',
  borderRadius: 16,
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 10px 25px -3px rgba(15, 23, 42, 0.12), 0 4px 6px -2px rgba(15, 23, 42, 0.08)',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
  }
}));

const BrandHeader = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: 'clamp(1rem, 3vw, 2rem)',
  textAlign: 'center',
  '& .brand-icon': {
    fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
    marginRight: 'clamp(0.75rem, 1.5vw, 1rem)',
    background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  }
}));

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, error, isLoading } = useAuth();
  const { speak, announceToScreenReader } = useAccessibility();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch
  } = useForm<LoginFormData>({
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false
    }
  });

  const watchedEmail = watch('email');
  const watchedPassword = watch('password');

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data.email, data.password);
      announceToScreenReader('Login successful. Redirecting to dashboard.');
      navigate('/dashboard');
    } catch (error) {
      announceToScreenReader('Login failed. Please check your credentials and try again.');
    }
  };

  const handleDemoLogin = (role: keyof typeof DEMO_CREDENTIALS) => {
    const credentials = DEMO_CREDENTIALS[role];
    setValue('email', credentials.email);
    setValue('password', credentials.password);
    announceToScreenReader(`Demo credentials loaded for ${role}. Click login to continue.`);
  };

  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword);
    announceToScreenReader(showPassword ? 'Password hidden' : 'Password visible');
  };

  const speakInstructions = () => {
    const instructions = `
      Welcome to the Universal Learning Platform login page. 
      This form has email and password fields. 
      You can use demo credentials by clicking on any of the demo user buttons below the form.
      The platform supports voice navigation, screen readers, and other accessibility features.
      Press Alt+A to access the accessibility menu at any time.
    `;
    speak(instructions);
  };

  const isFormValid = watchedEmail && watchedPassword;

  return (
    <PageLayout 
      fullHeight
      background="gradient"
      centered
    >
      <Box 
        sx={{ 
          width: '100%', 
          height: '100vh',
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center',
          justifyContent: 'center',
          px: { xs: 2, sm: 4, md: 6 },
          py: { xs: 2, sm: 3, md: 4 },
          boxSizing: 'border-box',
          overflow: 'auto'
        }}
      >
        {/* Brand Header */}
        <BrandHeader>
          <School className="brand-icon" />
          <Box>
            <Typography 
              component="h1" 
              fontWeight="bold" 
              sx={{ 
                fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                lineHeight: 1.2,
                background: 'linear-gradient(135deg, #1e293b 0%, #475569 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                mb: 0.5
              }}
            >
              Universal Learning
            </Typography>
            <Typography 
              sx={{ 
                fontSize: 'clamp(0.875rem, 2vw, 1.25rem)',
                color: 'text.secondary' 
              }} 
              textAlign="center"
            >
              Accessible Learning for Everyone
            </Typography>
          </Box>
        </BrandHeader>

        {/* Voice Instructions Button */}
        <Button
          variant="outlined"
          size="medium"
          startIcon={<VoiceChat />}
          onClick={speakInstructions}
          sx={{ 
            mb: 'clamp(1.5rem, 3vw, 2rem)',
            fontSize: 'clamp(0.8rem, 1.5vw, 1rem)',
            px: 'clamp(1rem, 2vw, 1.5rem)'
          }}
        >
          Hear Instructions
        </Button>

        {/* Login Form */}
        <LoginCard>
          <CardContent sx={{ p: 'clamp(1.5rem, 4vw, 2rem)' }}>
            <Typography 
              component="h2" 
              fontWeight="bold" 
              textAlign="center" 
              sx={{ 
                fontSize: 'clamp(1.25rem, 3vw, 1.5rem)',
                mb: 'clamp(1.5rem, 3vw, 2rem)'
              }}
            >
              Sign In to Your Account
            </Typography>

            {error && (
              <Alert 
                severity="error" 
                sx={{ 
                  mb: 'clamp(1.5rem, 3vw, 2rem)', 
                  borderRadius: 2,
                  fontSize: 'clamp(0.8rem, 1.5vw, 0.875rem)'
                }}
              >
                {error}
              </Alert>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <Box mb="clamp(1rem, 2.5vw, 1.5rem)">
                <TextField
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Please enter a valid email address'
                    }
                  })}
                  fullWidth
                  label="Email Address"
                  type="email"
                  autoComplete="email"
                  autoFocus
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      height: 'clamp(48px, 6vw, 56px)'
                    },
                    '& .MuiInputLabel-root': {
                      fontSize: 'clamp(0.875rem, 1.5vw, 1rem)'
                    }
                  }}
                />
              </Box>

              <Box mb="clamp(1rem, 2.5vw, 1.5rem)">
                <TextField
                  {...register('password', { 
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters'
                    }
                  })}
                  fullWidth
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  error={!!errors.password}
                  helperText={errors.password?.message}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={handleTogglePasswordVisibility}
                          edge="end"
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          sx={{ 
                            '& .MuiSvgIcon-root': { 
                              fontSize: 'clamp(1.25rem, 2vw, 1.5rem)' 
                            } 
                          }}
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      height: 'clamp(48px, 6vw, 56px)'
                    },
                    '& .MuiInputLabel-root': {
                      fontSize: 'clamp(0.875rem, 1.5vw, 1rem)'
                    }
                  }}
                />
              </Box>

              <FormControlLabel
                control={
                  <Checkbox
                    {...register('rememberMe')}
                    color="primary"
                  />
                }
                label={
                  <Typography sx={{ fontSize: 'clamp(0.8rem, 1.5vw, 0.875rem)' }}>
                    Remember me
                  </Typography>
                }
                sx={{ mb: 'clamp(1.5rem, 3vw, 2rem)', color: 'text.secondary' }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={isLoading || !isFormValid}
                startIcon={<LoginIcon />}
                sx={{ 
                  mb: 'clamp(1.5rem, 3vw, 2rem)',
                  height: 'clamp(48px, 6vw, 56px)',
                  fontSize: 'clamp(0.9rem, 1.8vw, 1.1rem)',
                  borderRadius: 2
                }}
              >
                {isLoading ? 'Signing In...' : 'Sign In'}
              </Button>

              <Divider sx={{ my: 'clamp(1rem, 2vw, 1.5rem)' }}>
                <Typography 
                  variant="body2" 
                  color="text.secondary"
                  sx={{ fontSize: 'clamp(0.75rem, 1.5vw, 0.875rem)' }}
                >
                  or
                </Typography>
              </Divider>

              <Button
                component={Link}
                to="/register"
                fullWidth
                variant="outlined"
                size="large"
                startIcon={<PersonAdd />}
                sx={{ 
                  height: 'clamp(44px, 5.5vw, 48px)',
                  textTransform: 'none',
                  borderRadius: 2,
                  fontSize: 'clamp(0.85rem, 1.6vw, 1rem)'
                }}
              >
                Create New Account
              </Button>
            </form>
          </CardContent>
        </LoginCard>

        {/* Demo Credentials */}
        <Box 
          mt="clamp(2rem, 5vw, 4rem)"
          width="100%"
          sx={{
            display: { xs: 'none', md: 'block' },
            maxWidth: 'min(1200px, 95vw)',
            mx: 'auto'
          }}
        >
          <Typography 
            textAlign="center" 
            color="text.primary"
            sx={{ 
              fontSize: 'clamp(1.125rem, 2.5vw, 1.5rem)',
              fontWeight: 600,
              mb: 'clamp(1.5rem, 3vw, 2rem)'
            }}
          >
            Try Demo Accounts
          </Typography>
          
          <DemoGrid>
            {Object.entries(DEMO_CREDENTIALS).map(([role, credentials]) => (
              <DemoCard key={role} onClick={() => handleDemoLogin(role as keyof typeof DEMO_CREDENTIALS)}>
                <CardContent sx={{ p: 'clamp(1rem, 2.5vw, 1.5rem)' }}>
                  <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                    <Typography 
                      fontWeight="bold" 
                      color="primary"
                      sx={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)' }}
                    >
                      {role.charAt(0).toUpperCase() + role.slice(1)} Demo
                    </Typography>
                    <Chip 
                      label="Try Now" 
                      size="small" 
                      color="primary" 
                      variant="outlined"
                      sx={{ 
                        fontSize: 'clamp(0.7rem, 1.2vw, 0.75rem)',
                        height: 'clamp(24px, 3vw, 32px)'
                      }}
                    />
                  </Box>
                  
                  <Typography 
                    color="text.secondary" 
                    mb={2}
                    sx={{ fontSize: 'clamp(0.8rem, 1.5vw, 0.875rem)' }}
                  >
                    {credentials.email}
                  </Typography>
                  
                  <Typography 
                    color="text.secondary"
                    sx={{ fontSize: 'clamp(0.8rem, 1.5vw, 0.875rem)' }}
                  >
                    Experience the platform as a {role} with full access to features and sample data.
                  </Typography>
                </CardContent>
              </DemoCard>
            ))}
          </DemoGrid>
        </Box>

        {/* Mobile Demo Accounts */}
        <Box 
          mt="clamp(1.5rem, 4vw, 2rem)" 
          width="100%"
          sx={{
            display: { xs: 'block', md: 'none' },
            maxWidth: 'min(450px, 90vw)',
            mx: 'auto'
          }}
        >
          <Typography 
            textAlign="center" 
            color="text.primary"
            sx={{ 
              fontSize: 'clamp(1rem, 3vw, 1.125rem)',
              fontWeight: 600,
              mb: 'clamp(1rem, 2vw, 1.5rem)'
            }}
          >
            Try Demo Accounts
          </Typography>
          
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
            {Object.entries(DEMO_CREDENTIALS).map(([role]) => (
              <Chip
                key={role}
                label={`${role.charAt(0).toUpperCase() + role.slice(1)} Demo`}
                onClick={() => handleDemoLogin(role as keyof typeof DEMO_CREDENTIALS)}
                color="primary"
                variant="outlined"
                sx={{ 
                  cursor: 'pointer',
                  fontSize: 'clamp(0.75rem, 2vw, 0.875rem)',
                  height: 'clamp(28px, 4vw, 36px)',
                  '&:hover': {
                    backgroundColor: 'primary.light',
                    color: 'white'
                  }
                }}
              />
            ))}
          </Box>
        </Box>
      </Box>
    </PageLayout>
  );
};

export default LoginPage;