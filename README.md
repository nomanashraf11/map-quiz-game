# 🌍 Map Learning Game

An interactive geography learning game built with Next.js, React Leaflet, and Firebase. Explore famous landmarks around the world, answer quizzes, and compete on the leaderboard!

## ✨ Features

- **Interactive World Map**: Explore locations using an interactive map powered by Leaflet
- **Location Quizzes**: Test your knowledge with multiple-choice questions about each landmark
- **Progress Tracking**: Track your visits, completed questions, and earned points
- **Level System**: Level up as you earn points and explore more locations
- **Leaderboard**: Compete with other players and see global rankings
- **Firebase Integration**: Real-time data synchronization and persistent progress storage

## 🎮 How to Play

1. **Explore the Map**: Click on location markers to learn about famous landmarks
2. **Answer Questions**: Each location has quiz questions. Answer correctly to earn points
3. **Track Progress**: Watch your score, level, and achievements grow
4. **Compete**: Check the leaderboard to see how you rank against other players

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Maps**: React Leaflet & Leaflet
- **Database**: Firebase Firestore
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## 📦 Installation

1. Clone or navigate to the project directory:

```bash
cd map-learning-game
```

2. Install dependencies:

```bash
npm install
```

3. Set up Firebase:

   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Firestore Database
   - Get your Firebase configuration

4. Create `.env.local` file in the root directory:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

5. Set up Firestore Database:

   - Go to Firestore Database in Firebase Console
   - Create the following collections:
     - `gameProgress` - Stores individual user progress
     - `userScores` - Stores leaderboard scores

   The app will automatically create documents when users start playing.

6. Run the development server:

```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🗺️ Game Locations

The game includes 8 famous landmarks:

- 🗼 Eiffel Tower (France)
- 🗽 Statue of Liberty (USA)
- 🕌 Taj Mahal (India)
- 🏯 Great Wall of China (China)
- 🏛️ Colosseum (Italy)
- 🎭 Sydney Opera House (Australia)
- ⛰️ Machu Picchu (Peru)
- 🏛️ Petra (Jordan)

Each location has 2-3 quiz questions with varying difficulty and point values.

## 📁 Project Structure

```
map-learning-game/
├── app/
│   ├── api/
│   │   └── scores/          # API routes for leaderboard
│   ├── leaderboard/         # Leaderboard page
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Main game page
│   └── globals.css          # Global styles
├── components/
│   ├── MapGame.tsx          # Main game component
│   ├── LocationMarker.tsx   # Map markers for locations
│   ├── QuizModal.tsx        # Quiz interface
│   ├── ScorePanel.tsx       # Progress display
│   └── Leaderboard.tsx      # Leaderboard component
├── lib/
│   ├── firebase.ts          # Firebase configuration
│   └── gameData.ts          # Game locations and questions
├── types/
│   └── game.ts              # TypeScript type definitions
└── README.md
```

## 🎯 Game Mechanics

- **Points System**: Earn points by correctly answering questions
- **Leveling**: Level up every 100 points
- **Location Visits**: Track which locations you've explored
- **Question Completion**: Keep track of completed questions
- **Achievements**: Unlock achievements as you progress (coming soon)

## 🔧 Customization

### Adding New Locations

Edit `lib/gameData.ts` to add new locations:

```typescript
{
  id: 'location-id',
  name: 'Location Name',
  coordinates: [latitude, longitude],
  country: 'Country Name',
  description: 'Location description',
  category: 'landmark' | 'city' | 'natural' | 'cultural' | 'historical',
  questions: [
    {
      id: 'q1',
      text: 'Question text?',
      type: 'multiple-choice',
      options: ['Option 1', 'Option 2', 'Option 3', 'Option 4'],
      correctAnswer: 0, // Index of correct option
      points: 10,
      hint: 'Optional hint'
    }
  ]
}
```

### Styling

The game uses Tailwind CSS. Customize styles in `app/globals.css` or component files.

## 🚀 Deployment

1. Build the project:

```bash
npm run build
```

2. Deploy to Vercel (recommended):

```bash
npm install -g vercel
vercel
```

3. Or deploy to any platform that supports Next.js:
   - Ensure environment variables are set
   - Firebase configuration is accessible
   - Firestore security rules allow reads/writes

## 🔒 Firebase Security Rules

The project includes `firestore.rules` with time-limited test mode rules (valid until January 9, 2026).

### Current Rules (Test Mode)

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

### How to Apply Rules

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `map-game-db-project`
3. Navigate to **Build** → **Firestore Database**
4. Click on the **Rules** tab
5. Paste the rules from `firestore.rules`
6. Click **Publish**

### Production Rules (After Test Period)

For production, use more restrictive rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /gameProgress/{userId} {
      allow read, write: if true; // Adjust based on auth requirements
    }
    match /userScores/{userId} {
      allow read: if true;
      allow write: if true; // Adjust based on auth requirements
    }
  }
}
```

## 🎨 Future Enhancements

- [ ] User authentication with Firebase Auth
- [ ] More locations and questions
- [ ] Achievement system with badges
- [ ] Social features (friends, challenges)
- [ ] Different game modes (time trials, difficulty levels)
- [ ] Map customization options
- [ ] Mobile app version

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

---

Built with ❤️ using Next.js, Leaflet, and Firebase
