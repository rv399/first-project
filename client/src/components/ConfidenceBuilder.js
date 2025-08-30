import React, { useState, useEffect } from 'react';
import { 
  SparklesIcon, 
  TrophyIcon, 
  ChartBarIcon,
  PlayIcon,
  PauseIcon,
  CheckCircleIcon,
  XCircleIcon,
  HeartIcon,
  StarIcon
} from '@heroicons/react/24/outline';

const ConfidenceBuilder = ({ user }) => {
  const [currentExercise, setCurrentExercise] = useState(null);
  const [userLevel, setUserLevel] = useState('beginner');
  const [focusArea, setFocusArea] = useState('self-esteem');
  const [isLoading, setIsLoading] = useState(false);
  const [completedExercises, setCompletedExercises] = useState([]);
  const [dailyStreak, setDailyStreak] = useState(0);
  const [weeklyProgress, setWeeklyProgress] = useState(0);

  const levels = [
    { id: 'beginner', name: 'Beginner', description: 'Starting your confidence journey', color: 'text-green-600' },
    { id: 'intermediate', name: 'Intermediate', description: 'Building on existing confidence', color: 'text-blue-600' },
    { id: 'advanced', name: 'Advanced', description: 'Maintaining and enhancing confidence', color: 'text-purple-600' }
  ];

  const focusAreas = [
    { id: 'self-esteem', name: 'Self-Esteem', icon: HeartIcon, description: 'Building self-worth and self-love' },
    { id: 'social-anxiety', name: 'Social Anxiety', icon: SparklesIcon, description: 'Managing anxiety in social situations' },
    { id: 'body-confidence', name: 'Body Confidence', icon: StarIcon, description: 'Feeling confident about appearance' },
    { id: 'communication', name: 'Communication', icon: ChatBubbleLeftRightIcon, description: 'Expressing yourself clearly' },
    { id: 'boundaries', name: 'Setting Boundaries', icon: ShieldCheckIcon, description: 'Knowing and asserting your limits' }
  ];

  const exercises = {
    'self-esteem': {
      beginner: [
        {
          id: 'daily-affirmations',
          title: 'Daily Affirmations',
          description: 'Start each day with positive self-statements',
          duration: '5 minutes',
          steps: [
            'Stand in front of a mirror',
            'Look yourself in the eyes',
            'Say 3 positive statements about yourself',
            'Repeat each statement 3 times with feeling'
          ],
          tips: 'Choose statements that feel authentic to you'
        },
        {
          id: 'gratitude-journal',
          title: 'Gratitude Journal',
          description: 'Write down 3 things you appreciate about yourself daily',
          duration: '10 minutes',
          steps: [
            'Get a dedicated notebook',
            'Write the date',
            'List 3 things you did well today',
            'Add why you\'re proud of each one'
          ],
          tips: 'Be specific and detailed in your entries'
        }
      ],
      intermediate: [
        {
          id: 'strength-reflection',
          title: 'Strength Reflection',
          description: 'Deep dive into your personal strengths and achievements',
          duration: '15 minutes',
          steps: [
            'List 5 personal strengths',
            'Write about a time each strength helped you',
            'Identify how these strengths can help in dating',
            'Plan how to showcase them'
          ],
          tips: 'Ask friends or family for input on your strengths'
        }
      ],
      advanced: [
        {
          id: 'confidence-challenge',
          title: 'Confidence Challenge',
          description: 'Step outside your comfort zone intentionally',
          duration: '30 minutes',
          steps: [
            'Choose a challenging social situation',
            'Prepare mentally with positive self-talk',
            'Execute the challenge',
            'Reflect on what went well'
          ],
          tips: 'Start with small challenges and build up gradually'
        }
      ]
    },
    'social-anxiety': {
      beginner: [
        {
          id: 'breathing-exercise',
          title: '4-7-8 Breathing',
          description: 'Calm your nervous system before social interactions',
          duration: '3 minutes',
          steps: [
            'Sit comfortably with eyes closed',
            'Inhale for 4 counts',
            'Hold for 7 counts',
            'Exhale for 8 counts',
            'Repeat 4 times'
          ],
          tips: 'Practice this daily, not just when anxious'
        }
      ],
      intermediate: [
        {
          id: 'exposure-practice',
          title: 'Gradual Exposure',
          description: 'Systematically face social fears',
          duration: '20 minutes',
          steps: [
            'List social situations from least to most scary',
            'Start with the easiest one',
            'Stay in the situation until anxiety decreases',
            'Gradually move to harder situations'
          ],
          tips: 'Don\'t rush - let your anxiety naturally decrease'
        }
      ]
    }
  };

  useEffect(() => {
    // Load user progress from localStorage
    const saved = localStorage.getItem('confidenceProgress');
    if (saved) {
      const data = JSON.parse(saved);
      setCompletedExercises(data.completed || []);
      setDailyStreak(data.streak || 0);
      setWeeklyProgress(data.weekly || 0);
    }
  }, []);

  const generateExercise = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/confidence-exercise', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          userLevel,
          focus
        })
      });

      const data = await response.json();
      
      if (data.success) {
        setCurrentExercise({
          id: Date.now(),
          title: 'AI Generated Exercise',
          description: data.exercise,
          duration: '15-20 minutes',
          steps: [data.exercise],
          tips: 'This exercise was generated specifically for you'
        });
      }
    } catch (error) {
      console.error('Error generating exercise:', error);
      // Use fallback exercise
      const availableExercises = exercises[focusArea]?.[userLevel] || exercises['self-esteem']['beginner'];
      if (availableExercises.length > 0) {
        setCurrentExercise(availableExercises[0]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const completeExercise = (exerciseId) => {
    const exercise = currentExercise;
    if (!exercise) return;

    const completed = {
      id: exerciseId,
      title: exercise.title,
      focusArea,
      userLevel,
      completedAt: new Date().toISOString(),
      points: getExercisePoints(exercise)
    };

    setCompletedExercises(prev => [...prev, completed]);
    
    // Update progress
    const newStreak = dailyStreak + 1;
    const newWeekly = weeklyProgress + completed.points;
    
    setDailyStreak(newStreak);
    setWeeklyProgress(newWeekly);

    // Save to localStorage
    const progressData = {
      completed: [...completedExercises, completed],
      streak: newStreak,
      weekly: newWeekly
    };
    localStorage.setItem('confidenceProgress', JSON.stringify(progressData));

    // Clear current exercise
    setCurrentExercise(null);
  };

  const getExercisePoints = (exercise) => {
    const basePoints = 10;
    const levelMultiplier = { beginner: 1, intermediate: 1.5, advanced: 2 };
    return Math.round(basePoints * levelMultiplier[userLevel]);
  };

  const getProgressPercentage = () => {
    const weeklyGoal = 100; // 100 points per week
    return Math.min((weeklyProgress / weeklyGoal) * 100, 100);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="text-center mb-6">
          <SparklesIcon className="h-12 w-12 text-purple-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-purple-900 mb-2">Confidence Builder</h1>
          <p className="text-gray-600">Structured exercises to boost your self-esteem and dating confidence</p>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100">Daily Streak</p>
                <p className="text-3xl font-bold">{dailyStreak}</p>
              </div>
              <TrophyIcon className="h-12 w-12 text-purple-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100">Weekly Progress</p>
                <p className="text-3xl font-bold">{weeklyProgress}</p>
              </div>
              <ChartBarIcon className="h-12 w-12 text-blue-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">Exercises Completed</p>
                <p className="text-3xl font-bold">{completedExercises.length}</p>
              </div>
              <CheckCircleIcon className="h-12 w-12 text-green-200" />
            </div>
          </div>
        </div>

        {/* Weekly Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Weekly Goal Progress</span>
            <span className="text-sm text-gray-500">{weeklyProgress}/100 points</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${getProgressPercentage()}%` }}
            ></div>
          </div>
        </div>

        {/* Configuration */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Level Selection */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Your Confidence Level:</h3>
            <div className="space-y-2">
              {levels.map((level) => (
                <button
                  key={level.id}
                  onClick={() => setUserLevel(level.id)}
                  className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                    userLevel === level.id
                      ? 'border-purple-500 bg-purple-50 text-purple-700'
                      : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                  }`}
                >
                  <div className="font-medium">{level.name}</div>
                  <div className="text-sm text-gray-500">{level.description}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Focus Area Selection */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Focus Area:</h3>
            <div className="space-y-2">
              {focusAreas.map((area) => (
                <button
                  key={area.id}
                  onClick={() => setFocusArea(area.id)}
                  className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                    focusArea === area.id
                      ? 'border-purple-500 bg-purple-50 text-purple-700'
                      : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <area.icon className="h-5 w-5 text-purple-600" />
                    <div>
                      <div className="font-medium">{area.name}</div>
                      <div className="text-sm text-gray-500">{area.description}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Generate Exercise Button */}
        <div className="text-center mb-6">
          <button
            onClick={generateExercise}
            disabled={isLoading}
            className="px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-lg font-medium"
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Generating Exercise...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <SparklesIcon className="h-5 w-5" />
                <span>Generate Confidence Exercise</span>
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Current Exercise */}
      {currentExercise && (
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">{currentExercise.title}</h2>
            <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
              {currentExercise.duration}
            </span>
          </div>
          
          <p className="text-gray-600 mb-6">{currentExercise.description}</p>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Steps:</h3>
            <ol className="space-y-2">
              {currentExercise.steps.map((step, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </span>
                  <span className="text-gray-700">{step}</span>
                </li>
              ))}
            </ol>
          </div>
          
          {currentExercise.tips && (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <p className="text-yellow-800">
                <strong>💡 Tip:</strong> {currentExercise.tips}
              </p>
            </div>
          )}
          
          <div className="flex space-x-4">
            <button
              onClick={() => completeExercise(currentExercise.id)}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
            >
              <CheckCircleIcon className="h-5 w-5 inline mr-2" />
              Complete Exercise
            </button>
            <button
              onClick={() => setCurrentExercise(null)}
              className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
            >
              <XCircleIcon className="h-5 w-5 inline mr-2" />
              Skip Exercise
            </button>
          </div>
        </div>
      )}

      {/* Completed Exercises History */}
      {completedExercises.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Exercise History</h2>
          <div className="space-y-3">
            {completedExercises.slice(-10).reverse().map((exercise) => (
              <div key={exercise.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-800">{exercise.title}</div>
                  <div className="text-sm text-gray-500">
                    {focusAreas.find(f => f.id === exercise.focusArea)?.name} • {exercise.points} points
                  </div>
                </div>
                <div className="text-sm text-gray-500">
                  {new Date(exercise.completedAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ConfidenceBuilder;
