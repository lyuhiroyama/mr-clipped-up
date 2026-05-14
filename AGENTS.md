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

Scaffold only. No navigation, auth, maps, or features wired up yet.
