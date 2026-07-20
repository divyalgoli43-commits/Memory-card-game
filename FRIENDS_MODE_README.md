# Friends Mode - Implementation Guide

## Overview
Friends Mode is a password-protected game variant that replaces the emoji cards with photos of your 4 friends. The game board is always 4x4 (8 matching pairs).

## Features
- **Password Protected**: Access via password modal on home page
- **4x4 Grid Fixed**: Always plays with 4 columns and 4 rows (8 pairs)
- **Custom Friend Images**: Uses your 4 friend photos instead of emojis
- **Session-Based**: Friends Mode flag stored in sessionStorage (clears on browser close)
- **Visual Badge**: Red "Friends Mode" badge displays when active
- **Quick Exit**: "Back to Normal Mode" button to return to standard emoji mode

## File Structure

### Images
- `assets/cards/friends/friend1.jpg` - Varun (rainbow wig, glasses)
- `assets/cards/friends/friend2.jpg` - Friend #2 (blue/red shirt)
- `assets/cards/friends/friend3.jpg` - Friend #3 (blue sky background)
- `assets/cards/friends/friend4.jpg` - Om (long hair, headset)

### JavaScript Files
- `js/password.js` - Password verification logic
  - `verifyPassword(input)` - Checks password against FRIENDS_MODE_PASSWORD constant
  - Edit `FRIENDS_MODE_PASSWORD = 'friend123'` to change password

- `js/friendsMode.js` - Friends Mode state management
  - `isFriendsModeActive()` - Checks if Friends Mode is active
  - `activateFriendsMode()` - Enables Friends Mode and redirects to game
  - `deactivateFriendsMode()` - Disables Friends Mode and reloads game
  - `getFriendsDeck()` - Returns array of friend image paths

### Modified Files
- `game.html` - Added password modal and Friends Mode badge
- `game.js` - Added Friends Mode detection and UI updates
- `cards.js` - Updated deck generation to support image paths
- `index.html` - Added Friends Mode button and password modal

## How It Works

1. **Activation Flow**:
   - User clicks "Friends Mode" button on home page
   - Password modal appears
   - User enters password: `friend123`
   - `activateFriendsMode()` stores flag in sessionStorage and redirects to game.html

2. **Game Initialization**:
   - `game.html` loads and calls `detectFriendsModeOnLoad()`
   - `isFriendsModeActive()` returns true since sessionStorage flag is set
   - Friends Mode badge displays in header
   - "Back to Normal Mode" button appears in controls

3. **Deck Generation**:
   - `generateAndShuffleDeck()` in cards.js checks `isFriendsModeActive()`
   - If active, calls `getFriendsDeck()` which returns 4 friend image paths
   - Deck is created with 8 pairs (each friend appears twice)
   - renderBoard() detects image paths and renders `<img>` tags instead of emojis

4. **Image Rendering**:
   - `renderBoard()` checks if card value contains `/` (indicates image path)
   - For image cards: creates `<img src="./assets/cards/friends/friendX.jpg">`
   - For emoji cards: creates `<div>emoji</div>`
   - Both render with proper styling and object-fit

## Customization

### Change Friends Mode Password
Edit `js/password.js`:
```javascript
const FRIENDS_MODE_PASSWORD = 'your-new-password';
```

### Replace Friend Images
1. Prepare 4 friend photos (JPG format recommended)
2. Replace files in `assets/cards/friends/`:
   - friend1.jpg
   - friend2.jpg
   - friend3.jpg
   - friend4.jpg
3. No code changes needed - paths remain the same

### Add More Friends (Future Enhancement)
Would require:
- Additional image files (friend5.jpg, etc.)
- Update `getFriendsDeck()` to include more paths
- Adjust game difficulty settings to support more pairs
- May need larger grid (5x5, 6x6, etc.)

## Technical Notes

### Image Path Handling
- Paths use `./` relative notation for consistency across routing
- Images served from `assets/cards/friends/` directory
- HTTP 200 confirmed - images are accessible

### Modal Overlay System (Fixed)
- Previous bug: Both nameModal and resultModal showed simultaneously
- Solution: Track active modals in Set, only hide overlay when no modals open
- Prevents overlay from blocking interaction when transitioning between modals

### Session Storage vs Local Storage
- Friends Mode flag uses `sessionStorage` (cleared on browser close)
- Game progress uses `localStorage` (persists across sessions)
- This prevents accidental Friends Mode persistence

## Known Limitations
1. Game always starts with Friends Mode disabled
2. No UI to change password from within game
3. Limited to 4 friends maximum (by design for 4x4 grid)
4. Images must be manually replaced - no upload UI

## Testing Checklist
- [ ] Friends Mode button appears on home page
- [ ] Password modal shows when button clicked
- [ ] Correct password activates Friends Mode
- [ ] Friend images load on game cards
- [ ] 4x4 grid displays (not affected by difficulty setting)
- [ ] Friends Mode badge visible in game header
- [ ] "Back to Normal Mode" button works
- [ ] Score/timer functionality works with friend images
- [ ] Normal emoji mode still works without password
