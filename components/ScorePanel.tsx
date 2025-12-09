'use client';

interface GameProgress {
  visitedLocations: string[];
  completedQuestions: string[];
  totalPoints: number;
  level: number;
  achievements: string[];
}

interface ScorePanelProps {
  progress: GameProgress;
}

export default function ScorePanel({ progress }: ScorePanelProps) {
  const locationsExplored = progress.visitedLocations.length;
  const questionsCompleted = progress.completedQuestions.length;
  const nextLevelPoints = progress.level * 100;

  return (
    <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-4 z-10 min-w-[250px]">
      <h2 className="text-xl font-bold mb-4 text-gray-900">Game Progress</h2>
      
      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Level</span>
            <span className="font-semibold text-gray-900">Level {progress.level}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all"
              style={{ width: `${((progress.totalPoints % 100) / 100) * 100}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {progress.totalPoints % 100} / 100 points to next level
          </p>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">Total Points</span>
          <span className="font-bold text-blue-600">{progress.totalPoints}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">Locations</span>
          <span className="font-semibold text-gray-900">{locationsExplored}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">Questions</span>
          <span className="font-semibold text-gray-900">{questionsCompleted}</span>
        </div>

        {progress.achievements.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <h3 className="text-sm font-semibold mb-2 text-gray-900">Achievements</h3>
            <div className="flex flex-wrap gap-2">
              {progress.achievements.map((ach) => (
                <span key={ach} className="text-2xl" title={ach}>
                  🏆
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

