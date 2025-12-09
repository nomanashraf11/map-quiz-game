'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Location } from '@/types/game';
import { gameLocations } from '@/lib/gameData';
import LocationMarker from './LocationMarker';
import QuizModal from './QuizModal';
import ScorePanel from './ScorePanel';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

// Dynamically import MapContainer to avoid SSR issues
const MapContainer = dynamic(() => import('react-leaflet').then((mod) => mod.MapContainer), {
  ssr: false
});
const TileLayer = dynamic(() => import('react-leaflet').then((mod) => mod.TileLayer), {
  ssr: false
});

interface GameProgress {
  visitedLocations: string[];
  completedQuestions: string[];
  totalPoints: number;
  level: number;
  achievements: string[];
}

export default function MapGame() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [progress, setProgress] = useState<GameProgress>({
    visitedLocations: [],
    completedQuestions: [],
    totalPoints: 0,
    level: 1,
    achievements: []
  });
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    // Initialize user session
    const initUser = async () => {
      // For demo purposes, use a guest user ID
      // In production, you'd use Firebase Auth
      const guestUserId = `guest-${Date.now()}`;
      setUserId(guestUserId);
      await loadProgress(guestUserId);
      setIsLoading(false);
    };

    initUser();
  }, []);

  const loadProgress = async (uid: string) => {
    try {
      const progressRef = doc(db, 'gameProgress', uid);
      const progressSnap = await getDoc(progressRef);
      
      if (progressSnap.exists()) {
        setProgress(progressSnap.data() as GameProgress);
      } else {
        // Create initial progress document
        const initialProgress: GameProgress = {
          visitedLocations: [],
          completedQuestions: [],
          totalPoints: 0,
          level: 1,
          achievements: []
        };
        await setDoc(progressRef, initialProgress);
        setProgress(initialProgress);
      }
    } catch (error) {
      console.error('Error loading progress:', error);
    }
  };

  const saveProgress = async (updatedProgress: GameProgress) => {
    if (!userId) return;
    
    try {
      // Save game progress
      const progressRef = doc(db, 'gameProgress', userId);
      await updateDoc(progressRef, {
        ...updatedProgress,
        updatedAt: new Date()
      });
      
      // Also update leaderboard scores
      const scoreRef = doc(db, 'userScores', userId);
      const scoreDoc = await getDoc(scoreRef);
      const scoreData = {
        username: scoreDoc.exists() ? scoreDoc.data().username : `Player ${userId.slice(-6)}`,
        totalPoints: updatedProgress.totalPoints,
        level: updatedProgress.level,
        locationsExplored: updatedProgress.visitedLocations.length,
        lastPlayed: new Date()
      };
      
      if (scoreDoc.exists()) {
        await updateDoc(scoreRef, scoreData);
      } else {
        await setDoc(scoreRef, scoreData);
      }
      
      setProgress(updatedProgress);
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  };

  const handleLocationClick = (location: Location) => {
    setSelectedLocation(location);
    setShowQuiz(true);
    
    // Mark location as visited
    if (!progress.visitedLocations.includes(location.id)) {
      const newVisited = [...progress.visitedLocations, location.id];
      const updatedProgress = {
        ...progress,
        visitedLocations: newVisited
      };
      saveProgress(updatedProgress);
    }
  };

  const handleQuizComplete = (points: number, questionIds: string[]) => {
    const newCompletedQuestions = [...progress.completedQuestions, ...questionIds];
    const newTotalPoints = progress.totalPoints + points;
    const newLevel = Math.floor(newTotalPoints / 100) + 1;
    
    const updatedProgress = {
      ...progress,
      completedQuestions: newCompletedQuestions,
      totalPoints: newTotalPoints,
      level: newLevel
    };
    
    saveProgress(updatedProgress);
    setShowQuiz(false);
    setSelectedLocation(null);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl">Loading game...</div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen">
      <div className="absolute top-4 left-4 z-10">
        <a
          href="/leaderboard"
          className="bg-white rounded-lg shadow-lg px-4 py-2 text-blue-600 hover:bg-blue-50 font-semibold"
        >
          🏆 View Leaderboard
        </a>
      </div>
      
      <ScorePanel progress={progress} />
      
      <MapContainer
        center={[20, 0]}
        zoom={2}
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {gameLocations.map((location) => (
          <LocationMarker
            key={location.id}
            location={location}
            isVisited={progress.visitedLocations.includes(location.id)}
            onClick={() => handleLocationClick(location)}
          />
        ))}
      </MapContainer>

      {showQuiz && selectedLocation && (
        <QuizModal
          location={selectedLocation}
          completedQuestions={progress.completedQuestions}
          onComplete={handleQuizComplete}
          onClose={() => {
            setShowQuiz(false);
            setSelectedLocation(null);
          }}
        />
      )}
    </div>
  );
}

