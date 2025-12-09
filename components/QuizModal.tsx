'use client';

import { useState } from 'react';
import { Location, Question } from '@/types/game';

interface QuizModalProps {
  location: Location;
  completedQuestions: string[];
  onComplete: (points: number, questionIds: string[]) => void;
  onClose: () => void;
}

export default function QuizModal({ location, completedQuestions, onComplete, onClose }: QuizModalProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [earnedPoints, setEarnedPoints] = useState(0);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);

  const availableQuestions = location.questions.filter(
    q => !completedQuestions.includes(q.id)
  );

  if (availableQuestions.length === 0) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4 shadow-2xl">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">🎉 All Questions Completed!</h2>
          <p className="text-gray-700 mb-6">
            You've completed all questions for {location.name}. Explore other locations to earn more points!
          </p>
          <button
            onClick={onClose}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded"
          >
            Continue Exploring
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = availableQuestions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === availableQuestions.length - 1;

  const handleAnswerSelect = (answer: number | string) => {
    setSelectedAnswer(answer);
    setShowResult(true);
    setShowHint(false);

    const isCorrect = answer === currentQuestion.correctAnswer;
    if (isCorrect) {
      setEarnedPoints(prev => prev + currentQuestion.points);
      setCompletedIds(prev => [...prev, currentQuestion.id]);
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      onComplete(earnedPoints, completedIds);
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setShowHint(false);
    }
  };

  const handleClose = () => {
    if (earnedPoints > 0 || completedIds.length > 0) {
      onComplete(earnedPoints, completedIds);
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{location.name}</h2>
            <p className="text-sm text-gray-600">{location.country}</p>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-500 hover:text-gray-700 text-2xl font-bold leading-none"
          >
            ×
          </button>
        </div>

        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2 text-gray-700">
            <span className="text-gray-700">Question {currentQuestionIndex + 1} of {availableQuestions.length}</span>
            <span className="font-semibold text-gray-900">Points: {earnedPoints}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all"
              style={{ width: `${((currentQuestionIndex + 1) / availableQuestions.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-900">{currentQuestion.text}</h3>

          {currentQuestion.type === 'multiple-choice' && currentQuestion.options && (
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === currentQuestion.correctAnswer;
                let buttonClass = "w-full text-left p-4 rounded-lg border-2 transition-all ";

                if (showResult) {
                  if (isCorrect) {
                    buttonClass += "bg-green-100 border-green-500 text-green-800";
                  } else if (isSelected && !isCorrect) {
                    buttonClass += "bg-red-100 border-red-500 text-red-800";
                  } else {
                    buttonClass += "bg-gray-50 border-gray-300 text-gray-600";
                  }
                } else {
                  buttonClass += isSelected
                    ? "bg-blue-100 border-blue-500 text-blue-900"
                    : "bg-white border-gray-300 text-gray-900 hover:border-blue-400 hover:bg-blue-50 hover:text-gray-900";
                }

                return (
                  <button
                    key={index}
                    onClick={() => !showResult && handleAnswerSelect(index)}
                    disabled={showResult}
                    className={buttonClass}
                  >
                    <span className="font-medium text-inherit">{String.fromCharCode(65 + index)}. </span>
                    <span className="text-inherit">{option}</span>
                    {showResult && isCorrect && <span className="ml-2">✓</span>}
                    {showResult && isSelected && !isCorrect && <span className="ml-2">✗</span>}
                  </button>
                );
              })}
            </div>
          )}

          {currentQuestion.hint && !showResult && (
            <button
              onClick={() => setShowHint(!showHint)}
              className="mt-4 text-sm text-blue-600 hover:text-blue-800"
            >
              {showHint ? 'Hide Hint' : '💡 Show Hint'}
            </button>
          )}

          {showHint && currentQuestion.hint && (
            <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Hint:</strong> {currentQuestion.hint}
              </p>
            </div>
          )}

          {showResult && (
            <div className={`mt-4 p-4 rounded-lg ${selectedAnswer === currentQuestion.correctAnswer ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
              <p className={`font-semibold ${selectedAnswer === currentQuestion.correctAnswer ? 'text-green-800' : 'text-red-800'}`}>
                {selectedAnswer === currentQuestion.correctAnswer
                  ? `✓ Correct! You earned ${currentQuestion.points} points.`
                  : `✗ Incorrect. The correct answer is ${currentQuestion.options?.[currentQuestion.correctAnswer as number]}.`}
              </p>
            </div>
          )}
        </div>

        <div className="flex justify-between">
          <button
            onClick={handleClose}
            className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-900 font-medium"
          >
            {earnedPoints > 0 ? 'Save & Exit' : 'Close'}
          </button>
          {showResult && (
            <button
              onClick={handleNext}
              className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold"
            >
              {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

