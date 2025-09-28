import React from 'react';
import { Container, Typography, Box, Card, CardContent } from '@mui/material';
import { Assignment } from '@mui/icons-material';
import PageLayout from '../components/layout/PageLayout';

const AssessmentPage: React.FC = () => {
  return (
    <PageLayout fullHeight>
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Box textAlign="center" mb={4}>
          <Assignment sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
          <Typography variant="h4" component="h1" gutterBottom>
            Assessment Center
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Accessible testing and evaluation
          </Typography>
        </Box>

        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Assessment Center - Coming Soon
            </Typography>
            <Typography variant="body1" color="text.secondary">
              This is where you'll take quizzes, tests, and complete assignments.
              The assessment center will include:
            </Typography>
            <Box component="ul" sx={{ mt: 2 }}>
              <li>Adaptive testing with dynamic difficulty adjustment</li>
              <li>Multiple question formats (text, audio, visual, interactive)</li>
              <li>Extended time allowances based on individual needs</li>
              <li>Alternative input methods (voice, eye tracking, switch control)</li>
              <li>Real-time feedback and hint system</li>
              <li>Stress detection and break recommendations</li>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </PageLayout>
  );
};

export default AssessmentPage;