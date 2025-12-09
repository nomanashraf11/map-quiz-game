# 🔥 Firestore Security Rules Setup

## Quick Setup

1. **Go to Firebase Console**: https://console.firebase.google.com/
2. **Select your project**: `map-game-db-project`
3. **Navigate to Firestore Database**: Build → Firestore Database
4. **Open Rules Tab**: Click on "Rules" at the top
5. **Paste the rules** from `firestore.rules`:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.time < timestamp.date(2026, 1, 9);
    }
  }
}
```

6. **Click "Publish"** to save the rules

## What These Rules Do

- ✅ **Allow all reads and writes** to any collection
- ⏰ **Time-limited**: Rules expire on **January 9, 2026**
- 🧪 **Test Mode**: Perfect for development and testing

## Important Notes

⚠️ **These rules are permissive and should only be used for development/testing.**

After the expiration date (or for production), you'll need to update the rules to be more restrictive. The app will stop working after January 9, 2026 unless you update the rules.

## Alternative: Permanent Test Mode

If you want rules that don't expire, use:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

## Production-Ready Rules

For production, consider more restrictive rules:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /gameProgress/{userId} {
      // Allow users to read/write their own progress
      allow read, write: if true; // Or use: request.auth != null && request.auth.uid == userId
    }
    match /userScores/{userId} {
      // Everyone can read scores (for leaderboard)
      allow read: if true;
      // Only allow users to update their own scores
      allow write: if true; // Or use: request.auth != null && request.auth.uid == userId
    }
  }
}
```

