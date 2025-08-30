import React, { useState, useEffect } from 'react';
import { 
  ShieldCheckIcon, 
  HeartIcon, 
  BrainIcon, 
  ChatBubbleLeftRightIcon,
  BookOpenIcon,
  PlayIcon,
  PauseIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

const RejectionHandling = ({ user }) => {
  const [selectedCulture, setSelectedCulture] = useState(user.culture || 'western');
  const [selectedContext, setSelectedContext] = useState('dating-app');
  const [advice, setAdvice] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [savedAdvice, setSavedAdvice] = useState([]);
  const [currentExercise, setCurrentExercise] = useState(null);
  const [exerciseProgress, setExerciseProgress] = useState(0);

  const cultures = [
    { id: 'western', name: 'Western', flag: '🇺🇸' },
    { id: 'eastern', name: 'Eastern', flag: '🇯��' },
    { id: 'middle-eastern', name: 'Middle Eastern', flag: '🇸🇦' },
    { id: 'latin', name: 'Latin American', flag: '🇲🇽' },
    { id: 'african', name: 'African', flag: '🇿🇦' },
    { id: 'indian', name: 'Indian', flag: '🇮🇳' },
    { id: 'chinese', name: 'Chinese', flag: '🇨🇳' }
  ];

  const contexts = [
    { id: 'dating-app', name: 'Dating App Rejection', description: 'No response or unmatching' },
    { id: 'first-date', name: 'First Date Rejection', description: 'No second date after meeting' },
    { id: 'relationship', name: 'Relationship Rejection', description: 'Breakup or ending' },
    { id: 'friend-zone', name: 'Friend Zone', description: 'Romantic interest not reciprocated' },
    { id: 'ghosting', name: 'Ghosting', description: 'Sudden disappearance' }
  ];

  const exercises = [
    {
      id: 'self-reflection',
      title: 'Self-Reflection Exercise',
      description: 'Process your feelings and learn from the experience',
      duration: '15 minutes',
      steps: [
        'Find a quiet, comfortable space',
        'Write down your feelings about the rejection',
        'Identify what you learned about yourself',
        'List positive aspects of the experience',
        'Plan one small step forward'
      ]
    },
    {
      id: 'confidence-boost',
      title: 'Confidence Boost Exercise',
      description: 'Build resilience and self-worth',
      duration: '10 minutes',
      steps: [
        'Stand in front of a mirror',
        'List 5 things you like about yourself',
        'Recall 3 past successes',
        'Practice positive self-talk',
        'Plan a self-care activity'
      ]
    },
    {
      id: 'perspective-shift',
      title: 'Perspective Shift Exercise',
      description: 'Reframe the rejection in a positive light',
      duration: '20 minutes',
      steps: [
        'Write the rejection story from your perspective',
        'Rewrite it from a neutral observer\'s view',
        'Identify what you can control',
        'Focus on growth opportunities',
        'Set new dating goals'
      ]
    }
  ];

  useEffect(() => {
    // Load saved advice from localStorage
    const saved = localStorage.getItem('savedRejectionAdvice');
    if (saved) {
      setSavedAdvice(JSON.parse(saved));
    }
  }, []);

  const getRejectionAdvice = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/rejection-advice', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          culture: selectedCulture,
          context: selectedContext
        })
      });

      const data = await response.json();
      
      if (data.success) {
        setAdvice(data.advice);
      }
    } catch (error) {
      console.error('Error getting rejection advice:', error);
      setAdvice(getFallbackAdvice());
    } finally {
      setIsLoading(false);
    }
  };

  const getFallbackAdvice = () => {
    const fallbackData = {
      'western': {
        'dating-app': 'Remember that dating apps are just tools - a rejection here doesn\'t define your worth. Focus on being authentic and patient.',
        'first-date': 'Not every first date leads to a second. This is normal and healthy. Focus on what you learned about yourself and what you want.',
        'relationship': 'Endings are painful but often necessary for growth. Allow yourself to grieve while remembering that you deserve mutual love and respect.'
      },
      'eastern': {
        'dating-app': 'In many Eastern cultures, dating apps are still new. Focus on traditional social connections and family introductions.',
        'first-date': 'Cultural expectations may differ. Be patient and understand that dating norms vary significantly across cultures.',
        'relationship': 'Family and cultural values play important roles. Consider how these factors influenced the relationship dynamics.'
      }
    };

    return fallbackData[selectedCulture]?.[selectedContext] || 
           'Rejection is a natural part of dating. Focus on self-care, learning, and moving forward with confidence.';
  };

  const saveAdvice = () => {
    if (!advice.trim()) return;
    
    const newAdvice = {
      id: Date.now(),
      culture: selectedCulture,
      context: selectedContext,
      content: advice,
      timestamp: new Date().toISOString()
    };
    
    const updated = [...savedAdvice, newAdvice];
    setSavedAdvice(updated);
    localStorage.setItem('savedRejectionAdvice', JSON.stringify(updated));
  };

  const startExercise = (exercise) => {
    setCurrentExercise(exercise);
    setExerciseProgress(0);
  };

  const completeExerciseStep = () => {
    if (currentExercise && exerciseProgress < currentExercise.steps.length - 1) {
      setExerciseProgress(exerciseProgress + 1);
    }
  };

  const finishExercise = () => {
    setCurrentExercise(null);
    setExerciseProgress(0);
    // You could add points or achievements here
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="text-center mb-6">
          <ShieldCheckIcon className="h-16 w-16 text-purple-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-purple-900 mb-2">Rejection Handling</h1>
          <p className="text-gray-600">Build resilience and learn healthy ways to cope with dating rejections</p>
        </div>

        {/* Configuration */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Culture Selection */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Cultural Context:</h3>
            <div className="space-y-2">
              {cultures.map((culture) => (
                <button
                  key={culture.id}
                  onClick={() => setSelectedCulture(culture.id)}
                  className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                    selectedCulture === culture.id
                      ? 'border-purple-500 bg-purple-50 text-purple-700'
                      : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">{culture.flag}</span>
                    <span className="font-medium">{culture.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Context Selection */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Rejection Type:</h3>
            <div className="space-y-2">
              {contexts.map((context) => (
                <button
                  key={context.id}
                  onClick={() => setSelectedContext(context.id)}
                  className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                    selectedContext === context.id
                      ? 'border-purple-500 bg-purple-50 text-purple-700'
                      : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                  }`}
                >
                  <div className="font-medium">{context.name}</div>
                  <div className="text-sm text-gray-500">{context.description}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Get Advice Button */}
        <div className="text-center mb-6">
          <button
            onClick={getRejectionAdvice}
            disabled={isLoading}
            className="px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-lg font-medium"
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Getting Advice...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <ShieldCheckIcon className="h-5 w-5" />
                <span>Get Rejection Advice</span>
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Generated Advice */}
      {advice && (
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              Advice for {cultures.find(c => c.id === selectedCulture)?.name} - {contexts.find(c => c.id === selectedContext)?.name}
            </h2>
            <button
              onClick={saveAdvice}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
            >
              Save Advice
            </button>
          </div>
          
          <div className="prose max-w-none">
            <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-400">
              <p className="text-gray-800 text-lg leading-relaxed whitespace-pre-wrap">{advice}</p>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
            <h4 className="font-semibold text-yellow-900 mb-2">💡 Key Takeaways:</h4>
            <ul className="text-yellow-800 text-sm space-y-1">
              <li>• Rejection is not a reflection of your worth</li>
              <li>• Every experience teaches you something valuable</li>
              <li>• Focus on what you can control and improve</li>
              <li>• Practice self-compassion and patience</li>
              <li>• Cultural context matters in dating dynamics</li>
            </ul>
          </div>
        </div>
      )}

      {/* Resilience Building Exercises */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="text-center mb-6">
          <BrainIcon className="h-12 w-12 text-purple-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900">Resilience Building Exercises</h2>
          <p className="text-gray-600">Practice these exercises to strengthen your emotional resilience</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {exercises.map((exercise) => (
            <div key={exercise.id} className="border border-gray-200 rounded-lg p-4 hover:border-purple-300 transition-colors">
              <h3 className="font-semibold text-gray-800 mb-2">{exercise.title}</h3>
              <p className="text-gray-600 text-sm mb-3">{exercise.description}</p>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-gray-500">{exercise.duration}</span>
                <span className="text-xs text-purple-600">{exercise.steps.length} steps</span>
              </div>
              <button
                onClick={() => startExercise(exercise)}
                className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium"
              >
                Start Exercise
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Current Exercise */}
      {currentExercise && (
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">{currentExercise.title}</h2>
            <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
              Step {exerciseProgress + 1} of {currentExercise.steps.length}
            </span>
          </div>
          
          <p className="text-gray-600 mb-6">{currentExercise.description}</p>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Current Step:</h3>
            <div className="bg-purple-50 rounded-lg p-4">
              <p className="text-purple-800 font-medium">
                {currentExercise.steps[exerciseProgress]}
              </p>
            </div>
          </div>
          
          <div className="flex space-x-4">
            {exerciseProgress < currentExercise.steps.length - 1 ? (
              <button
                onClick={completeExerciseStep}
                className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
              >
                Next Step
              </button>
            ) : (
              <button
                onClick={finishExercise}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                <CheckCircleIcon className="h-5 w-5 inline mr-2" />
                Complete Exercise
              </button>
            )}
            <button
              onClick={() => setCurrentExercise(null)}
              className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Saved Advice */}
      {savedAdvice.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Saved Rejection Advice</h2>
          <div className="space-y-4">
            {savedAdvice.map((item) => (
              <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-sm font-medium text-purple-600">
                    {cultures.find(c => c.id === item.culture)?.name}
                  </span>
                  <span className="text-sm text-gray-500">•</span>
                  <span className="text-sm font-medium text-gray-700">
                    {contexts.find(c => c.id === item.context)?.name}
                  </span>
                </div>
                <p className="text-gray-800 text-sm leading-relaxed line-clamp-3">
                  {item.content}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Saved on {new Date(item.timestamp).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RejectionHandling;
