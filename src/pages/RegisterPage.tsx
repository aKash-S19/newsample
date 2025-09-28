import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { 
  Container,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  Stepper,
  Step,
  StepLabel,
  Checkbox,
  FormControlLabel
} from '@mui/material';
import { School, PersonAdd, ChevronLeft, ChevronRight } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { useAccessibility } from '../contexts/AccessibilityContext';
import PageLayout from '../components/layout/PageLayout';
import type { DisabilityProfile, AccessibilityPreferences } from '../types';

interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: 'student' | 'parent' | 'teacher';
  age?: number;
}

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { register: registerUser, error, isLoading } = useAuth();
  const { announceToScreenReader } = useAccessibility();
  const [activeStep, setActiveStep] = useState(0);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm<RegisterFormData>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: 'student'
    }
  });

  const watchedRole = watch('role');

  const steps = [
    'Basic Information',
    'Accessibility Preferences',
    'Complete Registration'
  ];

  const onSubmit = async (data: RegisterFormData) => {
    try {
      const { confirmPassword, ...userData } = data;
      
      await registerUser({
        ...userData,
        disabilityProfile: {} as DisabilityProfile,
        accessibilityPreferences: {} as AccessibilityPreferences
      });
      
      announceToScreenReader('Registration successful! Welcome to the Universal Learning Platform.');
      navigate('/dashboard');
    } catch (error) {
      announceToScreenReader('Registration failed. Please check your information and try again.');
    }
  };

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
    announceToScreenReader(`Step ${activeStep + 2} of ${steps.length}: ${steps[activeStep + 1]}`);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
    announceToScreenReader(`Step ${activeStep} of ${steps.length}: ${steps[activeStep - 1]}`);
  };

  const renderStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <Box display="flex" flexDirection="column" gap={3}>
            <TextField
              {...register('name', { required: 'Full name is required' })}
              label="Full Name"
              type="text"
              error={!!errors.name}
              helperText={errors.name?.message}
              autoComplete="name"
              autoFocus
              fullWidth
              variant="outlined"
            />

            <TextField
              {...register('email', { 
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address'
                }
              })}
              label="Email Address"
              type="email"
              error={!!errors.email}
              helperText={errors.email?.message}
              autoComplete="email"
              fullWidth
              variant="outlined"
            />

            <FormControl fullWidth variant="outlined" error={!!errors.role}>
              <InputLabel id="role-label">I am a...</InputLabel>
              <Select
                {...register('role')}
                labelId="role-label"
                label="I am a..."
                defaultValue="student"
              >
                <MenuItem value="student">Student</MenuItem>
                <MenuItem value="parent">Parent/Guardian</MenuItem>
                <MenuItem value="teacher">Teacher/Educator</MenuItem>
              </Select>
            </FormControl>

            {watchedRole === 'student' && (
              <TextField
                {...register('age', { min: 5, max: 100 })}
                label="Age"
                type="number"
                error={!!errors.age}
                helperText={errors.age?.message}
                fullWidth
                variant="outlined"
                inputProps={{ min: 5, max: 100 }}
              />
            )}

            <TextField
              {...register('password', { 
                required: 'Password is required',
                minLength: { value: 8, message: 'Password must be at least 8 characters' },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                  message: 'Password must contain uppercase, lowercase, and number'
                }
              })}
              label="Password"
              type="password"
              error={!!errors.password}
              helperText={errors.password?.message || "Must contain uppercase, lowercase, and number"}
              autoComplete="new-password"
              fullWidth
              variant="outlined"
            />

            <TextField
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: (value) => value === watch('password') || 'Passwords do not match'
              })}
              label="Confirm Password"
              type="password"
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword?.message}
              autoComplete="new-password"
              fullWidth
              variant="outlined"
            />
          </Box>
        );
      
      case 1:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Accessibility Preferences
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              These settings help us create a personalized learning experience for you.
              You can change these anytime in settings.
            </Typography>
            
            <Alert severity="info" sx={{ mb: 3 }}>
              Don't worry if you're not sure about these options now. 
              Our platform will guide you through discovering what works best for you.
            </Alert>

            <Box display="flex" flexDirection="column" gap={2}>
              {[
                'I use a screen reader',
                'I prefer high contrast displays',
                'I have difficulty with fine motor control',
                'I learn better with audio descriptions',
                'I prefer reduced motion and animations',
                'I use voice navigation'
              ].map((option, index) => (
                <FormControlLabel
                  key={index}
                  control={<Checkbox />}
                  label={option}
                />
              ))}
            </Box>
          </Box>
        );
      
      case 2:
        return (
          <Box textAlign="center">
            <PersonAdd sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              Ready to Start Learning!
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              You're all set to begin your personalized learning journey.
              Click "Create Account" to complete your registration.
            </Typography>
            
            <Alert severity="success">
              Welcome to the Universal Learning Platform - where every learner succeeds!
            </Alert>
          </Box>
        );
      
      default:
        return null;
    }
  };

  return (
    <PageLayout fullHeight centered background="gradient">
      <Container 
        maxWidth="md" 
        sx={{ 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100%',
          py: 2
        }}
      >
        {/* Header */}
        <Box textAlign="center" mb={4}>
          <School sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
            Join Universal Learning Platform
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Create your accessible learning account
          </Typography>
        </Box>

        <Card sx={{ maxWidth: 600, mx: 'auto' }}>
          <CardContent sx={{ p: 4 }}>
            {/* Progress indicator */}
            <Box mb={4}>
              <Stepper activeStep={activeStep} alternativeLabel>
                {steps.map((step) => (
                  <Step key={step}>
                    <StepLabel>{step}</StepLabel>
                  </Step>
                ))}
              </Stepper>
            </Box>

            {/* Error message */}
            {error && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {error}
              </Alert>
            )}

            {/* Step content */}
            <form onSubmit={handleSubmit(onSubmit)}>
              <Box mb={4}>
                {renderStepContent(activeStep)}
              </Box>

              {/* Navigation buttons */}
              <Box display="flex" flexDirection={{ xs: 'column', sm: 'row' }} gap={2}>
                {activeStep > 0 && (
                  <Button
                    type="button"
                    onClick={handleBack}
                    variant="outlined"
                    startIcon={<ChevronLeft />}
                    sx={{ order: { xs: 2, sm: 1 } }}
                  >
                    Back
                  </Button>
                )}
                
                {activeStep === steps.length - 1 ? (
                  <Button
                    type="submit"
                    disabled={isLoading}
                    variant="contained"
                    size="large"
                    sx={{ 
                      flexGrow: 1, 
                      order: { xs: 1, sm: 2 },
                      minHeight: 48
                    }}
                  >
                    {isLoading ? 'Creating Account...' : 'Create Account'}
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={handleNext}
                    variant="contained"
                    size="large"
                    endIcon={<ChevronRight />}
                    sx={{ 
                      flexGrow: 1, 
                      order: { xs: 1, sm: 2 },
                      minHeight: 48
                    }}
                  >
                    Next
                  </Button>
                )}
              </Box>
            </form>

            {/* Login link */}
            <Box textAlign="center" mt={4} pt={2} borderTop={1} borderColor="divider">
              <Link
                to="/login"
                style={{ 
                  color: 'inherit',
                  textDecoration: 'none',
                  fontWeight: 500
                }}
              >
                <Typography 
                  variant="body2" 
                  color="primary"
                  sx={{ 
                    '&:hover': { 
                      textDecoration: 'underline' 
                    } 
                  }}
                >
                  Already have an account? Sign in here
                </Typography>
              </Link>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </PageLayout>
  );
};

export default RegisterPage;