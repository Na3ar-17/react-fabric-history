# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

**Build**: `npm run build` - Uses tsup to build both ESM and CJS formats with TypeScript declarations
**Clean**: `npm run clean` - Removes dist directory using rimraf
**Test**: No test framework configured yet (placeholder script exits with error)

## Architecture

This is a TypeScript library for managing history/undo-redo functionality in Fabric.js applications with React integration.

**Core Structure**:

- `src/core/FabricHistory.ts` - Main history management class (currently empty stub)
- `src/react/index.tsx` - React hooks and components integration (currently empty)
- `src/types/fabric.types.ts` - TypeScript interfaces defining the history system
- `src/index.ts` - Main library entry point (currently empty)

**Key Interface**: `IFabricHistory` defines the contract with methods:

- `undo()`, `redo()` - History navigation
- `capture(label?)` - Save state snapshots
- `canUndo()`, `canRedo()` - State queries
- `exportHistory()`, `loadHistoryFromJson()` - Serialization
- `destroy()` - Cleanup

**Build Output**: Configured to output to `dist/` with both ESM and CJS formats, including TypeScript declarations and source maps.
