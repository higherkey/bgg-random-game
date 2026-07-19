# ANALOG ARBITER

A brutalist, high-performance Board Game Geek (BGG) collection randomizer designed to solve decision paralysis with maximum physical presence.

## Vision
The project focuses on a "Styled Realism" approach—tactile, high-fidelity art direction that prioritizes physical presence and immersion.

### Project Names
- **Selected**: ANALOG ARBITER
- **Wildcard Concepts**: THE DECIDER, CARDBOARD CHAOS, BRUTAL BOARD BROWSER, THE ORANGE BOX, ME PLE MONSTER, TABLETOP TYRANT.

## Technical Roadmap

### Phase 1: Rapid Prototype (Current)
- **Stack**: Vanilla HTML5, CSS3, JavaScript.
- **Design**: Brutalist aesthetic, heavy black borders, #FF4500 (International Orange) highlights, monospace typography.
- **API**: BoardGameGeek XML API 2 with CORS proxying.

### Phase 2: Professional Web App (Planned)
- **Stack**: Angular, TypeScript, TailwindCSS.
- **Features**: Advanced filtering, local caching, meeple-based UI metaphors.

### Phase 3: Immersive Engagement (Planned)
- **Stack**: Three.js, Rapier.js (Physics).
- **Features**: 3D workshop environment, physical dice rolls, interactive game boxes.

## Feature Tracking
This project follows a strict feature-tracking workflow. As this is the main branch, this document serves as the permanent record of development logic and architecture.

## API Integration Details
- **Base URL**: `https://boardgamegeek.com/xmlapi2/collection`
- **Required Params**: `username`, `own=1`, `stats=1`
- **Parsing**: DOMParser-based XML extraction of `minplayers`, `maxplayers`, and `playingtime`.
