# MSMP Tickets Mobile

React Native mobile app for the MSMP Ticket System.

## Prerequisites

- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- EAS CLI: `npm install -g eas-cli`
- Expo account (for builds): https://expo.dev

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create environment file:
   ```bash
   cp .env.example .env
   ```

3. Configure environment variables in `.env`:
   - `EXPO_PUBLIC_API_URL`: Your Azure-hosted web app URL
   - `EXPO_PUBLIC_AZURE_AD_CLIENT_ID`: Azure AD app client ID
   - `EXPO_PUBLIC_AZURE_AD_TENANT_ID`: Azure AD tenant ID

4. **Important**: Add mobile redirect URI to Azure AD app registration:
   - Go to Azure Portal > App Registrations > Your App
   - Add redirect URI: `msmp-tickets://oauth/callback`
   - Platform: Mobile and desktop applications

## Development

Start the development server:
```bash
npm start
```

Run on specific platform:
```bash
npm run android
npm run ios
```

## Building

### Preview Build (Internal Testing)

```bash
# Login to Expo
eas login

# Build for both platforms
eas build --platform all --profile preview
```

### Production Build

```bash
eas build --platform all --profile production
```

### Submit to Stores

```bash
# iOS (TestFlight)
eas submit --platform ios --profile production

# Android (Internal Testing)
eas submit --platform android --profile production
```

## Project Structure

```
app/                    # Expo Router screens
├── _layout.tsx         # Root layout
├── index.tsx           # Entry point
├── login.tsx           # Login screen
└── (authenticated)/    # Protected routes
    ├── dashboard.tsx   # Dashboard
    ├── tickets/        # Ticket screens
    └── (admin)/        # Admin screens

components/
├── ui/                 # Base UI components
├── tickets/            # Ticket components
└── layout/             # Navigation components

services/
├── auth.ts             # Azure AD OAuth
├── api.ts              # API client
└── storage.ts          # Secure storage

stores/                 # Zustand state
hooks/                  # Custom hooks
types/                  # TypeScript types
utils/                  # Utilities
```

## Tech Stack

- **Framework**: React Native with Expo SDK 54
- **Routing**: Expo Router
- **Styling**: NativeWind (Tailwind CSS)
- **State**: Zustand + React Query
- **Auth**: expo-auth-session (Azure AD)
- **Icons**: Lucide React Native
