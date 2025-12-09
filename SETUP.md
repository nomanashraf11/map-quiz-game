# 🚀 Quick Setup Guide

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Firebase account (free tier is sufficient)

## Step 1: Install Dependencies

```bash
cd map-learning-game
npm install
```

## Step 2: Set Up Firebase

### Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter a project name (e.g., "map-learning-game")
4. Follow the setup wizard
5. Choose to use Firestore Database

### Get Firebase Configuration

1. In Firebase Console, click the gear icon ⚙️ next to "Project Overview"
2. Select "Project settings"
3. Scroll down to "Your apps" section
4. Click the web icon `</>` to add a web app
5. Register your app (you can skip hosting setup for now)
6. Copy the Firebase configuration object

### Enable Firestore Database

1. In Firebase Console, go to "Build" → "Firestore Database"
2. Click "Create database"
3. Start in **test mode** (we'll update security rules later)
4. Choose a location (select closest to your users)
5. Click "Enable"

### Set Up Firestore Collections

The app will automatically create the following collections when users start playing:

- `gameProgress` - Stores individual user game progress
- `userScores` - Stores leaderboard scores

No manual setup needed! The collections will be created automatically.

### (Optional) Update Security Rules

For production, update Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /gameProgress/{userId} {
      allow read, write: if request.auth != null;
    }
    match /userScores/{userId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## Step 3: Configure Environment Variables

1. Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

2. Open `.env.local` and paste your Firebase configuration:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...your_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef123456
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

Replace all values with your actual Firebase configuration values.

## Step 4: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 5: Test the Game

1. You should see a world map with location markers
2. Click on any marker to open the location popup
3. Click "Explore & Quiz" to start answering questions
4. Earn points and level up!
5. Check the leaderboard to see your ranking

## Troubleshooting

### Map Not Loading

- Make sure Leaflet CSS is loaded (should be in `app/layout.tsx`)
- Check browser console for errors
- Ensure you have an internet connection (map tiles load from OpenStreetMap)

### Firebase Connection Issues

- Verify all environment variables are set correctly in `.env.local`
- Check that Firestore Database is enabled in Firebase Console
- Ensure Firestore is in "test mode" or has appropriate security rules
- Check browser console for Firebase errors

### Questions Not Saving

- Check Firebase Console → Firestore Database to see if collections are created
- Verify security rules allow writes
- Check browser console for errors

## Alternative: Use Without Firebase (Demo Mode)

If you want to test without Firebase, you can modify the code to use local storage instead. However, the leaderboard and progress persistence across devices won't work.

## Next Steps

- Add more locations in `lib/gameData.ts`
- Customize questions and difficulty
- Add user authentication for persistent profiles
- Deploy to Vercel or your preferred hosting platform

## Need Help?

- Check the main [README.md](./README.md) for more details
- Review Firebase documentation: https://firebase.google.com/docs
- Check Next.js documentation: https://nextjs.org/docs
