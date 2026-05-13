# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm start` — start Metro / Expo dev server
- `npm run ios` / `npm run android` / `npm run web` — start with a target platform
- `npm run lint` — `expo lint` (ESLint via Expo config)
- `npm run reset-project` — moves current `app/` into `app-example/` and scaffolds a blank one (the starter's reset script)

There is no test runner configured.

## Architecture

This is an Expo Router app (file-based routing). A few non-obvious things:

- **Routes live in `src/app/`, not the conventional `app/`.** Expo Router is configured to read from there because `main` is `expo-router/entry` and the `@/*` path alias points at `src/*`. New screens go under `src/app/`; `_layout.tsx` files define nested navigators.
- **TypeScript path aliases** (`tsconfig.json`): `@/*` → `./src/*`, `@/assets/*` → `./assets/*`. Use these instead of relative `../../` paths.
- **Experimental features enabled in `app.json`**:
  - `typedRoutes` — route strings are type-checked; types are generated under `.expo/types/` and included by `tsconfig.json`. If route types look stale, restart the dev server to regenerate.
  - `reactCompiler` — the React Compiler auto-memoizes. Don't preemptively wrap components in `useMemo` / `useCallback` / `memo`; let the compiler handle it unless profiling proves otherwise.
- **No native projects committed.** `/ios` and `/android` are gitignored — this is a managed Expo workflow. Don't run `expo prebuild` or commit native folders unless explicitly asked.

## Dependencies

All `expo-*` packages are pinned to the **canary build `56.0.0-canary-20260506-03817f5`** (Expo SDK 56 pre-release). React 19.2 and React Native 0.85. When adding or upgrading Expo packages, match that exact canary tag — don't loosen to `^56` or use `expo install` without checking, since it may pull a newer/stable build that diverges from the rest. The stack also includes `@expo/ui`, `expo-glass-effect`, and `expo-symbols`, which are SDK 56-specific surfaces.

## Skills

This repo has Expo skills installed under `.agents/skills/` (tracked in `skills-lock.json`): `building-native-ui`, `expo-api-routes`, `expo-dev-client`, `expo-tailwind-setup`, `expo-ui-jetpack-compose`, `expo-ui-swiftui`, `native-data-fetching`. Prefer these over web-fetching Expo docs when doing the corresponding work.
