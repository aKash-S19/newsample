import React, { useState } from 'react';
import {
  Fab,
  Drawer,
  Box,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Slider,
  Switch,
  Button,
  Alert,
  Collapse
} from '@mui/material';
import {
  AccessibilityNew,
  Close,
  TextIncrease,
  TextDecrease,
  Contrast,
  VolumeUp,
  VoiceChat,
  RemoveRedEye,
  Hearing,
  TouchApp,
  Keyboard,
  Help,
  ExpandMore,
  ExpandLess
} from '@mui/icons-material';
import { useAccessibility } from '../../contexts/AccessibilityContext';

const AccessibilityTools: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const {
    fontSize,
    highContrast,
    reducedMotion,
    voiceNavigation,
    eyeTracking,
    screenReader,
    speechSynthesis,
    isVoiceNavigationActive,
    isEyeTrackingActive,
    increaseTextSize,
    decreaseTextSize,
    toggleHighContrast,
    toggleReducedMotion,
    toggleVoiceNavigation,
    toggleEyeTracking,
    updatePreferences,
    speak,
    announceToScreenReader,
    updateSpeechSettings
  } = useAccessibility();

  const handleDrawerOpen = () => {
    setDrawerOpen(true);
    announceToScreenReader('Accessibility menu opened');
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    announceToScreenReader('Accessibility menu closed');
  };

  const handleFontSizeChange = (_: Event, value: number | number[]) => {
    const newSize = Array.isArray(value) ? value[0] : value;
    updatePreferences({ fontSize: newSize });
    announceToScreenReader(`Font size set to ${newSize} pixels`);
  };

  const handleSpeechRateChange = (_: Event, value: number | number[]) => {
    const newRate = Array.isArray(value) ? value[0] : value;
    updateSpeechSettings({ rate: newRate });
    announceToScreenReader(`Speech rate set to ${newRate}`);
  };

  const emergencyHelp = () => {
    speak('Emergency help activated. If you need immediate assistance, press Alt+E to contact emergency services. For technical help, press Alt+H. For teacher assistance, press Alt+T.');
    announceToScreenReader('Emergency help instructions announced');
  };

  const speakCurrentPage = () => {
    const pageTitle = document.title;
    const mainContent = document.querySelector('main') || document.querySelector('[role="main"]') || document.body;
    const contentText = mainContent?.textContent?.slice(0, 500) || 'Unable to read page content';
    
    speak(`Current page: ${pageTitle}. Page content: ${contentText}`);
  };

  return (
    <>
      {/* Accessibility Floating Action Button */}
      <Fab
        color="primary"
        aria-label="Open accessibility tools"
        sx={{
          position: 'fixed',
          bottom: 16,
          right: 16,
          zIndex: 1000,
          '&:focus': {
            outline: '3px solid #ff0000',
            outlineOffset: '2px'
          }
        }}
        onClick={handleDrawerOpen}
        data-accessibility-id="accessibility-menu"
      >
        <AccessibilityNew />
      </Fab>

      {/* Accessibility Tools Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={handleDrawerClose}
        sx={{
          '& .MuiDrawer-paper': {
            width: 400,
            maxWidth: '90vw',
            padding: 2
          }
        }}
        role="dialog"
        aria-labelledby="accessibility-tools-title"
      >
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
          <Typography
            variant="h6"
            component="h2"
            id="accessibility-tools-title"
          >
            Accessibility Tools
          </Typography>
          <IconButton
            onClick={handleDrawerClose}
            aria-label="Close accessibility menu"
            sx={{ ml: 1 }}
          >
            <Close />
          </IconButton>
        </Box>

        <List sx={{ width: '100%' }}>
          {/* Quick Actions */}
          <ListItem>
            <Box width="100%">
              <Typography variant="subtitle2" gutterBottom>
                Quick Actions
              </Typography>
              <Box display="flex" gap={1} flexWrap="wrap">
                <Button
                  variant="outlined"
                  size="small"
                  onClick={emergencyHelp}
                  color="error"
                  startIcon={<Help />}
                >
                  Emergency Help
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={speakCurrentPage}
                  startIcon={<VolumeUp />}
                >
                  Read Page
                </Button>
              </Box>
            </Box>
          </ListItem>

          <Divider sx={{ my: 2 }} />

          {/* Text Size Control */}
          <ListItem>
            <Box width="100%">
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
                <Typography variant="subtitle2">
                  Text Size: {fontSize}px
                </Typography>
                <Box>
                  <IconButton
                    onClick={decreaseTextSize}
                    aria-label="Decrease text size"
                    size="small"
                  >
                    <TextDecrease />
                  </IconButton>
                  <IconButton
                    onClick={increaseTextSize}
                    aria-label="Increase text size"
                    size="small"
                  >
                    <TextIncrease />
                  </IconButton>
                </Box>
              </Box>
              <Slider
                value={fontSize}
                onChange={handleFontSizeChange}
                min={12}
                max={32}
                step={2}
                marks
                valueLabelDisplay="auto"
                aria-label="Font size"
              />
            </Box>
          </ListItem>

          <Divider sx={{ my: 1 }} />

          {/* Visual Accessibility */}
          <ListItem>
            <ListItemIcon>
              <Contrast />
            </ListItemIcon>
            <ListItemText primary="High Contrast" />
            <Switch
              checked={highContrast}
              onChange={toggleHighContrast}
              inputProps={{ 'aria-label': 'Toggle high contrast' }}
            />
          </ListItem>

          <ListItem>
            <ListItemIcon>
              <TouchApp />
            </ListItemIcon>
            <ListItemText primary="Reduced Motion" />
            <Switch
              checked={reducedMotion}
              onChange={toggleReducedMotion}
              inputProps={{ 'aria-label': 'Toggle reduced motion' }}
            />
          </ListItem>

          <Divider sx={{ my: 1 }} />

          {/* Voice and Audio */}
          <ListItem>
            <ListItemIcon>
              <VoiceChat />
            </ListItemIcon>
            <ListItemText 
              primary="Voice Navigation" 
              secondary={isVoiceNavigationActive ? 'Active' : 'Inactive'}
            />
            <Switch
              checked={voiceNavigation}
              onChange={toggleVoiceNavigation}
              inputProps={{ 'aria-label': 'Toggle voice navigation' }}
            />
          </ListItem>

          {voiceNavigation && (
            <ListItem sx={{ pl: 4 }}>
              <Box width="100%">
                <Typography variant="body2" gutterBottom>
                  Speech Rate: {speechSynthesis.rate.toFixed(1)}x
                </Typography>
                <Slider
                  value={speechSynthesis.rate}
                  onChange={handleSpeechRateChange}
                  min={0.5}
                  max={2.0}
                  step={0.1}
                  valueLabelDisplay="auto"
                  aria-label="Speech rate"
                />
              </Box>
            </ListItem>
          )}

          <ListItem>
            <ListItemIcon>
              <Hearing />
            </ListItemIcon>
            <ListItemText primary="Screen Reader Support" />
            <Switch
              checked={screenReader}
              onChange={() => updatePreferences({ screenReader: !screenReader })}
              inputProps={{ 'aria-label': 'Toggle screen reader support' }}
            />
          </ListItem>

          <Divider sx={{ my: 1 }} />

          {/* Motor Accessibility */}
          <ListItem>
            <ListItemIcon>
              <RemoveRedEye />
            </ListItemIcon>
            <ListItemText 
              primary="Eye Tracking" 
              secondary={isEyeTrackingActive ? 'Active - Look to select' : 'Inactive'}
            />
            <Switch
              checked={eyeTracking}
              onChange={toggleEyeTracking}
              inputProps={{ 'aria-label': 'Toggle eye tracking' }}
            />
          </ListItem>

          <ListItem>
            <ListItemIcon>
              <Keyboard />
            </ListItemIcon>
            <ListItemText primary="Keyboard Shortcuts" secondary="Alt+A: Accessibility menu" />
            <IconButton
              onClick={() => setShowHelp(!showHelp)}
              aria-label={showHelp ? 'Hide keyboard shortcuts' : 'Show keyboard shortcuts'}
            >
              {showHelp ? <ExpandLess /> : <ExpandMore />}
            </IconButton>
          </ListItem>

          <Collapse in={showHelp}>
            <Box sx={{ pl: 4, pr: 2 }}>
              <Alert severity="info" sx={{ mb: 2 }}>
                <Typography variant="body2">
                  <strong>Keyboard Shortcuts:</strong><br />
                  • Alt+H - Go to home/dashboard<br />
                  • Alt+S - Open search<br />
                  • Alt+M - Main menu<br />
                  • Alt+A - Accessibility menu<br />
                  • Ctrl+Plus - Increase font size<br />
                  • Ctrl+Minus - Decrease font size<br />
                  • Ctrl+Shift+C - Toggle contrast<br />
                  • Escape - Close modals
                </Typography>
              </Alert>
            </Box>
          </Collapse>

          <Divider sx={{ my: 2 }} />

          {/* Status Information */}
          <ListItem>
            <Box width="100%">
              <Typography variant="subtitle2" gutterBottom>
                Accessibility Status
              </Typography>
              <Box display="flex" flexWrap="wrap" gap={1}>
                {voiceNavigation && (
                  <Alert severity="success" sx={{ fontSize: '0.75rem', py: 0 }}>
                    Voice Navigation On
                  </Alert>
                )}
                {eyeTracking && (
                  <Alert severity="info" sx={{ fontSize: '0.75rem', py: 0 }}>
                    Eye Tracking On
                  </Alert>
                )}
                {highContrast && (
                  <Alert severity="warning" sx={{ fontSize: '0.75rem', py: 0 }}>
                    High Contrast On
                  </Alert>
                )}
                {screenReader && (
                  <Alert severity="info" sx={{ fontSize: '0.75rem', py: 0 }}>
                    Screen Reader Mode
                  </Alert>
                )}
              </Box>
            </Box>
          </ListItem>
        </List>
      </Drawer>
    </>
  );
};

export default AccessibilityTools;