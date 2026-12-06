# Design

<!-- impeccable:design-schema 1 -->

## Visual Identity

### DOS Terminal Aesthetic

Learn-Typing is designed as a pure DOS terminal interface—white/light-gray monospace text on pure black background. The aesthetic honors the heritage of 1980s typing tutors while serving contemporary German school children with absolute clarity and minimal decoration.

### Palette

- **Background**: Pure black (#000000)
- **Primary Text**: Light gray (#e0e0e0)
- **Bright Text**: Pure white (#ffffff)
- **Dim Text**: Medium gray (#808080)

No other colors are used. State is expressed through text weight (bold for complete, normal for pending), inversion (black-on-white for active/errors), and position, never through color.

### Typography

- **Font Family**: Perfect DOS VGA 437 (primary), Code Page 437 (fallback), Courier New (last resort)
  - Authentic DOS-era monospace with 8×16 pixel character grid proportions
  - Alternative: JetBrains Mono Nerd Font (modern DOS-inspired monospace)
- **Font Sizes**:
  - Card titles: 14px
  - Card body: 13px
  - Status bar: 12px
  - Hints: 11px
- **Letter Spacing**: 0.05em for tight DOS-era spacing
- **Line Height**: 1.6–1.8 (DOS-era single/double line spacing)

### Cursor & Interaction

- **Blinking Cursor**: 1-character block, animates at 1-second interval with binary on/off (no fade)
- **Active State**: Filled block character (█), inverted colors (black text on white background)
- **Mistakes**: Character inverted (black-on-white) for 200ms, then reset
- **Focus Ring**: 1px solid white outline with 2px offset

## Layout System

### Overview Screen (Lesson Grid with Terminal Cards)

**Card-based grid where each lesson is styled as a DOS terminal window** with hairline borders and monospace typography.

**Structure**:

- **NavBar**: "Learn-Typing" title bar (retained for orientation)
- **Grid of Lesson Cards**: 2–4 columns (responsive, single column on mobile)
  - Each card shows: lesson name, description, completion status, best time
  - Cards use hairline borders (1px white/gray)
  - Cards have pure black background, gray text
  - Completed lessons: bold font weight, bright white text
  - Pending lessons: normal font weight, gray text
  - Keyboard focus: inverted colors (white bg, black text)
  - Hover state (mouse): subtle border brightness increase
- **Keyboard Navigation**: Arrow keys move between cards (left/right/up/down), Enter starts lesson

**Card Content Layout**:

- **Lesson Name**: Bold, 14px, all caps (e.g., "LEKTION 1")
- **Description**: Normal, 13px gray, 1–2 lines
- **Status Badge**: "✓ ABGESCHLOSSEN" or empty (bold white if complete)
- **Best Time**: "BEST: 1:23" or empty (gray)
- **Keyboard Hint**: Faint bottom line (↑↓ Auswahl | ENTER Start | ESC Zurück), fade after 3s

### Exercise Screen (Terminal Text Box)

**Text input area styled as a DOS terminal window** with real-time character feedback.

**Structure**:

- **Card Container**: Black background, 1px white border
- **Status Bar** (top): "Fortschritt: 45% | Genauigkeit: 98% | Zeit: 0:12"
- **Text Display Area**: Monospace, bordered box, darker background shade
  - Completed characters: normal gray text
  - Current character: animated pulse (opacity 0.5–1.0, 0.6s cycle)
  - Incorrect character: inverted (black-on-white), 200ms flash
- **Bottom**: Keyboard hint "ESC Zurück" (shown on first visit, fade after 3s)

### Result Screen (Terminal Report Card)

**Simple result display styled as a DOS terminal window** with ASCII-art frame.

**Structure**:

- **Card Container**: Black background, 1px white border
- **Title**: "LEKTION ABGESCHLOSSEN!" (bold, centered)
- **ASCII Separator**: "──────────────────────"
- **Result Fields** (left-aligned, monospace, all caps):
  - ZEIT: [seconds]S
  - FEHLER: [count]
  - GENAUIGKEIT: [percentage]%
- **ASCII Separator**: "──────────────────────"
- **Action Prompt**: "ENTER ZUM FORTFAHREN..." (blinking cursor)

## Motion

### Animations

- **Cursor Blink**: 1-second binary (on/off, no fade), always present
- **Mistake Flash**: 200ms ease-out from white-on-black to transparent
- **Lesson Selection Slide**: 0.2s cubic-bezier(0.34, 1.56, 0.64, 1) [spring-like damped ease]
- **Hint Fade**: 0.3s ease-out when hiding, restored instantly on activity
- **Current Character Pulse**: 0.6s ease-in-out, opacity 1.0 → 0.5 → 1.0, looping

### No Motion In:

- Page loads (content appears instantly)
- Text rendering (no typewriter effect)
- Transitions between screens (cut, no crossfade)

## Component Grammar

### Lesson Card (Terminal Window Style)

Clickable, keyboard-navigable card for each lesson. States:

- **Pending**: Gray border, gray text, font-weight normal
- **Completed**: Bright white border, bold white text
- **Keyboard Focus**: Inverted colors (white bg, black text), bold font, focus outline
- **Mouse Hover**: Brighter border, slight text brightening

**Card Shell**:

- 1px hairline border (white or gray depending on state)
- Pure black background
- 2–4 lines of text
- Monospace font throughout

### Status Bar

Single-line terminal display with space-separated stats. Wraps on mobile.

### Exercise Container

Bordered card with:

- Status bar (top)
- Text display area (center)
- Keyboard hint (bottom)
- Pure DOS aesthetic

### Result Card

Bordered terminal window with:

- Centered header
- ASCII separator lines
- Monospace result fields
- Blinking action prompt

## Keyboard Shortcut System

### Discovery

Keyboard shortcuts appear as ghost text (dim gray, 11px) automatically on first visit:

- Display for 3 seconds
- Hide when any key is pressed or mouse moves
- Reappear after 5 seconds of inactivity
- Never demand attention; purely optional.

### Standard Shortcuts

- **Arrow Up / Arrow Left**: Previous lesson (overview) or no-op (exercise)
- **Arrow Down / Arrow Right**: Next lesson (overview) or no-op (exercise)
- **Enter**: Start lesson (overview) or confirm result (results)
- **Escape**: Return to overview (exercise) or return to overview (results)

## Accessibility

### Keyboard-First Design

Every interaction is keyboard-accessible. No mouse required. Focus is always visible.

### Contrast

- Text ≥ 4.5:1 contrast (white on black = 21:1)
- Inversions visible at all screen sizes
- No color-only signals

### Language

- Full German interface (no English fallbacks in UI)
- Clear, simple copy ("Lektion", "Fehler", "Genauigkeit", etc.)
- No abbreviations unless obvious

### ARIA Labels

- Lesson buttons have descriptive `aria-label`
- Active button has `aria-pressed="true"`
- States encoded in font weight and position (not color alone)

## Technical Details

### CSS Architecture

- CSS custom properties for colors and animation timings
- Class naming convention: `.terminal-*`, `.lesson-card-*`, `.exercise-*`
- Pure custom CSS (no Tailwind utilities override terminal aesthetic)
- Font imports from Google Fonts or fallback CDN

### Font Loading Strategy

1. **Perfect DOS VGA 437** (primary): https://www.fontspace.com/perfect-dos-vga-437-font
   - Authentic 8×16 pixel grid proportions
   - Requires WOFF/TTF conversion for web
2. **Fallback**: JetBrains Mono Nerd Font (monospace approximation)
3. **Last Resort**: Courier New (system monospace)

### Browser Surface Styling

- Text selection: inverted (white on gray)
- Caret: white blinking cursor
- Focus ring: white outline with offset
- Scrollbar: thin white on dark (if needed)

### No Decoration

- No gradients, shadows (except subtle focus states)
- No blur, rounded corners, pseudo-element decoration
- Monospace text throughout
- Hairline borders only

## Constraints & Dependencies

- **Screen Size**: Desktop-first (card grid), mobile responsive (single column)
- **Font Loading**: Perfect DOS VGA 437 or fallback monospace must load before rendering
- **Timing**: Animation durations are precise (must not vary)
- **Interaction**: Keyboard + mouse (cards clickable, full keyboard navigation)
- **Language**: 100% German throughout
- **Card Grid**: 2–4 columns on desktop, 1 column on mobile, auto-wrapping

## Quality Bar

This design combines DOS-era educational software aesthetics with modern card-based UX:

- Clear, scannable card grid for lesson selection
- Instant keyboard feedback on every interaction
- Zero latency, immediate visual response
- Pure monospace with DOS-era font aesthetic
- Complete keyboard accessibility
- Helpful structure for young learners
- No trends, no decoration beyond structure
- Authentic DOS heritage in typography and color
