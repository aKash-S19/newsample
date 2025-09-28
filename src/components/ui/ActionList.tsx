import React from 'react';
import { Box, Paper, Typography, List, ListItem, ListItemIcon, Chip, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import { MoreVert } from '@mui/icons-material';

interface ActionItem {
  id: string;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  status?: 'pending' | 'in-progress' | 'completed' | 'overdue';
  priority?: 'low' | 'medium' | 'high';
  onClick?: () => void;
}

interface ActionListProps {
  title: string;
  items: ActionItem[];
  emptyMessage?: string;
  showMore?: boolean;
  onShowMore?: () => void;
  maxHeight?: number;
}

const StyledPaper = styled(Paper)(() => ({
  padding: 0,
  borderRadius: 16,
  border: '1px solid rgba(15, 23, 42, 0.08)',
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(10px)',
  overflow: 'hidden'
}));

const Header = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2.5, 3),
  borderBottom: '1px solid rgba(15, 23, 42, 0.08)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(248,250,252,0.9) 100%)'
}));

const Title = styled(Typography)(({ theme }) => ({
  fontSize: '1.1rem',
  fontWeight: 600,
  color: theme.palette.text.primary
}));

const StyledList = styled(List)<{ maxHeight?: number }>(({ maxHeight }) => ({
  padding: 0,
  ...(maxHeight && {
    maxHeight,
    overflowY: 'auto'
  })
}));

const StyledListItem = styled(ListItem)(({ theme }) => ({
  padding: theme.spacing(2, 3),
  borderBottom: '1px solid rgba(15, 23, 42, 0.04)',
  cursor: 'pointer',
  transition: 'background-color 0.2s',
  '&:hover': {
    backgroundColor: 'rgba(59, 130, 246, 0.04)'
  },
  '&:last-child': {
    borderBottom: 'none'
  }
}));

const ItemContent = styled(Box)(() => ({
  flex: 1,
  minWidth: 0
}));

const ItemTitle = styled(Typography)(({ theme }) => ({
  fontSize: '0.95rem',
  fontWeight: 500,
  color: theme.palette.text.primary,
  marginBottom: theme.spacing(0.25)
}));

const ItemSubtitle = styled(Typography)(({ theme }) => ({
  fontSize: '0.8rem',
  color: theme.palette.text.secondary,
  lineHeight: 1.4
}));

const StatusChip = styled(Chip)<{ status: string }>(({ theme, status }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'completed': return { bg: theme.palette.success.main, text: '#fff' };
      case 'in-progress': return { bg: theme.palette.info.main, text: '#fff' };
      case 'overdue': return { bg: theme.palette.error.main, text: '#fff' };
      default: return { bg: theme.palette.grey[200], text: theme.palette.text.secondary };
    }
  };
  
  const colors = getStatusColor();
  
  return {
    fontSize: '0.7rem',
    height: 24,
    fontWeight: 500,
    backgroundColor: colors.bg,
    color: colors.text,
    marginLeft: theme.spacing(1)
  };
});

const PriorityDot = styled(Box)<{ priority: string }>(({ theme, priority }) => {
  const getColor = () => {
    switch (priority) {
      case 'high': return theme.palette.error.main;
      case 'medium': return theme.palette.warning.main;
      default: return theme.palette.success.main;
    }
  };
  
  return {
    width: 8,
    height: 8,
    borderRadius: '50%',
    backgroundColor: getColor(),
    marginRight: theme.spacing(1),
    flexShrink: 0
  };
});

const EmptyState = styled(Box)(({ theme }) => ({
  padding: theme.spacing(6, 3),
  textAlign: 'center',
  color: theme.palette.text.secondary
}));

const ActionList: React.FC<ActionListProps> = ({
  title,
  items,
  emptyMessage = 'No items to display',
  showMore = false,
  onShowMore,
  maxHeight = 400
}) => {
  return (
    <StyledPaper>
      <Header>
        <Title>{title}</Title>
        {showMore && (
          <IconButton 
            size="small" 
            onClick={onShowMore}
            sx={{ color: 'text.secondary' }}
          >
            <MoreVert />
          </IconButton>
        )}
      </Header>
      
      {items.length === 0 ? (
        <EmptyState>
          <Typography variant="body2" color="textSecondary">
            {emptyMessage}
          </Typography>
        </EmptyState>
      ) : (
        <StyledList maxHeight={maxHeight}>
          {items.map((item) => (
            <StyledListItem key={item.id} onClick={item.onClick}>
              <ListItemIcon sx={{ minWidth: 40 }}>
                {item.priority && <PriorityDot priority={item.priority} />}
                {item.icon}
              </ListItemIcon>
              <ItemContent>
                <ItemTitle>
                  {item.title}
                </ItemTitle>
                {item.subtitle && (
                  <ItemSubtitle>
                    {item.subtitle}
                  </ItemSubtitle>
                )}
              </ItemContent>
              {item.status && (
                <StatusChip 
                  status={item.status}
                  label={item.status.replace('-', ' ')}
                  size="small"
                />
              )}
            </StyledListItem>
          ))}
        </StyledList>
      )}
    </StyledPaper>
  );
};

export default ActionList;