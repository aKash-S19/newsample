import { createTheme, ThemeOptions } from '@mui/material/styles';
import { alpha } from '@mui/material';

// Enhanced Design tokens for perfect cross-browser & responsive experience
// Inspired by modern Apple / Meta style with improved accessibility
const primaryHue = 222; // blue base
const accentHue = 262; // violet accent

const basePalette = {
  primary: {
    main: `hsl(${primaryHue} 90% 55%)`,
    light: `hsl(${primaryHue} 95% 65%)`,
    dark: `hsl(${primaryHue} 75% 45%)`,
    contrastText: '#fff'
  },
  secondary: {
    main: `hsl(${accentHue} 85% 55%)`,
    light: `hsl(${accentHue} 90% 65%)`,
    dark: `hsl(${accentHue} 70% 45%)`,
    contrastText: '#fff'
  },
  success: { main: '#10b981', contrastText: '#fff' },
  warning: { main: '#f59e0b', contrastText: '#000' },
  error: { main: '#ef4444', contrastText: '#fff' },
  info: { main: '#0ea5e9', contrastText: '#fff' },
  grey: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a' }
};

// Enhanced font stack with better cross-browser support
const commonFontStack = `-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', 'Segoe UI', 'Roboto', 'Inter', 'Oxygen', 'Ubuntu', 'Cantarell', 'Helvetica Neue', 'Arial', system-ui, sans-serif`;

