# Mr. Clipped Up

iOS app for sharing skate spots with friends.

## Stack

- **App:** React Native via Expo (managed), TypeScript
- **Backend:** Supabase (Postgres + Auth + Storage)
- **Tooling:** ESLint (`eslint-config-expo`), Prettier

## Requirements

- Node `22` (see `.nvmrc`)
- npm
- Xcode + iOS Simulator (for running on iOS)

## Getting started

```bash
nvm use
npm install
cp .env.example .env  # then fill in real values
npm run start
```

From the Expo dev server, press `i` to open the iOS simulator.

## Scripts

- `npm run start` — Expo dev server
- `npm run ios` — Expo dev server + iOS simulator
- `npm run lint` — ESLint via `expo lint`
- `npm run format` — Prettier write
- `npm run typecheck` — `tsc --noEmit`

## Project layout

```
.
├── App.tsx              # root component
├── index.ts             # Expo entry point
├── app.json             # Expo config (name, slug, bundle id, etc.)
├── src/
│   └── lib/
│       └── supabase.ts  # Supabase client (lazy, env-driven)
└── ...
```

Path alias `@/*` maps to `src/*` (see `tsconfig.json`).

## Environment variables

See `.env.example`. Anything prefixed `EXPO_PUBLIC_` is shipped to the
client bundle, so only put values there that are safe on a user's device.

## Status

Solo mode is in place: browse a map, add a spot (name, description, location,
photos/videos), and see all saved spots with a detail view. Spots are stored
locally on the device (no account needed yet). Not yet built: auth, finding
friends, groups, and sharing spot collections.
