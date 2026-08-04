# TypeScript Architectural Decisions

This document outlines five key type-safety decisions made.

---

## 1. Centralized Storage Middleware
- **Decision:** Implemented a dedicated `storageMiddleware.ts` file to handle browser data cache synchronization.
- **Alternative Considered:** Invoking `localStorage` storage functions inline across separate individual component actions.

## 2. Enforced String Literal Unions
- **Decision:** Defined rigid values for properties (`priority: "Low" | "Medium" | "High"`, `status: "Pending" | "Completed"`).
- **Alternative Considered:** Accepting unconfined primitive `string` data properties across fields.

## 3. Configuration Path Aliases
- **Decision:** Activated short path resolution selectors (`@components/*`, `@state/*`) inside `tsconfig.json`.
- **Alternative Considered:** Continuing usage of deep dot-notation relative paths (`../../components/`).

## 4. Open-ended Task Interface Index Signatures
- **Decision:** Added an index structure constraint (`[key: string]: unknown`) to the core task model parameters.
- **Alternative Considered:** Formatting entirely strict, non-extensible strict object interface definitions.

## 5. Explicit Type-Only Import Syntax
- **Decision:** Used standalone `import type` modifiers for pure data model metadata lookups.
- **Alternative Considered:** Importing standard model definitions using normal value compilation import strings.