'use client';

import { useState } from 'react';
import Leaderboard from '@/components/Leaderboard';
import Link from 'next/link';

export default function LeaderboardPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4 font-medium"
          >
            ← Back to Game
          </Link>
          <h1 className="text-4xl font-bold text-gray-900">Global Leaderboard</h1>
          <p className="text-gray-700 mt-2">See how you rank against other explorers!</p>
        </div>
        <Leaderboard />
      </div>
    </main>
  );
}

