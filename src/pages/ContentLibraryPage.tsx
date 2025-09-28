import React from 'react';
import { Container, Typography, Box, Card, CardContent } from '@mui/material';
import { LibraryBooks } from '@mui/icons-material';
import PageLayout from '../components/layout/PageLayout';

const ContentLibraryPage: React.FC = () => {
  return (
    <PageLayout fullHeight>
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Box textAlign="center" mb={4}>
          <LibraryBooks sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
          <Typography variant="h4" component="h1" gutterBottom>
            Content Library
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Accessible digital resources and materials
          </Typography>
        </Box>

        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Content Library - Coming Soon
            </Typography>
            <Typography variant="body1" color="text.secondary">
              This is where you'll access books, articles, videos, and other learning materials.
              The content library will include:
            </Typography>
            <Box component="ul" sx={{ mt: 2 }}>
              <li>Multi-format content support (PDF, audio, video, interactive)</li>
              <li>Advanced OCR with math equation recognition</li>
              <li>Automatic content categorization and tagging</li>
              <li>Text-to-speech with multiple voice options</li>
              <li>Sign language interpretation for videos</li>
              <li>Collaborative annotation and note-taking</li>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </PageLayout>
  );
};

export default ContentLibraryPage;