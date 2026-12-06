# What's New - Learn-Typing Updates

## 🎹 Keyboard Navigation

You can now navigate through lessons entirely with the keyboard:

- Use **Arrow Keys** (↑ ↓ ← →) to move between lesson cards
- Press **Enter** or **Space** to start a focused lesson
- Cards show a blue ring when focused for visual feedback

## 💾 Lesson Progress Tracking

Your lesson completions are now automatically saved:

- Each completed lesson stores your best time and date
- Best time is updated only if you beat your previous record
- Data is stored locally on your device (in browser's localStorage)

## ⏱️ Best Times Display

On the overview page, you can see:

- **✓ Completed** indicator for finished lessons
- **Best time: M:SS** format showing your fastest completion time
- Example: `✓ Completed - Best time: 3:45` (3 minutes 45 seconds)

## 🎯 How to Use

### Keyboard-First Workflow

1. Open the app - you're on the overview page
2. Press **Down Arrow** to focus the first lesson (blue ring appears)
3. Use arrow keys to explore different lessons
4. Press **Enter** or **Space** to start a lesson
5. Type the exercise using the keyboard
6. When done, see your results
7. Return to overview to track your progress

### Traditional Mouse Workflow

- Still fully supported
- Click any lesson card to start it
- Cards still show completion status and best times

## 📊 Tracking Your Progress

- Complete Lesson 01 in 2:30 → "✓ Completed - Best time: 2:30"
- Try again and complete in 2:15 → "✓ Completed - Best time: 2:15"
- Try again and complete in 2:45 → Best time stays at 2:15 (not updated)
- Try again and complete in 2:10 → "✓ Completed - Best time: 2:10" (new record!)

## 🔧 Technical Details

- Keyboard shortcuts work on all modern browsers
- Data persists even after closing the browser
- No internet connection required (fully local)
- Stored in browser's localStorage under key `learn-typing-lessons`

## 📖 Full Documentation

- See [KEYBOARD_SHORTCUTS.md](./KEYBOARD_SHORTCUTS.md) for complete keyboard reference
- See [FEATURES.md](./FEATURES.md) for technical implementation details
