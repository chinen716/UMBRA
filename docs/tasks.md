# UMBRA Development Tasks

Master task list for UMBRA project development.

## MVP: Promo Video

### Phase 1: Project Setup
- [x] Create initial directory structure [Spec: §7, §11]
- [x] Set up build configuration (Vite / Next.js) [Spec: §7]
- [x] Set up TypeScript configuration [Spec: §7]
- [x] Set up linting (ESLint) [Spec: §7]
- [x] Create initial component skeleton [Spec: §6, §7]

### Phase 2: Core Viewer
- [x] Implement 3D scene setup (Three.js) [Spec: §3.4, §6]
- [x] Add STL file loader [Spec: §3.2, §3.4]
- [x] Implement model display at center [Spec: §3.4]
- [x] Add fixed camera [Spec: §3.4]
- [x] Implement auto-rotation [Spec: §3.4]
- [x] Add rotation speed control [Spec: §3.4]
- [x] Add rotation axis control [Spec: §3.4]
- [x] Add STL validation and model loading error handling [Spec: §3.2, §8, §10]

### Phase 3: Appearance
- [x] Create shading presets [Spec: §3.4, §5]
- [x] Create background presets [Spec: §3.4, §5]
- [x] Implement preset switching [Spec: §7]
- [x] Add lighting setup [Spec: §3.4]

### Phase 4: Text Overlay
- [x] Implement text layer management [Spec: §3.4, §8]
- [x] Add text input with multi-line support [Spec: §3.4]
- [x] Add font selection [Spec: §3.4]
- [x] Add font size control [Spec: §3.4]
- [x] Add color picker [Spec: §3.4]
- [x] Add text positioning controls [Spec: §3.4]

### Phase 5: Output & Export
- [x] Create output size presets [Spec: §3.3]
- [x] Connect preview frame aspect to output presets [Spec: §7, §8, §10]
- [x] Lock preview aspect ratio on window resize [Spec: §7, §8, §10]
- [x] Implement canvas/renderer for export [Spec: §3.4, §8]
- [x] Validate preview/export visual parity with real assets [Spec: §7, §8, §10]
- [x] Add video export functionality [Spec: §3.4]
- [x] Verify preview matches export [Spec: §7, §8, §10]
- [x] Add debug comparison UI for side-by-side preview/export check (DEV only) [Spec: §7, §8, §10, §11]
- [x] Fix preview rendering stability on resize and WebGL fallback error visibility [Spec: §8, §10]
- [x] Sync model transform between preview and export start pose [Spec: §8, §11]
- [x] Validate WebM visual parity and timing against preview behavior [Spec: §7, §8, §10]

### Phase 6: Polish & Testing
- [ ] Performance optimization (Skipped for now) [Spec: §5]
- [ ] Cross-browser testing (On hold) [Spec: §10, §11]
- [ ] Record known browser differences (On hold with cross-browser testing) [Spec: §10, §11]
- [x] Mobile preview optimization [Spec: §5, §6, §10, §11]
- [ ] User flow testing (On hold) [Spec: §1, §2, §10]

## Backlog: Future Project Types

- [ ] Social Still project type [Spec: §9.1]
- [ ] Technical Turntable project type [Spec: §9.1]
- [ ] Three-View Sheet project type [Spec: §9.1]
- [ ] Dimension Sheet project type [Spec: §9.1]

## Future Features

- [ ] Model measurement system [Spec: §9.2]
- [ ] Dimension display [Spec: §9.2]
- [ ] Three-view export [Spec: §9.2]
- [ ] Technical drawing style presets [Spec: §9.2]
- [ ] Advanced animation timeline [Spec: §9.2]
- [ ] Cloud saving [Spec: §4]
- [ ] User accounts [Spec: §4]

---

Last updated: April 19, 2026
