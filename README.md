# SipTrack - Drink Tracker

A privacy-focused drink tracking app built with React Native and Expo. All data is stored locally on your device.

![SipTrack Icon](./assets/icon.png)

## Features

- 🍺 **Log Drinks** - Track 6 types: Beer, Spirit, Red Wine, White Wine, Mixed Drink, Sake
- 📅 **Calendar View** - See your drinking patterns with sober day stars ⭐
- 📊 **Insights** - 14-day trends, drinks by day of week, and drinks by type
- 🔥 **Calorie Tracking** - Customizable calories per drink type
- 💾 **Local Storage** - All data stays on your device (privacy-first)
- 📤 **Export/Import** - Backup and restore your data as JSON

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI
- EAS CLI (for building)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start
```

### Running on Device

```bash
# iOS Simulator
npm run ios

# Android Emulator
npm run android

# Web Browser
npm run web
```

## Building for App Store

### 1. Create an Expo Account

Sign up at [expo.dev](https://expo.dev) and login:

```bash
eas login
```

### 2. Configure Your Project

Update `app.json` with your details:

```json
{
  "expo": {
    "ios": {
      "bundleIdentifier": "com.yourcompany.siptrack"
    },
    "android": {
      "package": "com.yourcompany.siptrack"
    }
  }
}
```

Update `eas.json` with your Apple credentials:

```json
{
  "submit": {
    "production": {
      "ios": {
        "appleId": "your-apple-id@email.com",
        "ascAppId": "your-app-store-connect-id",
        "appleTeamId": "your-team-id"
      }
    }
  }
}
```

### 3. Build for iOS App Store

```bash
# Build for iOS App Store
npm run build:production
# or
eas build --platform ios --profile production-store

# Submit to App Store
npm run submit:ios
# or
eas submit --platform ios
```

### 4. Build for Google Play Store

```bash
# Build Android App Bundle for Play Store
eas build --platform android --profile production-store

# Submit to Google Play
eas submit --platform android
```

### Build Commands

| Command | Description |
|---------|-------------|
| `npm run build:ios` | Build iOS development build |
| `npm run build:android` | Build Android development build |
| `npm run build:preview` | Build internal testing builds |
| `npm run build:production` | Build production builds for stores |
| `npm run submit:ios` | Submit to Apple App Store |
| `npm run submit:android` | Submit to Google Play Store |

## App Store Requirements

### iOS App Store
- Apple Developer Program membership ($99/year)
- App Store Connect account
- App icons and screenshots
- Privacy policy URL
- App description and keywords

### Google Play Store
- Google Play Developer account ($25 one-time)
- Play Console setup
- App icons, screenshots, and feature graphic
- Privacy policy URL
- Content rating questionnaire

## Project Structure

```
SipTrack/
├── App.tsx                 # Main app with navigation
├── app.json                # Expo configuration
├── eas.json                # EAS Build configuration
├── assets/                 # App icons and splash screens
├── scripts/
│   └── generate-icons.js   # Icon generation script
└── src/
    ├── components/         # Reusable UI components
    │   ├── AddDrinkModal.tsx
    │   ├── Card.tsx
    │   ├── FilterButton.tsx
    │   └── TabBar.tsx
    ├── context/
    │   └── DrinkContext.tsx  # Global state management
    ├── screens/            # Screen components
    │   ├── HomeScreen.tsx
    │   ├── LogScreen.tsx
    │   ├── CalendarScreen.tsx
    │   ├── InsightsScreen.tsx
    │   └── SettingsScreen.tsx
    ├── theme/
    │   └── colors.ts       # Color definitions
    ├── types/
    │   └── index.ts        # TypeScript types
    └── utils/
        └── dateUtils.ts    # Date helper functions
```

## Regenerating App Icons

If you want to customize the app icons:

```bash
# Edit the SVG templates in scripts/generate-icons.js
# Then regenerate:
node scripts/generate-icons.js
```

## Tech Stack

- **React Native** - Cross-platform mobile development
- **Expo** - Development platform and build tools
- **TypeScript** - Type safety
- **React Navigation** - Bottom tab navigation
- **AsyncStorage** - Local data persistence
- **date-fns** - Date utilities

## Privacy

SipTrack is designed with privacy in mind:
- ✅ All data stored locally on device
- ✅ No accounts or sign-ups required
- ✅ No analytics or tracking
- ✅ No data sent to servers
- ✅ Export your data anytime

## License

MIT License - feel free to use this as a template for your own apps!

---

Made with 🍷 for mindful drinking

