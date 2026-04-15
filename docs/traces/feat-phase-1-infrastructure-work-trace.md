# Work Trace: feat/phase-1-infrastructure

## 1) Planned Work

### TODO List
- [x] Initialize Angular workspace with SSR/SSG (Reverted to SPA for stability).
- [x] Configure TailwindCSS v4 and basic brutalist utilities.
- [x] Implement the Serverless API Abstraction Layer (Node.js).
    - [x] Create `/api/collection.ts`.
    - [x] Implement BGG XML-to-JSON conversion.
    - [x] Implement basic in-memory caching.
- [x] Create Angular `BggCollectionService`.
    - [x] Implement polling logic for 202 responses.
    - [x] Implement LocalStorage caching.
- [x] Basic "Hello World" connection between Angular and Proxy.

### File List
- `package.json`: Dependency management.
- `src/styles.css`: Tailwind v4 global styles.
- `api/collection.ts`: Serverless proxy function.
- `src/app/services/bgg-collection.ts`: Angular API integration.
- `src/app/app.ts`: Infrastructure verification UI.

### Rationale
Established the foundational infrastructure (Angular SPA and Node.js Proxy) required to handle BGG's API constraints and the "Styled Realism" aesthetic.

---

## 2) In Progress Work
- None (Phase 1 Infrastructure Complete).

---

## 3) Completed Work
- **Angular Workspace**: Initialized with Tailwind v4; optimized for SPA mode to ensure stable builds.
- **Backend Proxy**: Created `api/collection.ts` to handle BGG's XML-to-JSON, 202-polling, and 24h in-memory caching.
- **Data Service**: Implemented `BggCollectionService` using Signals and RxJS to provide reactive, cached access to BGG data.
- **Verification UI**: Created a functional proof-of-concept in `app.ts` that successfully fetches and displays real BGG collection data via the proxy.

---

## 4) Issues and Out of Scope

### 4a) Potential Blockers
- **SSR Compatibility**: Encountered `NG0401` errors during SSR build. 
    - **Status**: Deferred. Switched to SPA mode to unblock Phase 1 development. SSR can be re-evaluated once core UI is stable.

### 4b) Opportunities
- **Redis Integration**: The current proxy uses an in-memory `Map`.
    - **Status**: Identified as a high-priority post-MVP enhancement (Step 1.5 in the plan).
- **Domain Normalization Enhancement**: The proxy currently uses average rating as a placeholder for "weight" if missing.
    - **Status**: Defer to Phase 2 (Filtering).
