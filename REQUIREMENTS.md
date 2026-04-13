# Requirements

This repository currently contains a Node/Express backend. An Expo frontend is not present in this repo yet; add it in a separate folder (for example `expo/`) and apply the frontend requirements there.

## Backend (Node/Express)
- Node.js LTS
- npm
- MongoDB server or MongoDB Atlas connection string
- Environment variables
- `MONGODB_URI` (required)
- `PORT` (optional, defaults to app setting)

### Install and Run
```bash
npm install
npm start
```

## Frontend (Expo)
- Node.js LTS
- npm
- Expo CLI via `npx expo`
- Android Studio (Android) or Xcode (iOS) if you want a local simulator
- Expo Go app on a device (optional but convenient)

### Install and Run (inside your Expo app folder)
```bash
npm install
npx expo start
```
