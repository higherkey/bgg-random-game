# Work Trace: feat/1-phase-1-ui

## 1) Planned Work
- **TODO List**: 
  - [x] Setup Tailwind CSS variables for new palette.
  - [x] Define utility classes (`.felt-texture`, `.card-stock`, `.ambient-shadow`).
  - [x] Import Google Fonts (Rulebook Serif, Legible Sans).
  - [x] Clean up `src/styles.css` (remove brutalist utilities).
  - [x] Create `table-surface` component.
  - [x] Create `user-input` component visually resembling a physical scorepad/card.
  - [x] Create `collection-shelf` horizontal scrolling component.
  - [x] Formulate `game-box` sub-component.
  - [x] Create `randomizer-stage` component with physics-simulating selection animations.
  - [x] Refactor `app.ts` to orchestrate new components.
  - [x] Verify component rendering and `BggCollectionService` tests.

- **File List**:
  - `src/styles.css`
  - `src/app/components/table-surface/table-surface.ts` (New)
  - `src/app/components/user-input/user-input.ts` (New)
  - `src/app/components/collection-shelf/collection-shelf.ts` (New)
  - `src/app/components/game-box/game-box.ts` (New)
  - `src/app/components/randomizer-stage/randomizer-stage.ts` (New)
  - `src/app/app.ts`
  - `src/app/app.spec.ts`
  - `src/app/services/bgg-collection.spec.ts`

- **Rationale**: 
  - Overhaul the initial Brutalist placeholder UI into the target "Table & Shelf" Styled Realism aesthetic.

## 2) In Progress Work
- *None.*

## 3) Completed Work
- **Summary**:
  - **Styles**: Removed Brutalist borders/shadows from `styles.css`. Implemented new Tailwind variables containing `--color-table-green`, `--color-bone-white`, `--color-velvet-purple`, and `--color-component-yellow`. Added `.felt-texture` and `.card-stock` ambient background SVG noise overlays.
  - **Components**: Created five standalone rendering components (`TableSurface`, `UserInput`, `CollectionShelf`, `GameBox`, `RandomizerStage`) utilizing inline templates with rigorous Tailwind logic reflecting physical items (like cardboard boxes and cardstock).
  - **App Orchestration**: Refactored `app.ts` to remove the monolithic template and instead wire up the `BggCollectionService` inputs/outputs to the sub-components.
  - **Testing Fixes**: Solved compile errors in `app.spec.ts` and `bgg-collection.spec.ts` caused by component renaming and missing `HttpClientTesting` mock providers.

- **Revised Rationale**: Fully aligned the UI to the user's tabletop metaphor. Tests now explicitly accommodate the component name changes without breaking CI patterns.

## 4) Issues and Out of Scope
- *None.*
