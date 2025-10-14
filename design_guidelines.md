# Design Guidelines: Flag Guessing Crypto Game

## Design Approach: Gaming-First with Web3 Integration

**Reference Inspiration**: Modern competitive gaming UIs (Valorant, Fortnite) combined with sleek crypto interfaces (Phantom Wallet, Solana ecosystem apps). The design emphasizes energy, competition, and clarity while maintaining professionalism for financial transactions.

**Core Principle**: Create an exciting, arcade-like gaming experience that makes crypto interactions feel seamless and fun rather than intimidating.

---

## Color Palette

### Primary Game Colors (Dark Mode)
- **Background Base**: 220 25% 10% (deep blue-black)
- **Background Elevated**: 220 20% 15% (card surfaces)
- **Primary Accent**: 270 80% 60% (vibrant purple - Solana brand aligned)
- **Success Green**: 142 70% 50% (correct answers, positive actions)
- **Error Red**: 0 75% 60% (wrong answers, insufficient funds)
- **Warning Gold**: 45 90% 55% (hints, special actions)

### Game State Colors
- **Active Game**: Gradient from 270 80% 60% to 200 70% 55% (purple to cyan)
- **Idle/Waiting**: 220 15% 25% (muted gray-blue)
- **Countdown Timer**: 30 85% 55% (orange-red urgency)

### Text & UI
- **Primary Text**: 0 0% 95% (near white)
- **Secondary Text**: 220 10% 65% (muted blue-gray)
- **Disabled**: 220 5% 40%

---

## Typography

**Font Stack**:
- **Primary (UI/Body)**: 'Inter' - Clean, readable, modern
- **Display (Headers/Scores)**: 'Space Grotesk' - Geometric, gaming aesthetic
- **Mono (Wallet/Token)**: 'JetBrains Mono' - Technical crypto feel

**Hierarchy**:
- Hero Score Display: 4xl-6xl, font-bold, Space Grotesk
- Game Title: 2xl-3xl, font-bold, tracking-tight
- Body/Chat: base, font-normal, Inter
- Wallet Address: sm, font-mono, JetBrains Mono

---

## Layout System

**Spacing Units**: Tailwind units of **3, 4, 6, 8, 12, 16** (e.g., p-4, gap-6, mb-8)

**Grid Structure**:
- Main game area: 60% width (flag + input)
- Sidebar: 40% width (leaderboard + chat)
- Mobile: Stack vertically with game-first priority

**Component Spacing**:
- Section padding: p-6 to p-8
- Card gaps: gap-4
- Button spacing: px-6 py-3

---

## Core Components

### Game Arena
- **Flag Display**: Large centered card (min-h-64) with subtle glow effect using box-shadow with primary color
- **Input Field**: Full-width with live validation, enter-to-submit
- **Timer Bar**: Animated progress bar at top, color shifts from green→yellow→red as time depletes
- **Score Display**: Large animated counter in top-right, pulsates on score change

### Wallet Connection Panel
- **Status Badge**: Floating top-right showing connection state (Connected/Not Connected)
- **Balance Display**: Token amount with USD equivalent, refreshes on transaction
- **Quick Actions**: "Buy Tokens" and "Disconnect" as icon buttons

### Leaderboard Card
- **Top 10 List**: Ranked cards with position badge, username, score
- **Current User Highlight**: Distinct color (primary accent) when user appears
- **Real-time Updates**: Smooth transitions when rankings change

### Chat/Answer Feed
- **Message Bubbles**: 
  - User answers: Right-aligned, semi-transparent primary accent background
  - Correct answers: Green border glow effect
  - Wrong answers: Red strikethrough animation
- **Command Hints**: Displayed as pill badges (/help, /rules, /leaderboard)

### Game States UI
- **Idle Screen**: "Connect Wallet to Play" hero with animated Solana logo
- **Free Plays Counter**: Prominent display "2 free plays remaining"
- **Pay Wall**: Clear modal "Unlock Game: 0.01 SOL per round" with token balance check
- **Hint Panel**: Collapsible bottom drawer with progressive reveal buttons

---

## Navigation & Controls

**Top Bar**:
- Logo/Title (left)
- Token balance (center) 
- Wallet status + commands menu (right)

**Bottom Bar**:
- Hint button (left)
- Input field (center, 60% width)
- Submit button (right)

**Mobile Navigation**: Hamburger menu for secondary actions, game controls remain fixed at bottom

---

## Animations & Interactions

**Critical Animations Only**:
- Score increment: Number count-up with scale pulse
- Correct answer: Confetti burst + green flash overlay (200ms)
- Wrong answer: Screen shake + red vignette (150ms)
- Timer: Smooth countdown with color transition
- Leaderboard update: Slide-in animation for rank changes

**Micro-interactions**:
- Button press: Scale to 0.95 on active
- Card hover: Lift with subtle shadow (translate-y-1)
- Input focus: Primary accent border glow

---

## Sound Integration

**Audio Elements** (using Howler.js or Web Audio API):
- Background music: Loop, volume 30%, toggle control in top-right
- Correct answer: Triumphant chime
- Wrong answer: Error buzz
- Timer warning: Beep at 10s, 5s, 3s, 2s, 1s
- New game: Start bell
- Hint reveal: Whoosh sound

---

## Images

**Game Assets**:
- **Country Flags**: SVG format from CDN (flagcdn.com or similar), displayed at 320x240px minimum
- **Background Pattern**: Subtle geometric grid overlay at 10% opacity (can be CSS-generated)
- **Wallet Icons**: Phantom, Solflare logos for connection options (32x32px)
- **Achievement Badges**: Small SVG icons for milestones (16x16px)

**No Hero Image**: This is a game interface, not a marketing page - prioritize functional gameplay area

---

## Token-Gated Flow

**Free Play Display**:
- Prominent counter in hero: "3 FREE PLAYS REMAINING"
- After depletion: Animated transition to pay-wall modal

**Payment Modal**:
- Clear pricing: "0.01 SOL per game (~$0.10 USD)"
- Token balance check with color indicators (green=sufficient, red=insufficient)
- "Buy More Tokens" CTA linking to exchange

**Hint Purchase**:
- Slide-up drawer from bottom
- "Reveal Hint: 0.10 SOL ($1)" with countdown timer
- Progressive reveal: Capital → Region → First 3 letters

---

## Responsive Breakpoints

- **Desktop (lg:)**: Full sidebar layout, all features visible
- **Tablet (md:)**: Stacked leaderboard below game, chat as overlay
- **Mobile (base)**: 
  - Game fullscreen
  - Leaderboard/chat as bottom drawer (swipe up)
  - Wallet panel as top dropdown

---

## Accessibility & Dark Mode

**Contrast**: Maintain WCAG AA standards (4.5:1 for text)
**Focus States**: Visible 2px accent border on all interactive elements
**Screen Reader**: Aria labels for game state, score changes, wallet status
**Keyboard Nav**: Tab order: Wallet → Input → Hint → Commands

**Dark Mode Only**: This gaming interface is designed exclusively for dark mode (high contrast, reduced eye strain for extended play).