import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

interface PageLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false;
  fullHeight?: boolean;
  background?: 'default' | 'gradient' | 'minimal';
  headerActions?: React.ReactNode;
  centered?: boolean;
}

const PageContainer = styled(Box)<{ fullHeight?: boolean; background: string }>(({ theme, fullHeight, background }) => ({
  // Enhanced cross-browser height handling
  minHeight: fullHeight ? ['100vh', '100dvh'] : 'calc(100vh - 80px)',
  height: fullHeight ? '100%' : 'auto',
  width: '100%',
  maxWidth: '100vw',
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  
  // Better responsive padding
  paddingTop: fullHeight ? 0 : 'clamp(1rem, 3vw, 2rem)',
  paddingBottom: fullHeight ? 0 : 'clamp(1rem, 3vw, 2rem)',
  
  // Prevent layout issues on mobile
  overflowX: 'hidden',
  WebkitOverflowScrolling: 'touch',
  
  // Enhanced gradient background with better browser support
  ...(background === 'gradient' && {
    background: [
      // Fallback for older browsers
      'linear-gradient(135deg, rgba(59,130,246,0.08) 0%, rgba(124,58,237,0.06) 100%)',
      // Modern browsers
      'linear-gradient(135deg, hsl(222 90% 55% / 0.08) 0%, hsl(262 85% 55% / 0.06) 100%)'
    ],
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '100%',
      background: [
        // Fallback
        'radial-gradient(circle at 20% 20%, rgba(59,130,246,0.15), transparent 70%), radial-gradient(circle at 80% 80%, rgba(124,58,237,0.1), transparent 70%)',
        // Modern
        'radial-gradient(circle at 20% 20%, hsl(222 90% 55% / 0.15), transparent 70%), radial-gradient(circle at 80% 80%, hsl(262 85% 55% / 0.1), transparent 70%)'
      ],
      pointerEvents: 'none',
      zIndex: 0
    }
  }),
  ...(background === 'minimal' && {
    backgroundColor: theme.palette.background.default
  }),
  
  // Ensure proper z-index stacking
  '& > *': {
    position: 'relative',
    zIndex: 1
  }
}));

const PageHeader = styled(Box)(({ theme }) => ({
  marginBottom: 'clamp(1.5rem, 4vw, 3rem)',
  display: 'flex',
  alignItems: 'flex-start',
  
  // Better responsive behavior
  flexDirection: 'column',
  gap: theme.spacing(1),
  
  // Enhanced mobile support
  [theme.breakpoints.up('sm')]: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  }
}));

const PageTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
  lineHeight: 1.2,
  letterSpacing: '-0.02em',
  color: theme.palette.text.primary,
  marginBottom: theme.spacing(0.5)
}));

const PageSubtitle = styled(Typography)(({ theme }) => ({
  fontSize: '1.1rem',
  color: theme.palette.text.secondary,
  fontWeight: 400,
  lineHeight: 1.5
}));

const ActionContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: theme.spacing(1),
  alignItems: 'center',
  flexShrink: 0,
  [theme.breakpoints.down('sm')]: {
    marginTop: theme.spacing(2),
    width: '100%',
    justifyContent: 'stretch'
  }
}));

const CenteredContent = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  minHeight: ['100vh', '100dvh'], // Dynamic viewport for mobile
  height: '100%',
  flex: 1,
  width: '100%',
  maxWidth: '100vw',
  
  // Enhanced responsive padding
  padding: 'clamp(1rem, 4vw, 3rem) clamp(1rem, 2vw, 2rem)',
  
  // Better mobile support
  overflowX: 'hidden',
  WebkitOverflowScrolling: 'touch',
  
  // Enhanced centering with fallbacks
  placeContent: 'center',
  placeItems: 'center',
  
  // Additional responsive behavior
  [theme.breakpoints.down('sm')]: {
    minHeight: ['100vh', '100dvh'],
    padding: 'clamp(1rem, 5vw, 2rem) 1rem'
  }
}));

const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  title,
  subtitle,
  maxWidth = 'xl',
  fullHeight = false,
  background = 'default',
  headerActions,
  centered = false
}) => {
  return (
    <PageContainer fullHeight={fullHeight} background={background}>
      <Container 
        maxWidth={maxWidth} 
        sx={{ 
          height: fullHeight ? '100%' : 'auto',
          display: fullHeight ? 'flex' : 'block',
          flexDirection: fullHeight ? 'column' : 'row',
          flex: fullHeight ? 1 : 'none',
          py: fullHeight ? 0 : 3
        }}
      >
        {title && !centered && (
          <PageHeader>
            <Box flex={1}>
              <PageTitle variant="h1">
                {title}
              </PageTitle>
              {subtitle && (
                <PageSubtitle variant="body1">
                  {subtitle}
                </PageSubtitle>
              )}
            </Box>
            {headerActions && (
              <ActionContainer>
                {headerActions}
              </ActionContainer>
            )}
          </PageHeader>
        )}
        
        {centered ? (
          <CenteredContent>
            {title && (
              <Box mb={3} textAlign="center">
                <PageTitle variant="h1" sx={{ mb: 1 }}>
                  {title}
                </PageTitle>
                {subtitle && (
                  <PageSubtitle variant="body1">
                    {subtitle}
                  </PageSubtitle>
                )}
              </Box>
            )}
            {children}
            {headerActions && (
              <Box mt={3}>
                {headerActions}
              </Box>
            )}
          </CenteredContent>
        ) : (
          <Box flex={fullHeight ? 1 : 'none'}>
            {children}
          </Box>
        )}
      </Container>
    </PageContainer>
  );
};

export default PageLayout;