import { NextRequest, NextResponse } from 'next/server';
import { collection, doc, getDoc, setDoc, updateDoc, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export async function GET() {
  try {
    const scoresRef = collection(db, 'userScores');
    const q = query(scoresRef, orderBy('totalPoints', 'desc'), limit(10));
    const querySnapshot = await getDocs(q);
    
    const leaderboard: Array<{
      userId: string;
      username: string;
      totalPoints: number;
      level: number;
      locationsExplored: number;
      lastPlayed: any;
    }> = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      leaderboard.push({
        userId: doc.id,
        username: data.username || 'Anonymous',
        totalPoints: data.totalPoints || 0,
        level: data.level || 1,
        locationsExplored: data.locationsExplored || 0,
        lastPlayed: data.lastPlayed || null
      });
    });
    
    return NextResponse.json({ leaderboard });
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    return NextResponse.json(
      { error: 'Failed to fetch leaderboard' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, username, totalPoints, level, locationsExplored } = body;
    
    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }
    
    const scoreRef = doc(db, 'userScores', userId);
    const scoreDoc = await getDoc(scoreRef);
    
    if (scoreDoc.exists()) {
      await updateDoc(scoreRef, {
        username: username || scoreDoc.data().username,
        totalPoints: totalPoints || scoreDoc.data().totalPoints,
        level: level || scoreDoc.data().level,
        locationsExplored: locationsExplored || scoreDoc.data().locationsExplored,
        lastPlayed: new Date()
      });
    } else {
      await setDoc(scoreRef, {
        username: username || 'Anonymous',
        totalPoints: totalPoints || 0,
        level: level || 1,
        locationsExplored: locationsExplored || 0,
        lastPlayed: new Date()
      });
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating score:', error);
    return NextResponse.json(
      { error: 'Failed to update score' },
      { status: 500 }
    );
  }
}

