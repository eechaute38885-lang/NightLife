# NightLife

Mobile app for discovering which clubs and bars are active right now in Singapore.

## Tech Stack

- **React Native** with **Expo** (SDK 54)
- **TypeScript** for type safety
- **ESLint** + **Prettier** for code quality

## Getting Started

### Prerequisites

- Node.js 20+
- npm (comes with Node)

### Install Dependencies

```bash
npm install
```

### Development

```bash
# Start Expo dev server (opens in browser by default)
npm run web

# Or start with device selector
npm start
```

### Linting & Formatting

```bash
npm run lint          # Check for lint errors
npm run lint:fix      # Auto-fix lint errors
npm run format        # Check formatting
npm run format:fix    # Auto-fix formatting
npm run typecheck     # TypeScript type checking
```

## Project Structure

```
├── App.tsx           # Main application component
├── index.ts          # Entry point
├── app.json          # Expo configuration
├── assets/           # Static assets (icons, splash)
├── package.json      # Dependencies and scripts
├── tsconfig.json     # TypeScript configuration
├── .eslintrc.json    # ESLint configuration
└── .prettierrc       # Prettier configuration
```
