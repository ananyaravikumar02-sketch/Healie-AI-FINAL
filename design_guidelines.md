# Healie AI Design Guidelines

## Design Approach: Material Design 3 (Medical + Emotional Hybrid)

**Rationale**: Material Design 3 provides robust accessibility foundations, adaptive color systems for emotional states, and proven mobile patterns for health applications. We'll blend Material's structure with warm, empathetic touches to create a caring companion feel.

---

## Typography System

**Primary Font**: Inter (Google Fonts)
- Display: 32px/40px, Semi-bold - Hero headings, onboarding
- Heading: 24px/32px, Semi-bold - Section titles, feature names
- Subheading: 18px/24px, Medium - Card titles, labels
- Body: 16px/24px, Regular - Primary content, descriptions
- Caption: 14px/20px, Regular - Timestamps, metadata
- Large Button Text: 18px/24px, Medium - Primary CTAs
- Accessible Text: Minimum 16px for all interactive elements

---

## Layout & Spacing

**Tailwind Units**: Standardize on 4, 6, 8, 12, 16 for consistency
- Component padding: p-4 (mobile), p-6 (tablet+)
- Section spacing: space-y-8 for grouped content
- Card margins: m-4 between cards
- Safe zones: Top/bottom 12, sides 4 (mobile), 6 (tablet+)
- Thumb-friendly touch targets: Minimum 48px (h-12) for all interactive elements

**Grid System**:
- Single column mobile-first (< 768px)
- 2-column for mood/stats displays (≥ 768px)
- Dashboard cards use full-width stacking on mobile

---

## Core Components

### Navigation
- **Bottom Tab Bar**: Fixed navigation with 4 primary sections (Heart Monitor, Comfort, Journal, Profile)
- Large icons (32px) with labels underneath
- Active state: Filled icon + accent color
- Inactive: Outline icon + muted color

### Heart Rate Monitor Interface
- **Live Display Card**: Centered BPM reading (96px font size), pulsing animation synced to heartbeat
- Finger placement guidance: Top overlay with camera feed + alignment guide (ring visual)
- Status indicators: Color-coded zones (Green: normal, Amber: elevated, Red: alert)
- Start/Stop button: Large circular FAB (64px), bottom-center placement

### Emergency Comfort Mode
- **Fullscreen Takeover**: Gentle gradient background (calm blues/purples)
- Breathing Circle: Center-screen, expanding/contracting animation (4-7-8 breathing pattern)
- Affirmation Text: Top third, 24px font, gentle fade-in/out cycle
- Emergency Actions: Bottom sheet with 3 large buttons:
  - Call Emergency Contact (48px height, icon + label)
  - Send Location (48px height)
  - Exit to Safety Tips (48px height, outline style)

### Accessibility Onboarding
- **Card-Based Wizard**: One preference per screen
- Each option: 64px height card with icon, title, description
- Multi-select allowed: Checkboxes in top-right of cards
- Voice prompt: "Tap or say the number of your choice"
- Skip option always visible

### Mood Journal
- **Emoji Slider**: Horizontal 5-emoji scale (very sad to very happy)
- Large touch targets: 56px per emoji
- Selected state: Scale up 1.2x + subtle bounce
- Optional text input: Expandable textarea below slider
- Comic-style reflection cards: Pre-filled prompts in speech bubbles

### Data Visualization
- **Trend Graphs**: Line charts for heart rate over time
- Simplified y-axis: Only show min/normal/max labels
- Touch-to-reveal: Data point values on tap
- Time range selector: Segmented control (Day/Week/Month)

---

## Accessibility Architecture

### Voice Commands
- Floating mic button: Bottom-right corner, always visible
- Voice feedback: Toast messages confirm actions
- Supported commands: "Check my heart rate", "Start comfort mode", "Log my mood"

### Screen Reader Optimization
- Semantic heading hierarchy on all screens
- Alt text for all icons and graphs
- Announced state changes: "Heart rate detected: 72 BPM"
- Skip navigation links on complex screens

### High Contrast Mode
- Toggle in settings
- Increased border weights (2px → 4px)
- Stronger color differentiation
- No color-only indicators (always pair with icons/text)

### Haptic Feedback
- Subtle pulse: Heart rate detected
- Double tap: Emergency mode activated
- Long vibration: Abnormal reading alert

---

## Color Philosophy

**Emotion-Driven System** (colors specified in implementation):
- Calm state: Cool, muted tones
- Alert state: Warm, attention-grabbing tones
- Success/normal: Balanced, reassuring tones
- Interactive elements: High contrast against backgrounds

---

## Key Interactions

**Minimal Animations**:
- Heart rate pulse: Subtle scale (1.0 → 1.05) synced to BPM
- Breathing guide: Smooth scale + opacity transitions (3s duration)
- Page transitions: Simple slide (300ms)
- **NO** decorative parallax, scroll-triggered effects, or unnecessary motion

**Touch Gestures**:
- Swipe between journal entries
- Long-press for voice command activation
- Pull-to-refresh on trend screens

---

## Images & Visual Assets

**Icons**: Heroicons (CDN) - outline style for inactive, solid for active states
**Illustrations**: Use placeholders for:
- Onboarding screens: Friendly character demonstrating features
- Empty states: Encouraging visuals ("No readings yet - let's start!")
- Comfort mode backgrounds: Abstract calming patterns

**Hero Elements**: None - this is a utility app, not marketing. Lead with functionality.

---

## Screen-Specific Layouts

1. **Home/Dashboard**: Heart rate card (primary), quick stats grid (2-column: HRV, last reading), mood prompt card
2. **Monitor Screen**: Camera viewfinder (60% height), placement guide overlay, BPM display below, start button
3. **Comfort Mode**: Fullscreen breathing circle, top affirmation text, bottom action sheet
4. **Journal**: Timeline of mood entries, FAB to add new entry
5. **Profile**: Settings list, accessibility toggles grouped, emergency contacts section

---

**Critical Success Factors**:
- Every interactive element ≥ 48px touch target
- All features accessible via voice, touch, and screen reader
- Emergency mode accessible within 2 taps from any screen
- Clear visual feedback for all state changes
- Offline-first architecture reflected in UI (no loading spinners without context)