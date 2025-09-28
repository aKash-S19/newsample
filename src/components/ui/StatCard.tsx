import React from 'react';
import { Box, Card, CardContent, Typography, Skeleton } from '@mui/material';
import { styled } from '@mui/material/styles';

interface StatCardProps {
  label: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  color?: 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info';
  trend?: {
    value: number;
    isPositive: boolean;
  };
  loading?: boolean;
  onClick?: () => void;
}

const StyledCard = styled(Card)<{ clickable?: boolean }>(({ clickable }) => ({
  height: '100%',
  position: 'relative',
  overflow: 'visible',
  cursor: clickable ? 'pointer' : 'default',
  transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
  border: '1px solid rgba(15, 23, 42, 0.08)',
  background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 18,
  boxShadow: '0 1px 3px rgba(15, 23, 42, 0.08), 0 1px 2px rgba(15, 23, 42, 0.06)',
  
  ...(clickable && {
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: '0 10px 25px -3px rgba(15, 23, 42, 0.12), 0 4px 6px -2px rgba(15, 23, 42, 0.08)',
      border: '1px solid rgba(15, 23, 42, 0.12)'
    },
    '&:active': {
      transform: 'translateY(-1px)'
    }
  })
}));

const ValueContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'baseline',
  justifyContent: 'space-between',
  marginBottom: theme.spacing(1)
}));

const ValueText = styled(Typography)<{ color?: string }>(({ theme, color }) => {
  const getColor = () => {
    if (!color) return theme.palette.text.primary;
    switch (color) {
      case 'primary': return theme.palette.primary.main;
      case 'secondary': return theme.palette.secondary.main;
      case 'success': return theme.palette.success.main;
      case 'error': return theme.palette.error.main;
      case 'warning': return theme.palette.warning.main;
      case 'info': return theme.palette.info.main;
      default: return color;
    }
  };

  return {
    fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
    fontWeight: 700,
    lineHeight: 1,
    letterSpacing: '-0.02em',
    color: getColor()
  };
});

const IconContainer = styled(Box)<{ color?: string }>(({ theme, color }) => {
  const getColor = () => {
    if (!color) return theme.palette.primary.main;
    switch (color) {
      case 'primary': return theme.palette.primary.main;
      case 'secondary': return theme.palette.secondary.main;
      case 'success': return theme.palette.success.main;
      case 'error': return theme.palette.error.main;
      case 'warning': return theme.palette.warning.main;
      case 'info': return theme.palette.info.main;
      default: return color;
    }
  };

  const mainColor = getColor();
  
  return {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: `${mainColor}15`,
    color: mainColor,
    marginLeft: theme.spacing(1),
    flexShrink: 0,
    '& > *': {
      fontSize: '1.5rem'
    }
  };
});

const LabelText = styled(Typography)(({ theme }) => ({
  fontSize: '0.95rem',
  fontWeight: 600,
  color: theme.palette.text.primary,
  marginBottom: theme.spacing(0.5)
}));

const SubtitleText = styled(Typography)(({ theme }) => ({
  fontSize: '0.8rem',
  color: theme.palette.text.secondary,
  lineHeight: 1.4
}));

const TrendIndicator = styled(Box)<{ isPositive: boolean }>(({ theme, isPositive }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  fontSize: '0.75rem',
  fontWeight: 600,
  padding: '2px 6px',
  borderRadius: 6,
  backgroundColor: isPositive 
    ? `${theme.palette.success.main}15` 
    : `${theme.palette.error.main}15`,
  color: isPositive 
    ? theme.palette.success.main 
    : theme.palette.error.main,
  marginTop: theme.spacing(0.5),
  '&::before': {
    content: isPositive ? '"↗"' : '"↘"',
    marginRight: theme.spacing(0.25),
    fontSize: '0.7rem'
  }
}));

const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  subtitle,
  icon,
  color = 'primary',
  trend,
  loading = false,
  onClick
}) => {
  if (loading) {
    return (
      <StyledCard>
        <CardContent sx={{ p: 3 }}>
          <Skeleton variant="text" width="60%" height={24} />
          <Skeleton variant="text" width="40%" height={36} sx={{ my: 1 }} />
          <Skeleton variant="text" width="80%" height={16} />
        </CardContent>
      </StyledCard>
    );
  }

  return (
    <StyledCard clickable={!!onClick} onClick={onClick}>
      <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
        <LabelText variant="body2">
          {label}
        </LabelText>
        
        <ValueContainer>
          <ValueText color={color}>
            {value}
          </ValueText>
          {icon && (
            <IconContainer color={color}>
              {icon}
            </IconContainer>
          )}
        </ValueContainer>
        
        {subtitle && (
          <SubtitleText variant="body2">
            {subtitle}
          </SubtitleText>
        )}
        
        {trend && (
          <TrendIndicator isPositive={trend.isPositive}>
            {trend.value}% vs last week
          </TrendIndicator>
        )}
      </CardContent>
    </StyledCard>
  );
};

export default StatCard;