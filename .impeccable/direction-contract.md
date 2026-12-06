# Learn-Typing: DOS Terminal Cards — Direction Contract

## Scope

The lesson overview/hub screen where students browse lessons, track progress, and select one to start. Card-based grid interface with DOS terminal styling, keyboard + mouse navigation support.

## THESIS

A card-based learning interface with DOS terminal aesthetics: black background, monospace typeface, hairline borders, and pure function. The design keeps the helpful structure beginners need while applying authentic 1980s terminal typography and color palette. No skeuomorphism, no trends—just clarity and guidance.

## OWN-WORLD

Pure black background, light gray text on black (DOS palette: #e0e0e0 on #000000), monospace font (Courier Prime or Perfect DOS VGA 437), hairline borders (1px), inverted selection state (white bg, black text), status indicated by text weight (bold = complete, normal = pending). No colors except high-contrast black/white. Authentic DOS-era typeface throughout.

## STORY

The student sees a grid of lesson cards on a pure black screen. Each card is clean, bordered, and shows the lesson name, description, and status at a glance. Completed lessons are bold and bright; pending lessons are gray. They can click a card or use arrow keys to navigate, then press Enter to start. ESC returns to overview. Keyboard shortcuts fade after 3 seconds of focus, returning on inactivity—never demanding attention.

## FIRST VIEWPORT

Full-screen card grid:

- **NavBar** (top): "Learn-Typing" title bar (retained for orientation)
- **Card Grid** (center): 2–4 columns, each card bordered, with lesson name, description, status badge, and best time
  - Pending: gray border, gray text, normal font weight
  - Completed: white border, bold white text
  - Focused (keyboard): inverted colors (white bg, black text)
  - Hovered (mouse): brighter border
- **Keyboard hint** (bottom of each card, fades): ↑↓ Auswahl | ENTER Start | ESC Zurück
- **Status bar** (optional, top): Lektion 1/15 | Genauigkeit: 95% | Best: 48s

## FORM

Grid layout (2–4 columns on desktop, 1 on mobile), each lesson in a bordered terminal card. State is communicated through:

- **Text weight**: bold for complete, normal for pending
- **Border color**: white for active/completed, gray for pending
- **Background inversion**: white bg with black text for keyboard focus
- **Font**: Monospace (Courier Prime, DOS-inspired)

Motion: Subtle transitions (0.2s) on border color and focus state changes. No animations on page load.

## FINISH

Unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
