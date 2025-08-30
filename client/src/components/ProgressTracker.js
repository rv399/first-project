import React, { useState, useEffect } from 'react';
import { 
  ChartBarIcon, 
  TrophyIcon, 
  CalendarIcon,
  TrendingUpIcon,
  StarIcon,
  HeartIcon,
  CheckCircleIcon,
  ArrowUpIcon
} from '@heroicons/react/24/outline';

const ProgressTracker = ({ user }) => {
  const [progressData, setProgressData] = useState({
    mockDates: 0,
    conversations: 0,
    exercises: 0,
    confidence: 0,
    streak: 0,
    weeklyGoal: 100
  });
  const [achievements, setAchievements] = useState([]);
  const [weeklyStats, setWeeklyStats] = useState([]);
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');

  useEffect(() => {
    // Load progress data from localStorage
    const saved = localStorage.getItem('userProgress');
    if (saved) {
      const data = JSON.parse(saved);
      setProgressData(data);
    }

    // Load achievements
    const savedAchievements = localStorage.getItem('userAchievements');
    if (savedAchievements) {
      setAchievements(JSON.parse(savedAchievements));
    }

    // Generate sample weekly stats
    generateWeeklyStats();
  }, []);

  const generateWeeklyStats = () => {
    const stats = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      stats.push({
        date: date.toISOString().split('T')[0],
        mockDates: Math.floor(Math.random() * 3),
        conversations: Math.floor(Math.random() * 5),
        exercises: Math.floor(Math.random() * 2),
        confidence: Math.floor(Math.random() * 20) + 70
      });
    }
    
    setWeeklyStats(stats);
  };

  const getProgressPercentage = (current, goal) => {
    return Math.min((current / goal) * 100, 100);
  };

  const getConfidenceLevel = (score) => {
    if (score >= 90) return { level: 'Excellent', color: 'text-green-600', bg: 'bg-green-100' };
    if (score >= 80) return { level: 'Good', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (score >= 70) return { level: 'Fair', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { level: 'Needs Work', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const getStreakEmoji = (streak) => {
    if (streak >= 30) return '🔥';
    if (streak >= 20) return '⚡';
    if (streak >= 10) return '💪';
    if (streak >= 5) return '🌟';
    return '��';
  };

  const timeframes = [
    { id: 'week', name: 'This Week', days: 7 },
    { id: 'month', name: 'This Month', days: 30 },
    { id: 'quarter', name: 'This Quarter', days: 90 }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="text-center mb-6">
          <ChartBarIcon className="h-16 w-16 text-purple-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-purple-900 mb-2">Progress Tracker</h1>
          <p className="text-gray-600">Monitor your dating journey and celebrate your growth</p>
        </div>

        {/* Timeframe Selection */}
        <div className="flex justify-center mb-6">
          <div className="bg-gray-100 rounded-lg p-1">
            {timeframes.map((timeframe) => (
              <button
                key={timeframe.id}
                onClick={() => setSelectedTimeframe(timeframe.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  selectedTimeframe === timeframe.id
                    ? 'bg-white text-purple-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                {timeframe.name}
              </button>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Mock Dates */}
          <div className="bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-pink-100 text-sm">Mock Dates</p>
                <p className="text-3xl font-bold">{progressData.mockDates}</p>
                <p className="text-pink-100 text-xs">This {selectedTimeframe}</p>
              </div>
              <HeartIcon className="h-12 w-12 text-pink-200" />
            </div>
          </div>

          {/* Conversations */}
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Conversations</p>
                <p className="text-3xl font-bold">{progressData.conversations}</p>
                <p className="text-blue-100 text-xs">Started</p>
              </div>
              <ChatBubbleLeftRightIcon className="h-12 w-12 text-blue-200" />
            </div>
          </div>

          {/* Confidence Score */}
          <div className="bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Confidence</p>
                <p className="text-3xl font-bold">{progressData.confidence}%</p>
                <p className="text-purple-100 text-xs">
                  {getConfidenceLevel(progressData.confidence).level}
                </p>
              </div>
              <TrendingUpIcon className="h-12 w-12 text-purple-200" />
            </div>
          </div>

          {/* Streak */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Streak</p>
                <p className="text-3xl font-bold">{progressData.streak}</p>
                <p className="text-green-100 text-xs">Days</p>
              </div>
              <div className="text-4xl">{getStreakEmoji(progressData.streak)}</div>
            </div>
          </div>
        </div>

        {/* Weekly Progress Chart */}
        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Weekly Activity</h3>
          <div className="space-y-4">
            {weeklyStats.map((day, index) => (
              <div key={day.date} className="flex items-center space-x-4">
                <div className="w-20 text-sm text-gray-600">
                  {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      <HeartIcon className="h-4 w-4 text-pink-500" />
                      <span className="text-sm text-gray-600">{day.mockDates}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <ChatBubbleLeftRightIcon className="h-4 w-4 text-blue-500" />
                      <span className="text-sm text-gray-600">{day.conversations}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <StarIcon className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm text-gray-600">{day.exercises}</span>
                    </div>
                  </div>
                  <div className="mt-1 w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${day.confidence}%` }}
                    ></div>
                  </div>
                </div>
                <div className="w-16 text-right">
                  <span className={`text-sm font-medium ${getConfidenceLevel(day.confidence).color}`}>
                    {day.confidence}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Goal Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Weekly Goal Progress</span>
            <span className="text-sm text-gray-500">
              {Math.min(progressData.mockDates + progressData.conversations + progressData.exercises, progressData.weeklyGoal)}/{progressData.weeklyGoal} points
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${getProgressPercentage(progressData.mockDates + progressData.conversations + progressData.exercises, progressData.weeklyGoal)}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="text-center mb-6">
          <TrophyIcon className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900">Achievements</h2>
          <p className="text-gray-600">Celebrate your milestones and progress</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.length > 0 ? (
            achievements.map((achievement) => (
              <div key={achievement.id} className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-4 text-center">
                <div className="text-3xl mb-2">{achievement.emoji}</div>
                <h3 className="font-semibold text-gray-800 mb-1">{achievement.title}</h3>
                <p className="text-sm text-gray-600">{achievement.description}</p>
                <p className="text-xs text-gray-500 mt-2">
                  Earned {new Date(achievement.earnedAt).toLocaleDateString()}
                </p>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-8">
              <StarIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No achievements yet. Keep practicing to earn your first badge!</p>
            </div>
          )}
        </div>
      </div>

      {/* Tips for Improvement */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Tips for Improvement</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="font-semibold text-blue-800 mb-2">📈 Boost Your Confidence</h3>
            <ul className="text-blue-700 text-sm space-y-1">
              <li>• Practice daily affirmations</li>
              <li>• Complete confidence-building exercises</li>
              <li>• Celebrate small wins</li>
              <li>• Focus on progress, not perfection</li>
            </ul>
          </div>
          
          <div className="bg-green-50 rounded-lg p-4">
            <h3 className="font-semibold text-green-800 mb-2">💬 Improve Conversations</h3>
            <ul className="text-green-700 text-sm space-y-1">
              <li>• Use conversation starters regularly</li>
              <li>• Practice active listening</li>
              <li>• Ask follow-up questions</li>
              <li>• Share personal stories</li>
            </ul>
          </div>
          
          <div className="bg-purple-50 rounded-lg p-4">
            <h3 className="font-semibold text-purple-800 mb-2">🎯 Set Realistic Goals</h3>
            <ul className="text-purple-700 text-sm space-y-1">
              <li>• Start with small, achievable targets</li>
              <li>• Track your progress consistently</li>
              <li>• Adjust goals based on performance</li>
              <li>• Celebrate milestones</li>
            </ul>
          </div>
          
          <div className="bg-pink-50 rounded-lg p-4">
            <h3 className="font-semibold text-pink-800 mb-2">🌟 Build Consistency</h3>
            <ul className="text-pink-700 text-sm space-y-1">
              <li>• Practice daily, even if briefly</li>
              <li>• Maintain your streak</li>
              <li>• Use reminders and notifications</li>
              <li>• Find accountability partners</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;
