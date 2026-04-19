# Development Guidelines for AGENTS

This document contains repeatable development rules and patterns for UMBRA project.

## Development Workflow

### Task Execution
1. Break down work into small, focused tasks
2. Execute one task at a time
3. Run build and lint checks after each task (when applicable)
4. Avoid unrelated file changes
5. Keep changes atomic and reviewable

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

## Future-Proofing

When implementing features, ensure the structure supports:
- Additional project types (Social Still, Technical Turntable, Three-View Sheet, Dimension Sheet)
- Model measurement and dimension display
- Style presets for annotations
- Timeline and animation enhancements

Do NOT implement these features in MVP, but design in a way that doesn't create obstacles later.

---

Last updated: April 19, 2026
