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
  - `typedRoutes` — route strings are type-checked; types are generated under `.expo/types/` and included by `tsconfig.json`. If route types look stale, restart the dev server to regenerate. For dynamic routes prefer the object form: `router.push({ pathname: "/chat/[id]", params: { id } })`.
  - `reactCompiler` — the React Compiler auto-memoizes. Don't preemptively wrap components in `useMemo` / `useCallback` / `memo`; let the compiler handle it unless profiling proves otherwise.
- **No native projects committed.** `/ios` and `/android` are gitignored — this is a managed Expo workflow. Don't run `expo prebuild` or commit native folders unless explicitly asked.

### Routing structure

```
src/app/
  _layout.tsx                       # ClerkProvider + KeyboardProvider + Stack with Stack.Protected guards
  sign-in.tsx                       # Clerk <AuthView mode="signInOrUp" />
  (protected)/
    _layout.tsx                     # Protected Stack
    index.tsx                       # Redirect to /chat/new
    chat/
      _layout.tsx                   # Drawer (expo-router/drawer) with custom DrawerContent
      [id].tsx                      # Chat screen — id can be "new" or a chat UUID
  api/
    chat+api.ts                     # POST /api/chat — OpenAI streaming proxy
```

Auth gating uses `Stack.Protected` with `guard={!!isSignedIn}` / `guard={!isSignedIn}` in the root layout. Don't reintroduce in-screen `<Redirect>` guards — the protected group handles it.

### Drawer

The chat navigator uses SDK 56's `Drawer` from `expo-router/drawer` with a custom `drawerContent` rendered by `src/components/DrawerContent.tsx`. The drawer shows the "ChatAI" title and the Clerk user avatar (opens `presentUserProfile` on press), a "New chat" entry routing to `/chat/new`, and the chat list pulled from the zustand store sorted by `createdAt` desc. The currently active chat is highlighted using `useGlobalSearchParams().id`.

Note: `expo-router/drawer` only re-exports the `Drawer` navigator publicly. `DrawerContentScrollView` / `DrawerItem` / `DrawerItemList` are bundled internally but not on the public surface, so the custom content is built with plain RN primitives + `SafeAreaView` from `react-native-safe-area-context`.

### State — zustand chat store

`src/store/chatStore.ts` holds the chat state and is persisted via `expo-sqlite/kv-store` using zustand's `persist` + `createJSONStorage`.

Shape:

```ts
type Message = { id: string; role: "user" | "assistant"; content: string; createdAt: number };
type Chat    = { id: string; name: string; createdAt: number; messages: Message[] };
chats: Record<string, Chat>
```

Actions:
- `createChat(firstMessage) → chatId` — generates a chat id with `expo-crypto.randomUUID()`, seeds it with the first user message.
- `addMessage(chatId, role, content) → messageId` — returns the new message id, used during streaming to target the empty assistant message.
- `appendToMessage(chatId, messageId, chunk)` — appends a chunk to a message's content (used while streaming).

Persistence note: every chunk append triggers a persist write. SQLite KV handles this fine in practice; if streaming jank ever shows up, debounce the persist layer instead of bypassing the store.

### Chat UI

`src/app/(protected)/chat/[id].tsx` composes:
- `MessageList` (`FlatList`) — auto-scrolls to bottom via `onContentSizeChange` + `onLayout`, so both new-message and streaming-chunk updates keep the latest content in view.
- `MessageInput` — `TextInput` (multiline, capped) + send button using `SymbolView` from `expo-symbols` (cross-platform via `{ ios, android, web }` name map).
- `MessageListItem` — renders content with `EnrichedMarkdownText` from `react-native-enriched-markdown`. Two `MarkdownStyle` presets: assistant (dark text, no background, full-width) and user (white text inside a rounded blue bubble).

Keyboard handling: the chat screen wraps the list + input in an `Animated.View` whose `paddingBottom` is driven by `useReanimatedKeyboardAnimation` from `react-native-keyboard-controller`, floored by `useSafeAreaInsets().bottom`. This avoids the input sitting flush with the home indicator when the keyboard is closed, and lifts it exactly to the keyboard top when it opens. `KeyboardProvider` wraps the app in the root layout.

### API routes

`web.output` in `app.json` is `"server"` (required for API routes to be served). Route file: `src/app/api/chat+api.ts` exposes `POST /api/chat`.

- The route uses the `openai` SDK with `stream: true` and returns a `ReadableStream<Uint8Array>` body with `Content-Type: text/plain; charset=utf-8`.
- The client uses **`fetch` from `expo/fetch`** — RN's stock fetch does not expose `response.body` on native. Always import the streaming-capable variant when consuming API route streams.
- The `/chat/new` flow: first send creates a chat (`createChat`), `router.replace`s to `/chat/{newId}`, then opens the stream. An empty assistant message is created up-front (`addMessage(chatId, "assistant", "")`) and chunks are appended with `appendToMessage`.
- Dev: the bundler proxies `/api/*` to the dev server. After changing `web.output` or adding API routes, restart with `npx expo start --clear` — the running bundler does not pick this up automatically.
- Production: configure `["expo-router", { "origin": "https://your-host" }]` in `app.json` plugins so native builds know where to fetch from. There's a small helper `src/lib/api.ts` (`apiUrl`) used at the call site.

## Environment

Copy `.env.example` → `.env.local` and fill in:
- `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` — exposed to the client (Clerk publishable).
- `CLERK_SECRET_KEY` — server-side / CLI only.
- `OPENAI_API_KEY` — server-side only, read by `src/app/api/chat+api.ts`. Never prefix with `EXPO_PUBLIC_`.

For EAS Hosting deployment, set `OPENAI_API_KEY` via `eas env:create --name OPENAI_API_KEY --value sk-… --environment production`.

## Dependencies

All `expo-*` packages are pinned to the **canary build `56.0.0-canary-20260506-03817f5`** (Expo SDK 56 pre-release). React 19.2 and React Native 0.85. When adding or upgrading Expo packages, match that exact canary tag — don't loosen to `^56` or use `expo install` without checking, since it may pull a newer/stable build that diverges from the rest. The stack also includes `@expo/ui`, `expo-glass-effect`, and `expo-symbols`, which are SDK 56-specific surfaces.

Non-Expo runtime deps worth knowing:
- `zustand` + `zustand/middleware` (persist) — chat state, persisted through `expo-sqlite/kv-store`.
- `openai` — used server-side in `src/app/api/chat+api.ts`. Default model: `gpt-4o-mini`.
- `react-native-keyboard-controller` — `KeyboardProvider` at root, `useReanimatedKeyboardAnimation` in the chat screen.
- `react-native-enriched-markdown` — native module (config plugin auto-added to `app.json`). Won't render in Expo Go — use the dev client (`npm run ios` / `npm run android`).

## Skills

This repo has Expo skills installed under `.agents/skills/` (tracked in `skills-lock.json`): `building-native-ui`, `expo-api-routes`, `expo-dev-client`, `expo-tailwind-setup`, `expo-ui-jetpack-compose`, `expo-ui-swiftui`, `native-data-fetching`. Prefer these over web-fetching Expo docs when doing the corresponding work. Clerk-related work has dedicated skills under `.agents/skills/clerk-*` and `clerk-expo-patterns`.
