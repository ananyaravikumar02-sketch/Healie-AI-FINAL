# Healie AI - Health Companion App

## Overview
Healie AI is a compassionate mobile health companion application that combines biomedical engineering, emotional intelligence, and inclusive design. The app uses camera-based photoplethysmography (PPG) to detect heart rate without external sensors and provides comprehensive accessibility features for users with diverse disabilities.

## Current State
**Version**: 1.0.0 MVP Complete  
**Last Updated**: November 08, 2025  
**Status**: ✅ Ready for User Testing & Deployment

## Recent Changes (November 08, 2025)
- ✅ **Verbal AI Comfort Mode Instructions**: Text-to-speech crisis guidance system
  - Welcome message when comfort mode activates
  - Spoken breathing instructions (inhale, hold, exhale) synced with visual animation
  - Calming affirmations spoken every 2 breathing cycles
  - Grounding exercises (5-4-3-2-1 technique) spoken every 3 cycles
  - Coping tips for panic attacks and crisis management
  - Toggleable voice guidance with speaker icon (top-left in comfort mode)
  - Uses Web Speech API for natural-sounding voice
- ✅ **Comprehensive Voice Command System**: Context-aware task completion on all pages
  - Monitor: "Start monitor" / "Stop monitor" to control heart rate measurement
  - Comfort: "Activate" / "Help" / "Calm me" to start breathing exercises, "Call" for emergency contact
  - Journal: "Very sad" / "Happy" / etc. to select moods, "Save mood" to submit, "Log mood" to open dialog
  - Profile: "Dark mode" / "Enable dark mode" to toggle theme, "Add contact" to create emergency contact
  - Navigation: "Go to [page]" works globally from any page
- ✅ Enhanced voice button visibility: Larger (56px), peachy accent background, shadow, z-index 50
- ✅ Created VOICE_COMMANDS.md reference guide with all available commands
- ✅ Completed full-stack MVP implementation with all core features
- ✅ Fixed all emoji usage by replacing with Lucide icon components (Frown, Meh, Minus, Smile, Laugh, BookOpen)
- ✅ Added comprehensive data-testid attributes to all interactive elements for automated testing
- ✅ Implemented complete backend API with Zod validation and in-memory storage
- ✅ Connected all frontend components to backend APIs with React Query
- ✅ Passed comprehensive end-to-end testing covering all user flows
- ✅ Architect-approved implementation with no critical issues

### Completed Features
1. **Onboarding Wizard** - Accessibility preferences setup and emergency contacts onboarding
2. **Heart Rate Monitor** - Camera-based PPG interface with start/stop controls
3. **Emergency Comfort Mode** - Breathing exercises with 4-7-8 pattern and affirmations
4. **Mood Journal** - Icon-based mood tracking (Very Sad to Very Happy) with notes
5. **Profile & Settings** - Emergency contacts management, dark mode toggle, accessibility settings
6. **Bottom Navigation** - Persistent navigation across all pages
7. **Voice Commands** - Speech recognition for hands-free navigation
8. **Accessibility** - Screen reader optimization, haptic feedback, high contrast mode

## Project Architecture

### Frontend (React + TypeScript)
- **Framework**: React 18 with Vite
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query v5 for server state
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
- 4-7-8 breathing technique visualization with blooming flower animation
- **Verbal AI Guidance**: Text-to-speech instructions for crisis support
  - Welcome message: "I'm here with you. Let's breathe together."
  - Breathing instructions: Guides user through inhale, hold, exhale phases
  - Calming affirmations: Spoken every 2 breathing cycles
  - Grounding exercises: 5-4-3-2-1 technique spoken every 3 cycles
  - Coping tips: Evidence-based crisis management strategies
  - Toggle button for users who prefer silence
- Rotating visual affirmations for emotional support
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
- 5-level icon-based mood tracking (Very Sad to Very Happy using Lucide icons)
- Optional text notes for reflection
- Timeline view of mood history
- Touch-optimized interface with large targets

#### 5. Emergency Contacts
- Manage multiple emergency contacts
- Primary contact designation
- One-tap calling and messaging
- Relationship tracking

#### 6. Voice Command System
- **Context-Aware Task Completion**: Each page responds to relevant voice commands
- **Large Peachy Microphone Button**: 56px floating button with accent background, shadows, and z-index 50
- **Global Navigation**: "Go to [page]" works from anywhere
- **Monitor Page**: Start/stop heart rate measurements hands-free
- **Comfort Page**: Activate breathing exercises, call emergency contacts
- **Journal Page**: Select moods (very sad to very happy), submit entries, open dialogs
- **Profile Page**: Toggle dark mode, add emergency contacts
- **Toast Feedback**: Visual confirmation for all executed voice commands
- **Event-Based Architecture**: Custom 'voiceCommand' events broadcast to active page
- See VOICE_COMMANDS.md for complete reference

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
├── routes.ts              # API endpoints (all implemented)
├── storage.ts             # Data storage interface (MemStorage)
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
- **Icons**: Lucide React (no emojis)

### API Endpoints (All Implemented ✅)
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
7. No emoji usage (all visual indicators use proper icon components)

### Testing Status
✅ **End-to-End Testing Complete**
- Onboarding flow (accessibility preferences + emergency contacts)
- Home dashboard navigation
- Heart rate monitor interface
- Emergency comfort mode activation
- Mood journal entry creation and display
- Emergency contact management (add/delete)
- Dark mode toggle functionality
- All API endpoints working correctly
- All data-testid attributes verified

### Browser Compatibility
- **Required**: Modern browsers with support for:
  - MediaDevices API (camera access)
  - Web Speech API (voice commands)
  - Vibration API (haptic feedback)
  - Geolocation API (location sharing)
- **Recommended**: Chrome/Edge 90+, Safari 14+, Firefox 88+

### Privacy & Security
- No external data transmission in MVP
- All data stored locally (in-memory)
- Camera feed not recorded or transmitted
- Location sharing requires explicit user action
- No third-party analytics or tracking

## Deployment Readiness

### Production Considerations
1. **Database Migration**: Replace in-memory storage with PostgreSQL for data persistence
2. **Performance Testing**: Validate camera PPG processing on target mobile devices
3. **Accessibility Audit**: Test with actual screen readers and assistive technologies
4. **Mobile Optimization**: Validate on iOS/Android browsers and various screen sizes
5. **Analytics**: Consider privacy-friendly analytics for usage insights

### Known Limitations (MVP)
- In-memory storage (data not persisted between server restarts)
- Simplified PPG algorithm (uses basic signal processing)
- SMS/location sharing requires native device capabilities
- Voice commands require browser support for Web Speech API
- Torch/flash control limited by browser capabilities

## User Preferences & Customization
- **No emoji usage anywhere**: All mood indicators and visual feedback use Lucide icon components
- **Material Design 3 inspired**: Inter font, minimum 48px touch targets, emotion-driven colors
- **Comprehensive testing**: All interactive elements have data-testid attributes for automated testing
- **Mobile-first responsive design**: Optimized for 320px to 2048px viewport widths

## How to Run
```bash
npm run dev
```
This starts both the Express backend (port 5000) and Vite frontend dev server with hot module replacement.

## Next Steps for Production
1. Replace MemStorage with PostgreSQL database
2. Conduct comprehensive accessibility testing with actual assistive technologies
3. Performance profiling of camera-based heart rate detection on mobile devices
4. User acceptance testing with target audience
5. Deploy to production environment