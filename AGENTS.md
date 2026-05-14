# AGENTS.md

## Cursor Cloud specific instructions

### Project Overview

NightLife is a React Native (Expo SDK 54) mobile app for discovering active nightlife venues in Singapore. It uses TypeScript, ESLint, and Prettier.

### Running the Dev Server

```bash
npm run web           # Starts Expo web dev server on port 8081
npm start             # Starts Expo with device selector
```

The web dev server runs on port **8081** by default. Append `--port <N>` to change it.

### Code Quality Commands

See `package.json` scripts. Key commands: `npm run lint`, `npm run typecheck`, `npm run format`.

### Notes

- Expo SDK 54 uses **Metro** for web bundling (not Webpack). No `@expo/webpack-config` is needed.
- `react-native-web` v0.21.x is required for React 19 compatibility.
- The app runs in the browser via `npm run web`; no iOS/Android simulator is needed for development testing.
- Hot reload works automatically when files change in dev mode.
