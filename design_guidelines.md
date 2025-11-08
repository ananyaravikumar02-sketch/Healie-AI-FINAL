# Healie AI Design Guidelines (Pastel & Floral Theme)

## Design Approach: Material Design 3 with Nature-Inspired Softness

**Rationale**: Material Design 3's accessibility foundation paired with pastel florals creates a nurturing health companion. Soft, organic shapes and nature motifs reduce anxiety while maintaining functional clarity.

---

## Color System (Pastel & Floral Palette)

**Primary Colors**:
- Soft Lavender: #E8D5F2 (primary actions, active states)
- Mint Green: #D4F1E8 (success, normal readings)
- Peachy Rose: #FFD8CC (warm accents, comfort mode)
- Soft Pink: #FFE5EC (backgrounds, cards)
- Sage Green: #B8D4C8 (calm states, secondary actions)

**Semantic Colors**:
- Normal Heart Rate: Mint Green (#D4F1E8)
- Elevated: Soft Amber (#FFE4B5)
- Alert: Coral (#FFB3B3) - never bright red
- Background: Off-white (#FEFBF6) with subtle peachy undertone
- Text: Charcoal (#3A3A3A) for readability
- Muted Text: Gray-Lavender (#9B8AA3)

**Surface Treatment**:
- Cards: White (#FFFFFF) with subtle drop shadows
- Elevated surfaces: Slight gradient from white to pastel tint
- Bottom navigation: White with soft lavender tint (#F9F6FC)

---

## Typography System

**Font**: Inter (Google Fonts)
- Display: 32px/40px, Semi-bold
- Heading: 24px/32px, Semi-bold  
- Subheading: 18px/24px, Medium
- Body: 16px/24px, Regular
- Caption: 14px/20px, Regular
- Minimum interactive text: 16px

---

## Layout & Spacing

**Tailwind Units**: 4, 6, 8, 12, 16
- Component padding: p-4 (mobile), p-6 (tablet+)
- Section spacing: space-y-8
- Card margins: m-4
- Safe zones: Top/bottom 12, sides 4 (mobile), 6 (tablet+)
- Touch targets: Minimum 48px (h-12)

**Border Radius**: Organic, rounded aesthetic
- Cards: rounded-2xl (16px)
- Buttons: rounded-full (large CTAs), rounded-xl (secondary)
- Input fields: rounded-xl
- Modal corners: rounded-3xl

---

## Visual Language

**Floral Accents**:
- Subtle watercolor floral patterns in card headers (opacity 0.15)
- Delicate leaf motifs in empty states
- Blooming flower animation for comfort mode breathing circle
- Organic curved lines replacing sharp dividers

**Shapes & Patterns**:
- Soft blob shapes for backgrounds (SVG organic forms)
- Gentle wave patterns in hero sections
- Rounded everything - no sharp corners
- Subtle petal shapes for status indicators

---

## Core Components

### Navigation
- **Bottom Tab Bar**: White with soft lavender tint, floating effect (4px elevation)
- Icons: Heroicons with 32px size, rounded variants preferred
- Active: Lavender fill with small floral icon accent
- Labels: 14px beneath icons

### Heart Rate Monitor
- **Live Display**: 96px BPM number in soft lavender
- Pulsing circle: Gradient from mint to lavender, synchronized to heartbeat
- Finger placement: Organic rounded rectangle guide with petal motif
- Start button: 64px circular FAB in peachy rose, white icon

### Emergency Comfort Mode
- **Fullscreen**: Gradient background (lavender → soft pink)
- Breathing Circle: Blooming flower animation (petals expand/contract)
- Affirmation Text: 24px in charcoal, top third, gentle fade
- Action buttons: Soft pink background, rounded-full, 48px height
- Floral pattern overlay: Subtle watercolor flowers at screen edges (opacity 0.1)

### Mood Journal
- **Emoji Slider**: 5 hand-drawn style faces in pastel colors
- Touch targets: 56px circular zones
- Selected: Soft glow effect (lavender shadow, 8px blur)
- Entry cards: White with mint green left border (4px), floral corner accent
- Text input: Rounded-xl with soft pink focus ring

### Accessibility Onboarding
- **Wizard Cards**: One preference per screen, white cards with floral header image
- Options: 64px height, rounded-xl, soft shadows
- Selected state: Lavender border (3px) + checkmark in mint circle
- Voice prompt: Speech bubble style with peachy background

### Data Visualization
- **Trend Graphs**: Soft gradient fills below lines (mint → transparent)
- Line colors: Lavender for heart rate, sage for HRV
- Y-axis labels: Minimal, soft gray text
- Time selector: Rounded-full segmented control in soft pink

---

## Accessibility Features

**Voice Commands**:
- Floating mic: Bottom-right, peachy rose circular button
- Feedback: Toast with mint green background

**High Contrast Mode**:
- Increases border weights to 4px
- Replaces pastels with saturated equivalents
- Maintains floral aesthetic with higher contrast patterns

**Haptic Feedback**:
- Gentle pulses for all confirmations
- Stronger for emergency mode

---

## Animations (Minimal & Purposeful)

- Heart pulse: 1.0 → 1.05 scale, mint glow
- Breathing guide: 4s expansion cycle, petal-like organic easing
- Page transitions: Soft slide with slight fade (300ms)
- Button press: Subtle scale down (0.95) + shadow reduction
- **NO** parallax, decorative scroll effects, or aggressive motion

---

## Images & Visual Assets

**Icons**: Heroicons (outline/solid) via CDN
**Illustrations**:
- Onboarding: Soft watercolor character with flowers
- Empty states: Gentle botanical illustrations (potted plants, small blooms)
- Comfort mode: Abstract pastel floral patterns

**Hero Elements**: None - utility app leads with functionality

**Decorative Elements**:
- Subtle floral watermarks in card corners
- Organic wave dividers between sections
- Soft gradient overlays on white surfaces

---

## Screen Layouts

1. **Dashboard**: Heart rate card (white, floral corner accent), 2-column stats (mint/lavender backgrounds), mood prompt (soft pink)
2. **Monitor**: Camera viewfinder (60% height), rounded organic guide overlay, BPM below in lavender, peachy FAB
3. **Comfort Mode**: Fullscreen floral gradient, blooming breathing circle, pastel action buttons
4. **Journal**: Timeline with alternating mint/pink entry cards, floating peachy FAB
5. **Profile**: Grouped settings in white cards, floral section headers, emergency contacts in coral-tinted card

---

## Critical Principles

- All interactive elements ≥ 48px
- Maintain WCAG AA contrast despite pastels (use darker text)
- Floral accents decorative only, never convey information alone
- Rounded, organic shapes throughout - no harsh angles
- Emergency features accessible within 2 taps
- Nurturing aesthetic never compromises functional clarity