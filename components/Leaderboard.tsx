'use client';

import { useState, useEffect } from 'react';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { UserScore } from '@/types/game';

export default function Leaderboard() {
  const [scores, setScores] = useState<UserScore[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    try {
      const scoresRef = collection(db, 'userScores');
      const q = query(scoresRef, orderBy('totalPoints', 'desc'), limit(10));
      const querySnapshot = await getDocs(q);
      
      const leaderboardData: UserScore[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        leaderboardData.push({
          userId: doc.id,
          username: data.username || 'Anonymous',
          totalPoints: data.totalPoints || 0,
          level: data.level || 1,
          locationsExplored: data.locationsExplored || 0,
          lastPlayed: data.lastPlayed?.toDate() || new Date()
        });
      });
      
      setScores(leaderboardData);
      setIsLoading(false);
    } catch (error) {
      console.error('Error loading leaderboard:', error);
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">🏆 Leaderboard</h2>
        <p className="text-gray-700">Loading...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-md">
      <h2 className="text-2xl font-bold mb-4 text-gray-900">🏆 Leaderboard</h2>
      <div className="space-y-2">
        {scores.length === 0 ? (
          <p className="text-gray-600">No scores yet. Be the first to play!</p>
        ) : (
          scores.map((score, index) => (
            <div
              key={score.userId}
              className={`flex items-center justify-between p-3 rounded-lg ${
                index === 0 ? 'bg-yellow-50 border-2 border-yellow-400' :
                index === 1 ? 'bg-gray-50 border-2 border-gray-300' :
                index === 2 ? 'bg-orange-50 border-2 border-orange-300' :
                'bg-white border border-gray-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-bold text-lg w-6 text-gray-900">
                  {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                </span>
                <div>
                  <p className="font-semibold text-gray-900">{score.username}</p>
                  <p className="text-xs text-gray-600">
                    Level {score.level} • {score.locationsExplored} locations
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-blue-600">{score.totalPoints}</p>
                <p className="text-xs text-gray-600">points</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

