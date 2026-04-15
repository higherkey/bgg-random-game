# BGG Collection Randomizer - Project Documentation

## Overview
A rapid prototype Single Page Application (SPA) that helps users randomly select a board game from their BoardGameGeek (BGG) collection based on specific criteria.

## Design Philosophy
**Brutalist Aesthetic**: Inspired by Isaac's portfolio design with:
- Heavy black borders (4px+)
- Bright orange backgrounds (#FF4500)
- Bold, capitalized sans-serif fonts
- Blocky, geometric layouts
- High contrast visual hierarchy

## Technical Architecture

### Core Components
1. **HTML Structure**: Semantic markup with accessibility in mind
2. **CSS Styling**: Pure CSS with brutalist design principles
3. **JavaScript Logic**: Vanilla JS for API integration and game selection

### API Integration
- **Endpoint**: `https://boardgamegeek.com/xmlapi2/collection?username={username}&own=1`
- **Format**: XML response parsed with DOMParser()
- **Rate Limiting**: BGG API may queue requests (2-5 second delays)

### Game Filtering Logic
```javascript
// Filter criteria
minplayers <= playerCount <= maxplayers
playingtime <= maxPlaytime
```

## User Flow
1. User enters BGG username
2. User specifies player count and max playtime
3. Click "CHOOSE MY GAME" button
4. System fetches collection from BGG API
5. Parse XML response into JavaScript array
6. Filter games based on criteria
7. Select random game from filtered results
8. Display winner with animation

## Error Handling Scenarios
- Invalid BGG username
- API rate limiting (queued requests)
- Empty collection
- No games match criteria
- Network connectivity issues

## File Structure
```
/
├── index.html          # Main application structure
├── style.css          # Brutalist styling
├── script.js          # Core logic and API integration
├── PROJECT.md         # This documentation file
├── README.md          # User-facing documentation
└── LICENSE            # MIT license
```

## Development Notes
- No external dependencies required
- Works entirely in the browser
- Responsive design considerations
- Progressive enhancement approach
- Cross-browser compatibility testing needed

## Future Enhancements
- Game filtering by mechanics/categories
- User preference memory
- Collection statistics
- Multiple game selection
- Export/share functionality
