# Woodbridge Masjid Mobile App

A React Native (Expo) mobile application for the Islamic Center of Woodbridge, VA.

## Features

- **Prayer Times** — Live prayer times from the Aladhan API (ISNA method), with daily navigation, Hijri date, and Iqama times
- **Next Prayer Countdown** — Real-time banner showing the upcoming prayer and time remaining
- **Events & Programs** — Filterable list of community events and recurring programs
- **Donate** — Multiple donation fund options linking to the masjid's donation page
- **About & Contact** — Address, phone, email, hours, services, and social links with Get Directions

## Tech Stack

- **React Native** with **Expo** (~51)
- **React Navigation** v6 — Bottom tabs + Stack
- **Aladhan API** — Free prayer times API (https://aladhan.com)
- **react-native-webview** — For in-app donation and events web views
- **@expo/vector-icons** (Ionicons)

## Getting Started

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (iOS/Android) to run on your device.

## Project Structure

```
src/
  constants/
    theme.js          # Colors, typography, spacing
    masjidInfo.js     # Masjid details, prayer method, iqama offsets
    events.js         # Events/programs data
  hooks/
    usePrayerTimes.js # Aladhan API integration + countdown logic
  navigation/
    AppNavigator.js   # Bottom tab + stack navigator
  screens/
    HomeScreen.js         # Dashboard with prayer times + quick links
    PrayerTimesScreen.js  # Full prayer times with date navigation
    EventsScreen.js       # Filterable events and programs
    DonateScreen.js       # Donation categories and methods
    ContactScreen.js      # About, contact info, services
    WebViewScreen.js      # In-app browser for external links
  components/
    PrayerRow.js          # Single prayer row with next-prayer highlight
    NextPrayerBanner.js   # Countdown banner for upcoming prayer
```

## Configuration

Edit `src/constants/masjidInfo.js` to update:
- Masjid address, phone, email, social links
- Prayer calculation method (default: ISNA method 2)
- Iqama offset times per prayer

## Building for Production

```bash
# iOS
eas build --platform ios

# Android
eas build --platform android
```

Requires an [Expo EAS](https://expo.dev/eas) account.
