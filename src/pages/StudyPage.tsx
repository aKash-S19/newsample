import React from 'react';
import { Container, Typography, Box, Card, CardContent } from '@mui/material';
import { School } from '@mui/icons-material';
import PageLayout from '../components/layout/PageLayout';

const StudyPage: React.FC = () => {
  return (
    <PageLayout fullHeight>
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Box textAlign="center" mb={4}>
          <School sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
          <Typography variant="h4" component="h1" gutterBottom>
            Study Center
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Your personalized learning space
          </Typography>
        </Box>

        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Study Center - Coming Soon
            </Typography>
            <Typography variant="body1" color="text.secondary">
              This is where you'll access your courses, lessons, and study materials.
              The study center will include:
            </Typography>
            <Box component="ul" sx={{ mt: 2 }}>
              <li>Interactive lessons with accessibility features</li>
              <li>Progress tracking and adaptive learning paths</li>
              <li>Voice-guided navigation and screen reader support</li>
              <li>Customizable interface for different learning needs</li>
              <li>Collaborative study tools</li>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </PageLayout>
  );
};

export default StudyPage;