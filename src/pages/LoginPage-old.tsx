import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import {
  Visibility,
  VisibilityOff,
  School,
  AccessibilityNew,
  VoiceChat
} from '@mui/icons-material';
import { useAuth, DEMO_CREDENTIALS } from '../contexts/AuthContext';
import { useAccessibility } from '../contexts/AccessibilityContext';

interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, error, isLoading } = useAuth();
  const { speak, announceToScreenReader } = useAccessibility();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm<LoginFormData>({
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false
    }
  });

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

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary-light to-primary-dark">
      <div className="container">
        <div className="flex flex-col items-center">
          {/* Header */}
          <div className="text-center mb-6 w-full">
            <div className="flex items-center justify-center mb-4">
              <School className="text-4xl md:text-5xl text-primary-main mr-2" />
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                Universal Learning Platform
              </h1>
            </div>
            <p className="text-lg md:text-xl text-white/90 mb-2">
              Accessible Learning for Everyone
            </p>
            <button
              onClick={speakInstructions}
              className="btn btn-outline text-white border-white hover:bg-white hover:text-primary-main"
            >
              <VoiceChat className="mr-2" />
              Hear Instructions
            </button>
          </div>

          {/* Login Form */}
          <div className="card bg-white shadow-xl rounded-lg w-full max-w-md">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-center mb-4 text-gray-900" id="login-form-title">
                Sign In to Your Account
              </h2>

              {error && (
                <div className="bg-error-light border border-error-main text-error-dark px-4 py-3 rounded mb-4" role="alert" aria-live="polite">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} noValidate aria-labelledby="login-form-title">
                {/* Email field */}
                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email Address
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    id="email"
                    className={`form-input ${errors.email ? 'border-error-main' : ''}`}
                    autoComplete="email"
                    autoFocus
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="text-error-main text-sm mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Password field */}
                <div className="form-group">
                  <label htmlFor="password" className="form-label">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      {...register('password')}
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      className={`form-input pr-10 ${errors.password ? 'border-error-main' : ''}`}
                      autoComplete="current-password"
                      aria-describedby={errors.password ? 'password-error' : undefined}
                    />
                    <button
                      type="button"
                      onClick={handleTogglePasswordVisibility}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <VisibilityOff className="h-5 w-5 text-gray-400" /> : <Visibility className="h-5 w-5 text-gray-400" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p id="password-error" className="text-error-main text-sm mt-1">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {/* Remember me */}
                <div className="flex items-center mb-4">
                  <input
                    {...register('rememberMe')}
                    type="checkbox"
                    id="rememberMe"
                    className="h-4 w-4 text-primary-main focus:ring-primary-main border-gray-300 rounded"
                  />
                  <label htmlFor="rememberMe" className="ml-2 text-sm text-gray-700">
                    Remember me
                  </label>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`btn btn-primary w-full mb-4 ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isLoading ? 'Signing In...' : 'Sign In'}
                </button>

                {/* Register link */}
                <div className="text-center">
                  <Link
                    to="/register"
                    className="text-primary-main hover:text-primary-dark font-medium transition-colors duration-200"
                  >
                    Don't have an account? Sign up here
                  </Link>
                </div>
              </form>
            </div>
          </div>

          {/* Demo Credentials */}
          <div className="mt-8 w-full max-w-2xl">
            <h3 className="text-xl font-semibold text-center text-white mb-4">
              Demo Accounts (For Testing)
            </h3>
            <div className="responsive-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {Object.entries(DEMO_CREDENTIALS).map(([role, credentials]) => (
                <div key={role} className="card bg-white/95 backdrop-blur">
                  <div className="p-4 text-center">
                    <h4 className="font-bold text-gray-900 mb-2">
                      {role.charAt(0).toUpperCase() + role.slice(1)} Demo
                    </h4>
                    <p className="text-sm text-gray-600 mb-3 break-words">
                      {credentials.email}
                    </p>
                    <button
                      onClick={() => handleDemoLogin(role as keyof typeof DEMO_CREDENTIALS)}
                      className="btn btn-outline btn-sm w-full"
                    >
                      Use Demo Login
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Accessibility Features Notice */}
          <div className="mt-8 text-center text-white/90">
            <p className="flex items-center justify-center mb-2">
              <AccessibilityNew className="mr-2" />
              Accessibility Features Available
            </p>
            <p className="text-sm">
              Voice navigation, screen reader support, keyboard shortcuts, and more
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;