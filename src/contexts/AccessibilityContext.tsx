import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { AccessibilityPreferences } from '../types';
import { useAuth } from './AuthContext';

interface AccessibilityState extends AccessibilityPreferences {
  isVoiceNavigationActive: boolean;
  isEyeTrackingActive: boolean;
  currentFocusElement: string | null;
  speechSynthesis: {
    speaking: boolean;
    paused: boolean;
    rate: number;
    pitch: number;
    volume: number;
  };
}

type AccessibilityAction =
  | { type: 'UPDATE_PREFERENCES'; payload: Partial<AccessibilityPreferences> }
  | { type: 'TOGGLE_VOICE_NAVIGATION' }
  | { type: 'TOGGLE_EYE_TRACKING' }
  | { type: 'SET_FOCUS_ELEMENT'; payload: string | null }
  | { type: 'START_SPEECH' }
  | { type: 'STOP_SPEECH' }
  | { type: 'PAUSE_SPEECH' }
  | { type: 'RESUME_SPEECH' }
  | { type: 'UPDATE_SPEECH_SETTINGS'; payload: Partial<AccessibilityState['speechSynthesis']> };

interface AccessibilityContextType extends AccessibilityState {
  updatePreferences: (preferences: Partial<AccessibilityPreferences>) => void;
  toggleVoiceNavigation: () => void;
  toggleEyeTracking: () => void;
  setFocusElement: (element: string | null) => void;
  speak: (text: string, options?: SpeechSynthesisUtterance) => void;
  stopSpeaking: () => void;
  pauseSpeaking: () => void;
  resumeSpeaking: () => void;
  updateSpeechSettings: (settings: Partial<AccessibilityState['speechSynthesis']>) => void;
  increaseTextSize: () => void;
  decreaseTextSize: () => void;
  toggleHighContrast: () => void;
  toggleReducedMotion: () => void;
  announceToScreenReader: (message: string) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

const defaultPreferences: AccessibilityPreferences = {
  fontSize: 16,
  highContrast: false,
  colorScheme: 'system',
  reducedMotion: false,
  screenReader: false,
  voiceNavigation: false,
  eyeTracking: false,
  switchControl: false,
  customKeyboardShortcuts: [
    { key: 'Alt+H', action: 'go-home', description: 'Go to home page' },
    { key: 'Alt+S', action: 'search', description: 'Open search' },
    { key: 'Alt+M', action: 'main-menu', description: 'Open main menu' },
    { key: 'Alt+A', action: 'accessibility', description: 'Open accessibility menu' },
    { key: 'Ctrl+Plus', action: 'increase-font', description: 'Increase font size' },
    { key: 'Ctrl+Minus', action: 'decrease-font', description: 'Decrease font size' },
    { key: 'Ctrl+Shift+C', action: 'toggle-contrast', description: 'Toggle high contrast' },
    { key: 'Escape', action: 'close-modal', description: 'Close current modal or overlay' }
  ],
  audioDescriptions: false,
  subtitles: false,
  signLanguageInterpretation: false
};

const initialState: AccessibilityState = {
  ...defaultPreferences,
  isVoiceNavigationActive: false,
  isEyeTrackingActive: false,
  currentFocusElement: null,
  speechSynthesis: {
    speaking: false,
    paused: false,
    rate: 1.0,
    pitch: 1.0,
    volume: 1.0
  }
};

const accessibilityReducer = (state: AccessibilityState, action: AccessibilityAction): AccessibilityState => {
  switch (action.type) {
    case 'UPDATE_PREFERENCES':
      return { ...state, ...action.payload };
    case 'TOGGLE_VOICE_NAVIGATION':
      return { ...state, isVoiceNavigationActive: !state.isVoiceNavigationActive, voiceNavigation: !state.voiceNavigation };
    case 'TOGGLE_EYE_TRACKING':
      return { ...state, isEyeTrackingActive: !state.isEyeTrackingActive, eyeTracking: !state.eyeTracking };
    case 'SET_FOCUS_ELEMENT':
      return { ...state, currentFocusElement: action.payload };
    case 'START_SPEECH':
      return { ...state, speechSynthesis: { ...state.speechSynthesis, speaking: true, paused: false } };
    case 'STOP_SPEECH':
      return { ...state, speechSynthesis: { ...state.speechSynthesis, speaking: false, paused: false } };
    case 'PAUSE_SPEECH':
      return { ...state, speechSynthesis: { ...state.speechSynthesis, paused: true } };
    case 'RESUME_SPEECH':
      return { ...state, speechSynthesis: { ...state.speechSynthesis, paused: false } };
    case 'UPDATE_SPEECH_SETTINGS':
      return { ...state, speechSynthesis: { ...state.speechSynthesis, ...action.payload } };
    default:
      return state;
  }
};

export const AccessibilityProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(accessibilityReducer, initialState);
  const { user, updateUser } = useAuth();
  const speechSynthesisRef = React.useRef<SpeechSynthesisUtterance | null>(null);

