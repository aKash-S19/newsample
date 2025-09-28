import React from 'react';
import { Box, Container } from '@mui/material';

interface ResponsiveLayoutProps {
  children: React.ReactNode;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  disableGutters?: boolean;
  className?: string;
  withHeaderSpacing?: boolean; // adds top spacing to account for fixed nav
  header?: React.ReactNode;
  footer?: React.ReactNode;
  background?: 'default' | 'subtle' | 'gradient';
}

const backgroundMap: Record<string, React.CSSProperties> = {
  default: {},
  subtle: {
    background:
      'linear-gradient(180deg, rgba(248,250,252,0.9) 0%, rgba(241,245,249,0.9) 60%, rgba(226,232,240,0.9) 100%)',
  },
  gradient: {
    background:
      'radial-gradient(circle at 25% 15%, rgba(59,130,246,0.10), transparent 60%), radial-gradient(circle at 85% 65%, rgba(139,92,246,0.10), transparent 70%)',
  },
};

const ResponsiveLayout: React.FC<ResponsiveLayoutProps> = ({
  children,
  maxWidth = 'xl',
  disableGutters = false,
  className = '',
  withHeaderSpacing = true,
  header,
  footer,
  background = 'default',
}) => {
  return (
    <Box
      component="main"
      sx={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        ...backgroundMap[background],
      }}
    >
      {/* Optional dynamic header slot */}
      {header && (
        <Box component="header" sx={{ width: '100%', zIndex: 10 }}>{header}</Box>
      )}

      <Container
        maxWidth={maxWidth}
        disableGutters={disableGutters}
        className={`responsive-layout ${className}`}
        sx={{
          flex: 1,
          px: {
            xs: disableGutters ? 0 : 2,
            sm: disableGutters ? 0 : 3,
            md: disableGutters ? 0 : 4,
          },
          py: { xs: 3, md: 4 },
          pt: withHeaderSpacing ? { xs: 6, sm: 8 } : undefined,
          width: '100%',
          maxWidth: '100%',
          overflowX: 'hidden',
        }}
      >
        <Box
          sx={{
            flex: 1,
            width: '100%',
            maxWidth: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: { xs: 3, md: 4 },
          }}
        >
          {children}
        </Box>
      </Container>

      {footer && (
        <Box
          component="footer"
          sx={{
            width: '100%',
            mt: 'auto',
            borderTop: '1px solid rgba(0,0,0,0.06)',
            backdropFilter: 'blur(6px)',
            backgroundColor: 'rgba(255,255,255,0.6)',
            py: 3,
          }}
        >
          <Container maxWidth={maxWidth} sx={{ fontSize: '0.75rem', opacity: 0.8 }}>
            {footer}
          </Container>
        </Box>
      )}
    </Box>
  );
};

// Responsive Grid Component
interface ResponsiveGridProps {
  children: React.ReactNode;
  spacing?: number;
  columns?: {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  minItemWidth?: string;
  stretchLastRow?: boolean;
  equalHeight?: boolean;
}

export const ResponsiveGrid: React.FC<ResponsiveGridProps> = ({
  children,
  spacing = 2,
  columns = { xs: 1, sm: 2, md: 3, lg: 4 },
  minItemWidth = '260px',
  stretchLastRow = false,
  equalHeight = true,
}) => {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: spacing,
        alignItems: equalHeight ? 'stretch' : 'start',
        gridAutoRows: equalHeight ? '1fr' : 'auto',
        gridTemplateColumns: {
          xs: `repeat(${columns.xs || 1}, 1fr)`,
          sm: `repeat(${columns.sm || 2}, 1fr)`,
          md: columns.md ? `repeat(${columns.md}, 1fr)` : `repeat(auto-fit, minmax(${minItemWidth}, 1fr))`,
          lg: columns.lg ? `repeat(${columns.lg}, 1fr)` : `repeat(auto-fit, minmax(${minItemWidth}, 1fr))`,
          xl: columns.xl ? `repeat(${columns.xl}, 1fr)` : `repeat(auto-fit, minmax(${minItemWidth}, 1fr))`,
        },
        '& > *': stretchLastRow
          ? { minWidth: 0 }
          : {},
      }}
    >
      {children}
    </Box>
  );
};

// Responsive Stack Component
interface ResponsiveStackProps {
  children: React.ReactNode;
  direction?: {
    xs?: 'row' | 'column';
    sm?: 'row' | 'column';
    md?: 'row' | 'column';
    lg?: 'row' | 'column';
  };
  spacing?: number | { xs?: number; sm?: number; md?: number };
  alignItems?: string;
  justifyContent?: string;
  wrap?: boolean;
  divider?: React.ReactNode;
}

export const ResponsiveStack: React.FC<ResponsiveStackProps> = ({
  children,
  direction = { xs: 'column', md: 'row' },
  spacing = 2,
  alignItems = 'stretch',
  justifyContent = 'flex-start',
  wrap = true,
  divider,
}) => {
  const gapStyles = typeof spacing === 'number' ? { gap: spacing } : {
    gap: { xs: spacing.xs ?? 2, sm: spacing.sm ?? spacing.xs ?? 2, md: spacing.md ?? spacing.sm ?? spacing.xs ?? 2 },
  };
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: direction,
        alignItems,
        justifyContent,
        flexWrap: wrap ? 'wrap' : 'nowrap',
        width: '100%',
        '& > *': { flexShrink: 0 },
        ...gapStyles,
      }}
    >
      {divider
        ? React.Children.toArray(children).map((child, idx, arr) => (
            <React.Fragment key={idx}>
              {child}
              {idx < arr.length - 1 && divider}
            </React.Fragment>
          ))
        : children}
    </Box>
  );
};

export default ResponsiveLayout;