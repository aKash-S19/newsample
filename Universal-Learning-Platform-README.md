# Universal Learning Platform

A comprehensive, fully functional accessibility-first learning platform built with React, TypeScript, and Material-UI. This platform serves students with all types of disabilities through personalized learning experiences, AI-powered assistance, and complete accessibility integration.

## 🎯 Key Features

### ♿ Accessibility Features

- **Screen Reader Optimization** - Full semantic HTML and ARIA labels
- **Voice Navigation** - Voice commands for complete hands-free navigation
- **Eye Tracking Support** - Gaze-based interaction for motor-impaired users
- **High Contrast Mode** - WCAG 2.1 AAA compliant color schemes
- **Keyboard Navigation** - Complete keyboard accessibility with custom shortcuts
- **Text-to-Speech** - Multi-voice TTS with rate and pitch control
- **Large Text Support** - Scalable fonts from 12px to 32px
- **Reduced Motion** - Respects user preferences for motion sensitivity
- **Switch Control** - Support for adaptive switches and input devices

### 🔐 Authentication System

- **Demo Credentials Available**:
  - **Student**: `student@demo.com` / `demo123`
  - **Teacher**: `teacher@demo.com` / `demo123`
  - **Parent**: `parent@demo.com` / `demo123`
  - **Admin**: `admin@demo.com` / `demo123`
- Secure role-based access control
- Disability profile setup wizard
- Accessibility preferences configuration

### 📚 Learning Management

- **Dashboard** - Personalized learning overview with accessibility features
- **Study Center** - Interactive lessons with adaptive interfaces
- **Assessment Center** - Accessible testing with multiple input methods
- **Content Library** - Multi-format accessible content
- **Analytics** - Learning progress tracking with visual and audio feedback

## 🚀 Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start development server**

   ```bash
   npm run dev
   ```

3. **Open in browser**
   - Go to `http://localhost:5173`
   - Use demo credentials to login
   - Access accessibility tools via the floating button (bottom right)

### Quick Demo Access

1. Open the application
2. Use any of the demo credentials listed above
3. Explore the accessibility tools via the floating accessibility button
4. Try voice commands: "Alt+A" opens accessibility menu
5. Test keyboard navigation with Tab and custom shortcuts

## 🛠 Technology Stack

### Frontend

- **React 18** - Modern React with hooks and context
- **TypeScript** - Full type safety and IntelliSense
- **Material-UI (MUI)** - Accessible component library
- **React Router** - Client-side routing
- **React Query** - Server state management
- **React Hook Form** - Accessible form handling

### Accessibility

- **WCAG 2.1 AAA** - Highest accessibility standards
- **ARIA** - Comprehensive screen reader support
- **Semantic HTML** - Proper document structure
- **Focus Management** - Keyboard navigation optimization
- **Voice Control** - Speech recognition integration
- **Eye Tracking** - Gaze interaction support

### Keyboard Shortcuts

- `Alt+A` - Open accessibility menu
- `Alt+H` - Go to home/dashboard
- `Alt+S` - Open search
- `Alt+M` - Main menu
- `Ctrl+Plus` - Increase font size
- `Ctrl+Minus` - Decrease font size
- `Ctrl+Shift+C` - Toggle high contrast
- `Escape` - Close modals/overlays

### Voice Commands

- "Go to dashboard" - Navigate to main page
- "Open accessibility menu" - Show accessibility tools
- "Read this page" - TTS page content
- "Increase text size" - Larger fonts
- "High contrast on/off" - Toggle contrast
- "Help me" - Emergency assistance

---

**The Universal Learning Platform demonstrates how modern web applications can be built with accessibility as a core feature, not an afterthought.** Every component, interaction, and feature has been designed to be usable by individuals with diverse abilities and learning needs.

To experience the platform, simply run `npm run dev` and explore with the demo credentials provided above!