const themeOptions: ThemeOptions = {
  palette: {
    mode: 'light',
    ...basePalette,
    background: {
      default: '#f6f8fb',
      paper: '#ffffff'
    },
    divider: alpha('#0f172a', 0.08),
    text: {
      primary: basePalette.grey[800],
      secondary: basePalette.grey[500]
    }
  },
  shape: { borderRadius: 14 },
  
  // Enhanced responsive typography with perfect cross-browser scaling
  typography: {
    fontFamily: commonFontStack,
    fontSize: 16, // Base 16px for better accessibility
    fontWeightLight: 300,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 700,
    
    h1: {
      fontSize: 'clamp(2.25rem, 2.5rem + 2vw, 4rem)',
      fontWeight: 700,
      letterSpacing: '-0.025em',
      lineHeight: 1.1,
      fontFamily: commonFontStack,
    },
    h2: { 
      fontSize: 'clamp(1.875rem, 2rem + 1.5vw, 3rem)', 
      fontWeight: 600, 
      letterSpacing: '-0.02em',
      lineHeight: 1.2
    },
    h3: { 
      fontSize: 'clamp(1.5rem, 1.75rem + 1vw, 2.25rem)', 
      fontWeight: 600,
      lineHeight: 1.3
    },
    h4: { 
      fontSize: 'clamp(1.25rem, 1.5rem + 0.5vw, 1.75rem)', 
      fontWeight: 600,
      lineHeight: 1.4
    },
    h5: { 
      fontSize: 'clamp(1.125rem, 1.25rem + 0.25vw, 1.5rem)', 
      fontWeight: 600,
      lineHeight: 1.5
    },
    h6: { 
      fontSize: 'clamp(1rem, 1.125rem + 0.125vw, 1.25rem)', 
      fontWeight: 600, 
      letterSpacing: '0.01em',
      lineHeight: 1.6
    },
    subtitle1: { 
      fontWeight: 500,
      fontSize: 'clamp(0.9rem, 1rem + 0.1vw, 1.1rem)',
      lineHeight: 1.6
    },
    subtitle2: { 
      fontWeight: 500, 
      fontSize: 'clamp(0.8rem, 0.875rem + 0.05vw, 0.95rem)',
      lineHeight: 1.6
    },
    body1: { 
      lineHeight: 1.6,
      fontSize: 'clamp(0.875rem, 1rem, 1.125rem)'
    },
    body2: { 
      lineHeight: 1.6, 
      fontSize: 'clamp(0.8rem, 0.875rem, 1rem)'
    },
    button: { 
      fontWeight: 600, 
      letterSpacing: '0.015em', 
      textTransform: 'none',
      fontSize: 'clamp(0.875rem, 1rem, 1.125rem)'
    },
    caption: {
      fontSize: 'clamp(0.75rem, 0.8rem, 0.875rem)',
      lineHeight: 1.5
    },
    overline: {
      fontSize: 'clamp(0.7rem, 0.75rem, 0.8rem)',
      letterSpacing: '0.08em',
      lineHeight: 1.5
    }
  },
  shadows: [
    'none',
    '0 1px 2px rgba(15,23,42,0.06), 0 0 0 1px rgba(15,23,42,0.04)',
    '0 2px 4px -1px rgba(15,23,42,0.08), 0 1px 2px rgba(15,23,42,0.04)',
    '0 4px 8px -2px rgba(15,23,42,0.08), 0 2px 4px rgba(15,23,42,0.04)',
    '0 8px 16px -4px rgba(15,23,42,0.08), 0 4px 6px rgba(15,23,42,0.04)',
    '0 12px 24px -6px rgba(15,23,42,0.08), 0 6px 8px rgba(15,23,42,0.04)',
    ...Array(19).fill('0 2px 4px rgba(15,23,42,0.04)')
  ] as any,
  components: {
    MuiCssBaseline: {
      styleOverrides: theme => ({
        // Enhanced cross-browser body styles
        body: {
          backgroundAttachment: 'fixed',
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(59,130,246,0.08), transparent 60%), radial-gradient(circle at 80% 60%, rgba(124,58,237,0.06), transparent 70%)',
          // Better font rendering across browsers
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
          textRendering: 'optimizeLegibility',
          // Touch optimization
          WebkitTouchCallout: 'none',
          WebkitTapHighlightColor: 'transparent',
          // Better scrolling on iOS
          WebkitOverflowScrolling: 'touch',
          overscrollBehavior: 'none'
        },
        '::selection': {
          background: alpha(theme.palette.primary.main, 0.15)
        },
        // Enhanced scrollbar styling for all browsers
        scrollbarColor: `${alpha('#0f172a', 0.35)} transparent`,
        scrollbarWidth: 'thin',
        '*::-webkit-scrollbar': { width: 8, height: 8 },
        '*::-webkit-scrollbar-track': { 
          background: 'transparent',
          borderRadius: 4
        },
        '*::-webkit-scrollbar-thumb': {
          background: alpha('#0f172a', 0.18),
          border: '1px solid transparent',
          borderRadius: 4,
          '&:hover': {
            background: alpha('#0f172a', 0.25)
          }
        },
        // Focus management for accessibility
        '*:focus': {
          outline: `2px solid ${theme.palette.primary.main}`,
          outlineOffset: 2
        },
        '*:focus:not(:focus-visible)': {
          outline: 'none'
        },
        '*:focus-visible': {
          outline: `2px solid ${theme.palette.primary.main}`,
          outlineOffset: 2
        }
      })
    },
    
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: () => ({
          backdropFilter: 'blur(14px)',
          backgroundColor: alpha('#ffffff', 0.75),
          borderBottom: `1px solid ${alpha('#0f172a', 0.08)}`,
        })
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: () => ({
          backgroundImage: 'none',
          border: `1px solid ${alpha('#0f172a', 0.06)}`,
          '&[data-variant="translucent"]': {
            backdropFilter: 'blur(20px)',
            backgroundColor: alpha('#ffffff', 0.55),
            borderColor: alpha('#0f172a', 0.08)
          }
        })
      }
    },
    MuiCard: {
      defaultProps: { elevation: 1 },
      styleOverrides: {
        root: () => ({
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 18,
          border: `1px solid ${alpha('#0f172a', 0.08)}`,
          background: 'linear-gradient(180deg, rgba(255,255,255,0.9), rgba(255,255,255,0.82))',
          transition: 'box-shadow .25s, transform .25s',
          '&:hover': {
            boxShadow: '0 4px 16px -2px rgba(15,23,42,0.14), 0 2px 6px -1px rgba(15,23,42,0.08)',
            transform: 'translateY(-2px)'
          }
        })
      }
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: () => ({
          borderRadius: 12,
          paddingInline: '1.1rem',
          fontSize: '0.95rem',
          fontWeight: 600,
          letterSpacing: '.01em',
          transition: 'background .2s, transform .2s, box-shadow .2s',
          '&:active': { transform: 'translateY(1px)' }
        }),
        containedPrimary: () => ({
          background: `linear-gradient(120deg, hsl(${primaryHue} 90% 55%), hsl(${accentHue} 85% 55%))`,
          boxShadow: '0 2px 6px -1px rgba(59,130,246,0.4), 0 1px 3px rgba(59,130,246,0.25)',
          '&:hover': {
            background: `linear-gradient(120deg, hsl(${primaryHue} 75% 45%), hsl(${accentHue} 70% 45%))`,
            boxShadow: '0 4px 14px -2px rgba(59,130,246,0.45), 0 2px 6px rgba(59,130,246,0.3)'
          }
        }),
        outlined: () => ({
          borderColor: alpha('#0f172a', 0.15),
          background: 'rgba(255,255,255,0.55)',
          backdropFilter: 'blur(6px)',
          '&:hover': { background: 'rgba(255,255,255,0.85)' }
        }),
        text: () => ({
          color: `hsl(${primaryHue} 90% 55%)`,
          '&:hover': { background: alpha(`hsl(${primaryHue} 90% 55%)`, 0.08) }
        })
      }
    },
    MuiChip: {
      styleOverrides: {
        root: () => ({
          fontWeight: 500,
          background: alpha(`hsl(${primaryHue} 90% 55%)`, 0.08),
          '&.MuiChip-colorSuccess': { background: alpha('#10b981', 0.12) },
          '&.MuiChip-colorError': { background: alpha('#ef4444', 0.12) }
        })
      }
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: () => ({
          backdropFilter: 'blur(12px)',
          background: alpha('#0f172a', 0.85),
          fontSize: '0.7rem',
          padding: '6px 10px'
        })
      }
    }
  }
};

export const appTheme = createTheme(themeOptions);
export default appTheme;