  // Load user accessibility preferences
  useEffect(() => {
    if (user?.accessibilityPreferences) {
      dispatch({ type: 'UPDATE_PREFERENCES', payload: user.accessibilityPreferences });
    }
  }, [user]);

  // Apply CSS custom properties for accessibility
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--font-size-base', `${state.fontSize}px`);
    root.style.setProperty('--color-scheme', state.colorScheme);
    
    if (state.highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }

    if (state.reducedMotion) {
      document.body.classList.add('reduced-motion');
    } else {
      document.body.classList.remove('reduced-motion');
    }
  }, [state.fontSize, state.colorScheme, state.highContrast, state.reducedMotion]);

  // Keyboard shortcuts handler
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const shortcut = state.customKeyboardShortcuts.find(shortcut => {
        const keys = shortcut.key.toLowerCase().split('+');
        const eventKey = event.key.toLowerCase();
        
        const hasCtrl = keys.includes('ctrl') && event.ctrlKey;
        const hasAlt = keys.includes('alt') && event.altKey;
        const hasShift = keys.includes('shift') && event.shiftKey;
        const keyMatch = keys.includes(eventKey) || keys.includes(event.code.toLowerCase());

        return keyMatch && 
          (keys.includes('ctrl') ? hasCtrl : !event.ctrlKey) &&
          (keys.includes('alt') ? hasAlt : !event.altKey) &&
          (keys.includes('shift') ? hasShift : !event.shiftKey);
      });

      if (shortcut) {
        event.preventDefault();
        handleShortcutAction(shortcut.action);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [state.customKeyboardShortcuts]);

  const handleShortcutAction = (action: string) => {
    switch (action) {
      case 'go-home':
        window.location.href = '/dashboard';
        break;
      case 'search':
        dispatch({ type: 'SET_FOCUS_ELEMENT', payload: 'search-input' });
        break;
      case 'increase-font':
        increaseTextSize();
        break;
      case 'decrease-font':
        decreaseTextSize();
        break;
      case 'toggle-contrast':
        toggleHighContrast();
        break;
      case 'main-menu':
        dispatch({ type: 'SET_FOCUS_ELEMENT', payload: 'main-menu' });
        break;
      case 'accessibility':
        dispatch({ type: 'SET_FOCUS_ELEMENT', payload: 'accessibility-menu' });
        break;
      case 'close-modal':
        // This would be handled by individual modal components
        break;
    }
  };

  const updatePreferences = (preferences: Partial<AccessibilityPreferences>) => {
    dispatch({ type: 'UPDATE_PREFERENCES', payload: preferences });
    if (user) {
      updateUser({ 
        accessibilityPreferences: { ...user.accessibilityPreferences, ...preferences }
      });
    }
  };

  const toggleVoiceNavigation = () => {
    dispatch({ type: 'TOGGLE_VOICE_NAVIGATION' });
    if (!state.isVoiceNavigationActive) {
      announceToScreenReader('Voice navigation activated. Say "help" for available commands.');
    } else {
      announceToScreenReader('Voice navigation deactivated.');
    }
  };

  const toggleEyeTracking = () => {
    dispatch({ type: 'TOGGLE_EYE_TRACKING' });
    if (!state.isEyeTrackingActive) {
      announceToScreenReader('Eye tracking activated. Look at elements to select them.');
    } else {
      announceToScreenReader('Eye tracking deactivated.');
    }
  };

  const setFocusElement = (element: string | null) => {
    dispatch({ type: 'SET_FOCUS_ELEMENT', payload: element });
    if (element) {
      const targetElement = document.getElementById(element) || document.querySelector(`[data-accessibility-id="${element}"]`);
      if (targetElement) {
        (targetElement as HTMLElement).focus();
      }
    }
  };

  const speak = (text: string, options?: Partial<SpeechSynthesisUtterance>) => {
    if (!('speechSynthesis' in window)) {
      console.warn('Speech synthesis not supported');
      return;
    }

    // Stop any current speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = options?.rate || state.speechSynthesis.rate;
    utterance.pitch = options?.pitch || state.speechSynthesis.pitch;
    utterance.volume = options?.volume || state.speechSynthesis.volume;
    
    utterance.onstart = () => dispatch({ type: 'START_SPEECH' });
    utterance.onend = () => dispatch({ type: 'STOP_SPEECH' });
    utterance.onerror = () => dispatch({ type: 'STOP_SPEECH' });

    speechSynthesisRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    dispatch({ type: 'STOP_SPEECH' });
  };

  const pauseSpeaking = () => {
    window.speechSynthesis.pause();
    dispatch({ type: 'PAUSE_SPEECH' });
  };

  const resumeSpeaking = () => {
    window.speechSynthesis.resume();
    dispatch({ type: 'RESUME_SPEECH' });
  };

  const updateSpeechSettings = (settings: Partial<AccessibilityState['speechSynthesis']>) => {
    dispatch({ type: 'UPDATE_SPEECH_SETTINGS', payload: settings });
  };

  const increaseTextSize = () => {
    const newSize = Math.min(state.fontSize + 2, 32);
    updatePreferences({ fontSize: newSize });
    announceToScreenReader(`Font size increased to ${newSize} pixels`);
  };

  const decreaseTextSize = () => {
    const newSize = Math.max(state.fontSize - 2, 12);
    updatePreferences({ fontSize: newSize });
    announceToScreenReader(`Font size decreased to ${newSize} pixels`);
  };

  const toggleHighContrast = () => {
    const newContrast = !state.highContrast;
    updatePreferences({ highContrast: newContrast });
    announceToScreenReader(`High contrast ${newContrast ? 'enabled' : 'disabled'}`);
  };

  const toggleReducedMotion = () => {
    const newMotion = !state.reducedMotion;
    updatePreferences({ reducedMotion: newMotion });
    announceToScreenReader(`Reduced motion ${newMotion ? 'enabled' : 'disabled'}`);
  };

  const announceToScreenReader = (message: string) => {
    // Create a live region for screen reader announcements
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    
    document.body.appendChild(announcement);
    
    // Remove after announcement
    setTimeout(() => {
      document.body.removeChild(announcement);
    }, 1000);

    // Also use speech synthesis if enabled
    if (state.screenReader || state.voiceNavigation) {
      speak(message);
    }
  };

  const value: AccessibilityContextType = {
    ...state,
    updatePreferences,
    toggleVoiceNavigation,
    toggleEyeTracking,
    setFocusElement,
    speak,
    stopSpeaking,
    pauseSpeaking,
    resumeSpeaking,
    updateSpeechSettings,
    increaseTextSize,
    decreaseTextSize,
    toggleHighContrast,
    toggleReducedMotion,
    announceToScreenReader
  };

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = (): AccessibilityContextType => {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};

export default AccessibilityContext;