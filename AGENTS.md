# AGENTS.md

Conventions and notes for AI coding agents working in this repo.

## Stack

- Expo (managed) + React Native + TypeScript
- Supabase (Postgres + Auth + Storage) as the backend
- Node 22 (see `.nvmrc`), npm for package management

## Conventions

- Path alias: `@/*` maps to `src/*` (see `tsconfig.json`)
- Run `npm run typecheck` and `npm run lint` before committing
- Format with `npm run format` (Prettier)
- Never commit `.env`; only update `.env.example`
- Anything prefixed `EXPO_PUBLIC_` ships in the client bundle, so only put
  values there that are safe to expose on a user's device
- Prefer `expo install <pkg>` over `npm install <pkg>` for native modules so
  versions stay compatible with the current Expo SDK

## Status

Solo mode implemented: a map screen (`react-native-maps` on device, web
placeholder), an "add a spot" flow (name, description, location, photos/videos)
with local `AsyncStorage` persistence, an all-spots list, and a spot detail
view. Navigation is a native stack (`@react-navigation/native-stack`); the
hamburger menu is a dropdown modal. Not yet built: auth, find friends, groups,
and shared spot collections (these will use Supabase).

## Cursor Cloud specific instructions

- No iOS simulator or device is available in the cloud VM. Run the app via the
  Expo **web** (Metro) target for browser testing: `npx expo start --web`
  (serves on `http://localhost:8081`). `npm run ios`/`npm run android` cannot be
  used here.
- Web requires `react-dom` and `react-native-web` (already in `package.json`).
  Note: `react-dom` must match the exact `react` version (`19.2.5`), not the
  `expo install` SDK-suggested `19.2.0` — a mismatch causes a blank page with a
  React renderer error in the browser console.
- The Supabase client (`src/lib/supabase.ts`) is lazy, so the app runs without
  real Supabase credentials; `getSupabase()` only throws if called with the env
  vars unset. Copy `.env.example` to `.env` to silence the env loader.
- Standard checks/commands live in `package.json` scripts and `README.md`
  (`npm run typecheck`, `npm run lint`, `npm run format`).
