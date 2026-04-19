# Development Guidelines for AGENTS

This document contains repeatable development rules and patterns for UMBRA project.

## Development Workflow

### Task Execution
1. Break down work into small, focused tasks
2. Execute one task at a time
3. Run build and lint checks after each task (when applicable)
4. Avoid unrelated file changes
5. Keep changes atomic and reviewable

### Specification Sync (Required)
1. Treat `docs/spec.md` as the single source of truth for product behavior
2. For every feature/task change, update `docs/spec.md` first (or in the same change)
3. Keep `docs/tasks.md` aligned with `docs/spec.md` using `[Spec: §x]` references
4. If implementation diverges from spec, update spec immediately before continuing
5. A task is not done until code, spec, and tasks are all consistent

### Codex Prompt Policy (Required)
- Every Codex implementation prompt must include:
	- Scope (what to implement now)
	- Non-scope (what not to implement)
	- Target spec sections (`docs/spec.md` section numbers)
	- Done criteria including spec/tasks sync
- Preferred execution order: `spec update -> code change -> lint/build -> task status update`

### Code Organization
- Prefer modular, readable code over clever implementations
- One responsibility per file/module
- Clear naming conventions
- Minimal dependencies between modules

## State Management

- **Scene state is centralized** in `src/store/`
- All model, text, and output settings managed in single state
- Preview and export operations use the same state
- No local state duplication across components

## Component Structure

- Presentational components in `src/components/`
- Feature logic in `src/features/`
- Shared utilities in `src/lib/`

## Coding Standards

- Use TypeScript for type safety
- Keep functions small and focused
- Write self-documenting code
- Add comments only for non-obvious logic
- No over-engineering; YAGNI principle

## Before Committing Changes

- Verify build succeeds
- Verify lint passes
- Test the specific feature you modified
- Keep commit scope focused

## Windows Environment Bootstrap (Required)

If `npm` is not available in terminal sessions, run this recovery flow before reporting execution failure:
1. Ensure Node.js exists at `C:\Program Files\nodejs\node.exe`
2. Ensure `C:\Program Files\nodejs` is included in User PATH
3. Set PowerShell execution policy for CurrentUser to `RemoteSigned`
4. Re-open shell and verify `node --version` and `npm --version`

Do not mark lint/build/dev as "cannot run" until this recovery flow has been attempted.

## Future-Proofing

When implementing features, ensure the structure supports:
- Additional project types (Social Still, Technical Turntable, Three-View Sheet, Dimension Sheet)
- Model measurement and dimension display
- Style presets for annotations
- Timeline and animation enhancements

Do NOT implement these features in MVP, but design in a way that doesn't create obstacles later.

---

Last updated: April 19, 2026
