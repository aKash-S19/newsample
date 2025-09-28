import React from 'react';
import { Container, Typography, Box, Card, CardContent } from '@mui/material';
import { Settings } from '@mui/icons-material';
import PageLayout from '../components/layout/PageLayout';

const SettingsPage: React.FC = () => {
  return (
    <PageLayout fullHeight>
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Box textAlign="center" mb={4}>
          <Settings sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
          <Typography variant="h4" component="h1" gutterBottom>
            Settings & Preferences
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Customize your learning experience
          </Typography>
        </Box>

        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Settings - Coming Soon
            </Typography>
            <Typography variant="body1" color="text.secondary">
              This is where you'll manage your account settings and accessibility preferences.
              The settings page will include:
            </Typography>
            <Box component="ul" sx={{ mt: 2 }}>
              <li>Comprehensive accessibility preference configuration</li>
              <li>Account and profile management</li>
              <li>Privacy and security settings</li>
              <li>Notification preferences</li>
              <li>Integration settings for assistive technologies</li>
              <li>Emergency contact management</li>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </PageLayout>
  );
};

export default SettingsPage;