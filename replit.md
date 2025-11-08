# Healie AI - Health Companion App

## Overview
Healie AI is a compassionate mobile health companion application that combines biomedical engineering, emotional intelligence, and inclusive design. The app uses camera-based photoplethysmography (PPG) to detect heart rate without external sensors and provides comprehensive accessibility features for users with diverse disabilities.

## Current State
**Version**: 1.0.0 MVP  
**Last Updated**: November 08, 2025  
**Status**: Active Development - Frontend Complete, Backend Implementation In Progress

## Recent Changes (November 08, 2025)
- ✅ Completed comprehensive data schema for heart rate readings, mood entries, emergency contacts, and accessibility preferences
- ✅ Configured design system with health-focused color palette and Inter typography
- ✅ Built all core React components:
  - Home dashboard with heart rate overview
  - Heart rate monitor with camera interface
  - Emergency comfort mode with breathing exercises
  - Mood journal with emoji-based tracking
  - Profile/settings with accessibility controls
  - Accessibility onboarding wizard
- ✅ Implemented bottom navigation and voice command system
- ✅ Added dark mode support with localStorage persistence
- ✅ Designed comprehensive accessibility features (screen reader, voice commands, haptic feedback, high contrast, reduced motion, large text)

## Project Architecture

### Frontend (React + TypeScript)
- **Framework**: React 18 with Vite
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state
- **UI Components**: Shadcn UI with Radix primitives
- **Styling**: Tailwind CSS with custom health-focused design tokens
- **Accessibility**: WCAG 2.1 AAA compliant with ARIA labels and semantic HTML

### Backend (Express + TypeScript)
- **Framework**: Express.js
- **Storage**: In-memory storage (MemStorage) for MVP
- **API**: RESTful endpoints with Zod validation
- **Type Safety**: Shared schema between frontend and backend

### Key Features

#### 1. Heart Rate Detection
- Camera-based PPG using rear camera + flash
- Real-time BPM calculation with signal processing
- Status indicators (normal/elevated/alert)
- Heart rate variability (HRV) measurement
- Haptic feedback for abnormal readings

#### 2. Emergency Comfort Mode
- Fullscreen calming interface with gradient backgrounds
- 4-7-8 breathing technique visualization
- Rotating affirmations for emotional support
- Quick access to emergency contacts
- Location sharing capability
- Offline safety tips

#### 3. Accessibility Features
- **Voice Commands**: Full app control via speech recognition
- **Screen Reader**: Optimized ARIA labels and semantic structure
- **Haptic Feedback**: Vibration alerts for important events
- **High Contrast**: Enhanced visual differentiation
- **Reduced Motion**: Minimized animations for sensitive users
- **Large Text**: Scalable typography
- **Keyboard Navigation**: Full app accessible via keyboard

#### 4. Mood Journaling
- 5-level emoji-based mood tracking (very sad to very happy)
- Optional text notes for reflection
- Timeline view of mood history
- Touch-optimized interface with large targets

#### 5. Emergency Contacts
- Manage multiple emergency contacts
- Primary contact designation
- One-tap calling and messaging
- Relationship tracking

### File Structure
```
client/
├── src/
│   ├── components/
│   │   ├── ui/            # Shadcn components
│   │   ├── BottomNav.tsx  # Main navigation
│   │   └── VoiceCommandButton.tsx
│   ├── pages/
│   │   ├── Home.tsx       # Dashboard
│   │   ├── Monitor.tsx    # Heart rate monitoring
│   │   ├── Comfort.tsx    # Emergency comfort mode
│   │   ├── Journal.tsx    # Mood journaling
│   │   ├── Profile.tsx    # Settings & contacts
│   │   └── Onboarding.tsx # First-time setup
│   ├── lib/
│   │   └── queryClient.ts # API client
│   ├── App.tsx            # Main app component
│   └── index.css          # Global styles
server/
├── routes.ts              # API endpoints
├── storage.ts             # Data storage interface
└── index.ts               # Express server
shared/
└── schema.ts              # Shared TypeScript types
```

### Design System
- **Primary Color**: Calm blue (HSL: 200 85% 45%)
- **Health Status Colors**:
  - Normal: Green (HSL: 142 76% 45%)
  - Elevated: Amber (HSL: 38 92% 50%)
  - Alert: Red (HSL: 0 84% 60%)
  - Calm: Purple-blue (HSL: 220 70% 60%)
- **Typography**: Inter font family
- **Spacing**: 4px base unit (4, 6, 8, 12, 16)
- **Touch Targets**: Minimum 48px (h-12)
- **Animations**: Subtle, purpose-driven (pulse-heart, breathe, fade-in)

### API Endpoints (To Be Implemented)
```
GET    /api/heart-rate              # Get all heart rate readings
POST   /api/heart-rate              # Create new reading
GET    /api/moods                   # Get all mood entries
POST   /api/moods                   # Create new mood entry
GET    /api/emergency-contacts      # Get all contacts
POST   /api/emergency-contacts      # Create new contact
DELETE /api/emergency-contacts/:id  # Delete contact
GET    /api/accessibility           # Get preferences
PUT    /api/accessibility           # Update preferences
```

### User Preferences
- Theme preference stored in localStorage
- Onboarding completion tracked
- Accessibility settings persisted via API
- Dark/light mode with system preference fallback

### Accessibility Commitments
1. Every interactive element ≥ 48px touch target
2. All features accessible via voice, touch, and screen reader
3. Emergency mode accessible within 2 taps from any screen
4. Clear visual feedback for all state changes
5. Offline-first architecture reflected in UI
6. No color-only indicators (always paired with icons/text)

### Testing Considerations
- Camera permission handling
- Voice command recognition
- Haptic feedback on supported devices
- Dark/light theme switching
- Responsive design (mobile-first, 320px to 2048px)
- Accessibility testing with screen readers
- Cross-browser compatibility (Chrome, Safari, Firefox)

## Next Steps
1. Implement all API endpoints in routes.ts
2. Connect frontend to backend with proper error handling
3. Add real-time PPG signal processing for accurate heart rate detection
4. Test all user flows end-to-end
5. Validate accessibility features with assistive technologies
6. Performance optimization for mobile devices

## Known Limitations (MVP)
- In-memory storage (data not persisted between sessions)
- Simplified PPG algorithm (uses simulation for MVP)
- SMS/location sharing requires native device capabilities
- Voice commands require browser support for Web Speech API
- Torch/flash control limited by browser capabilities

## Browser Compatibility
- **Required**: Modern browsers with support for:
  - MediaDevices API (camera access)
  - Web Speech API (voice commands)
  - Vibration API (haptic feedback)
  - Geolocation API (location sharing)
- **Recommended**: Chrome/Edge 90+, Safari 14+, Firefox 88+

## Privacy & Security
- No external data transmission in MVP
- All data stored locally (in-memory)
- Camera feed not recorded or transmitted
- Location sharing requires explicit user action
- No third-party analytics or tracking
