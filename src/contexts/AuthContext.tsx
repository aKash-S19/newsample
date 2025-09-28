import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User, DisabilityProfile, AccessibilityPreferences } from '../types';

// Demo credentials for testing
export const DEMO_CREDENTIALS = {
  student: { email: 'student@demo.com', password: 'demo123' },
  teacher: { email: 'teacher@demo.com', password: 'demo123' },
  parent: { email: 'parent@demo.com', password: 'demo123' },
  admin: { email: 'admin@demo.com', password: 'demo123' }
};

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: User }
  | { type: 'LOGIN_FAILURE'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_USER'; payload: Partial<User> }
  | { type: 'CLEAR_ERROR' };

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (userData: RegisterData) => Promise<void>;
  updateUser: (userData: Partial<User>) => void;
  clearError: () => void;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: 'student' | 'parent' | 'teacher';
  age?: number;
  disabilityProfile?: DisabilityProfile;
  accessibilityPreferences?: AccessibilityPreferences;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, isLoading: true, error: null };
    case 'LOGIN_SUCCESS':
      return { ...state, isLoading: false, user: action.payload, isAuthenticated: true, error: null };
    case 'LOGIN_FAILURE':
      return { ...state, isLoading: false, error: action.payload, isAuthenticated: false };
    case 'LOGOUT':
      return { ...state, user: null, isAuthenticated: false, error: null };
    case 'UPDATE_USER':
      return { 
        ...state, 
        user: state.user ? { ...state.user, ...action.payload } : null 
      };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
};

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null
};

// Demo users for different roles
const createDemoUser = (role: string): User => {
  const baseUser = {
    id: `demo-${role}-${Date.now()}`,
    name: `Demo ${role.charAt(0).toUpperCase() + role.slice(1)}`,
    email: DEMO_CREDENTIALS[role as keyof typeof DEMO_CREDENTIALS].email,
    role: role as 'student' | 'parent' | 'teacher' | 'admin',
    createdAt: new Date(),
    lastLogin: new Date(),
    loginStreak: Math.floor(Math.random() * 30) + 1,
    emergencyContacts: [
      {
        name: 'Emergency Contact',
        relationship: 'Guardian',
        phone: '+1-555-0123',
        email: 'emergency@demo.com',
        isPrimary: true
      }
    ]
  };

  const disabilityProfile: DisabilityProfile = {
    visual: {
      level: 'mild',
      preferredTTSVoice: 'natural-female',
      colorBlindness: 'none'
    },
    cognitive: {
      learningDifficulties: [],
      attentionSpan: 'medium',
      memoryAids: false,
      processingSpeed: 'normal'
    }
  };

  const accessibilityPreferences: AccessibilityPreferences = {
    fontSize: 16,
    highContrast: false,
    colorScheme: 'system',
    reducedMotion: false,
    screenReader: false,
    voiceNavigation: false,
    eyeTracking: false,
    switchControl: false,
    customKeyboardShortcuts: [
      { key: 'Ctrl+H', action: 'go-home', description: 'Go to dashboard' },
      { key: 'Ctrl+S', action: 'quick-search', description: 'Open quick search' }
    ],
    audioDescriptions: false,
    subtitles: false,
    signLanguageInterpretation: false
  };

  return {
    ...baseUser,
    age: role === 'student' ? 16 : undefined,
    disabilityProfile,
    accessibilityPreferences
  };
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Check for stored user on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('universalLearningUser');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        dispatch({ type: 'LOGIN_SUCCESS', payload: user });
      } catch (error) {
        localStorage.removeItem('universalLearningUser');
      }
    }
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    dispatch({ type: 'LOGIN_START' });
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check demo credentials
      const demoRole = Object.entries(DEMO_CREDENTIALS).find(
        ([, credentials]) => credentials.email === email && credentials.password === password
      );
      
      if (demoRole) {
        const user = createDemoUser(demoRole[0]);
        localStorage.setItem('universalLearningUser', JSON.stringify(user));
        dispatch({ type: 'LOGIN_SUCCESS', payload: user });
      } else {
        throw new Error('Invalid credentials. Use demo credentials: student@demo.com / demo123');
      }
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE', payload: error instanceof Error ? error.message : 'Login failed' });
      throw error;
    }
  };

  const register = async (userData: RegisterData): Promise<void> => {
    dispatch({ type: 'LOGIN_START' });
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const newUser: User = {
        id: `user-${Date.now()}`,
        name: userData.name,
        email: userData.email,
        role: userData.role,
        age: userData.age,
        disabilityProfile: userData.disabilityProfile || {
          cognitive: {
            learningDifficulties: [],
            attentionSpan: 'medium',
            memoryAids: false,
            processingSpeed: 'normal'
          }
        },
        accessibilityPreferences: userData.accessibilityPreferences || {
          fontSize: 16,
          highContrast: false,
          colorScheme: 'system',
          reducedMotion: false,
          screenReader: false,
          voiceNavigation: false,
          eyeTracking: false,
          switchControl: false,
          customKeyboardShortcuts: [],
          audioDescriptions: false,
          subtitles: false,
          signLanguageInterpretation: false
        },
        emergencyContacts: [],
        createdAt: new Date(),
        loginStreak: 0
      };
      
      localStorage.setItem('universalLearningUser', JSON.stringify(newUser));
      dispatch({ type: 'LOGIN_SUCCESS', payload: newUser });
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE', payload: error instanceof Error ? error.message : 'Registration failed' });
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('universalLearningUser');
    dispatch({ type: 'LOGOUT' });
  };

  const updateUser = (userData: Partial<User>) => {
    if (state.user) {
      const updatedUser = { ...state.user, ...userData };
      localStorage.setItem('universalLearningUser', JSON.stringify(updatedUser));
      dispatch({ type: 'UPDATE_USER', payload: userData });
    }
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value: AuthContextType = {
    ...state,
    login,
    register,
    logout,
    updateUser,
    clearError
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;