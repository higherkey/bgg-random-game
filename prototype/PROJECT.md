# BGG Collection Randomizer - Project Documentation

## Overview
A web-based tool designed to help board game enthusiasts overcome "decision paralysis" by randomly selecting games from their collection. The project utilizes a phased approach, transitioning from a high-quality 2D experience to a fully immersive 3D collector's workshop.

## Design Philosophy
**Styled Realism**: A tactile, high-fidelity art direction that prioritizes physical presence and immersion.
- **Tactile UI**: Interface elements that feel physical and interactive.
- **Dynamic Animation**: High-energy transitions and "spin-to-randomize" mechanics.
- **Visual Hierarchy**: Clear, aesthetic-driven layout that prioritizes the "hero" game selection.
- **Immersive Environments**: (Phase 3) A 3D workshop space with dynamic lighting and physics.

## Technical Architecture

### Core Stack
- **Frontend**: Angular
- **Styling**: TailwindCSS
- **Animation**: Angular Animations
- **3D Engine**: Three.js (Phase 3)
- **Physics**: Cannon.js or Rapier (Phase 3)
- **State Management**: Angular Signals / RxJS

### API & Data Integration
- **Source**: BoardGameGeek XML API 2
- **Integration Layer**: Service-based abstraction to handle XML parsing, rate limiting, and intelligent caching (localStorage + periodic refresh).
- **Multi-Source**: (Phase 2) Integration with Board Game Arena (BGA) and other digital platforms.

## Development Roadmap

### Phase 1: 2D Simple Randomizer & Infrastructure (Current Focus)
- **Infrastructure**: Initialize Angular workspace with TailwindCSS and Angular Animations.
- **Backend/Proxy**: Build a lightweight abstraction layer (Node.js or Serverless) to handle BGG XML-to-JSON conversion, rate limiting, and server-side caching.
- **Core Integration**: BGG API integration and collection caching via Angular Services.
- **UI/UX**: Horizontal scroll carousel with styled game boxes and "Surprise Me" randomization.
- **Animation**: High-fidelity spin-to-randomize logic via Angular Animations.

### Phase 2: Physical Filter System
- Drag-and-drop physical filter objects (wooden boxes, meeples, tablets) using Angular CDK.
- Advanced filtering by platform, player count, weight, and playtime.
- Dual interface: Physical metaphor + traditional text fallback.

### Phase 3: 3D Engagement Layer
- 3D collector's workshop environment built with Three.js.
- Satisfying physical interactions with filter objects.
- Dice physics for final randomization results.

## User Flow
1. **Import**: User enters BGG username (collection is cached for performance).
2. **Filter**: User applies criteria via text or physical metaphors.
3. **Randomize**: High-fidelity animation selects a game from the filtered pool.
4. **Result**: Winner is displayed with box art, details, and satisfying visual feedback.

## Risk Mitigation
- **API Performance**: Implementation of a proxy or serverless function for caching and rate-limit handling.
- **Accessibility**: Keyboard-first navigation and WCAG 2.1 AA compliance across all phases.
- **Performance Budget**: Strict limits on bundle size and GPU usage with automatic 2D fallbacks for low-end devices.

## File Structure
```
/
├── src/                # Angular components, services, and logic
├── public/             # Static assets (3D models, textures)
├── docs/               # Project documentation and reviews
├── PROJECT.md          # This documentation file
├── README.md           # User-facing documentation
└── LICENSE             # MIT license
```
