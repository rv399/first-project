import React, { useState, useEffect } from 'react';
import { 
  ChatBubbleLeftRightIcon, 
  SparklesIcon, 
  GlobeAltIcon,
  HeartIcon,
  BookOpenIcon,
  CameraIcon,
  MusicalNoteIcon,
  PlaneIcon
} from '@heroicons/react/24/outline';

const ConversationStarter = ({ user }) => {
  const [starters, setStarters] = useState([]);
  const [selectedCulture, setSelectedCulture] = useState(user.culture || 'general');
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [selectedContext, setSelectedContext] = useState('first-meeting');
  const [isLoading, setIsLoading] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const cultures = [
    { id: 'general', name: 'General', flag: '🌍' },
    { id: 'western', name: 'Western', flag: '🇺🇸' },
    { id: 'eastern', name: 'Eastern', flag: '🇯🇵' },
    { id: 'middle-eastern', name: 'Middle Eastern', flag: '🇸🇦' },
    { id: 'latin', name: 'Latin American', flag: '🇲🇽' },
    { id: 'african', name: 'African', flag: '🇿🇦' },
    { id: 'indian', name: 'Indian', flag: '🇮🇳' },
    { id: 'chinese', name: 'Chinese', flag: '🇨🇳' }
  ];

  const interests = [
    { id: 'travel', name: 'Travel', icon: PlaneIcon, color: 'text-blue-600' },
    { id: 'music', name: 'Music', icon: MusicalNoteIcon, color: 'text-purple-600' },
    { id: 'food', name: 'Food & Cooking', icon: HeartIcon, color: 'text-red-600' },
    { id: 'books', name: 'Books & Reading', icon: BookOpenIcon, color: 'text-green-600' },
    { id: 'photography', name: 'Photography', icon: CameraIcon, color: 'text-yellow-600' },
    { id: 'sports', name: 'Sports & Fitness', icon: SparklesIcon, color: 'text-indigo-600' }
  ];

  const contexts = [
    { id: 'first-meeting', name: 'First Meeting', description: 'Breaking the ice' },
    { id: 'coffee-date', name: 'Coffee Date', description: 'Casual conversation' },
    { id: 'dinner-date', name: 'Dinner Date', description: 'Deeper discussion' },
    { id: 'activity-date', name: 'Activity Date', description: 'Shared experiences' },
    { id: 'online-chat', name: 'Online Chat', description: 'Digital connection' }
  ];

  useEffect(() => {
    // Load user preferences if available
    if (user.preferences?.interests) {
      setSelectedInterests(user.preferences.interests);
    }
  }, [user]);

  const toggleInterest = (interestId) => {
    setSelectedInterests(prev => 
      prev.includes(interestId)
        ? prev.filter(id => id !== interestId)
        : [...prev, interestId]
    );
  };

  const generateStarters = async () => {
    if (selectedInterests.length === 0) {
      alert('Please select at least one interest area');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/conversation-starters', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          culture: selectedCulture,
          interests: selectedInterests,
          context: selectedContext
        })
      });

      const data = await response.json();
      
      if (data.success) {
        // Parse the AI response into individual starters
        const parsedStarters = parseAIResponse(data.starters);
        setStarters(parsedStarters);
      }
    } catch (error) {
      console.error('Error generating starters:', error);
      // Fallback starters
      setStarters(generateFallbackStarters());
    } finally {
      setIsLoading(false);
    }
  };

  const parseAIResponse = (aiResponse) => {
    // Simple parsing - split by numbers or bullet points
    const lines = aiResponse.split(/\\n|\\r/);
    return lines
      .filter(line => line.trim().length > 10)
      .map((line, index) => ({
        id: index + 1,
        text: line.replace(/^\\d+\\.?\\s*/, '').trim(),
        category: selectedContext,
        culture: selectedCulture
      }));
  };

  const generateFallbackStarters = () => {
    const fallbackStarters = {
      'first-meeting': [
        "What's the most interesting place you've visited recently?",
        "If you could have dinner with anyone from history, who would it be?",
        "What's something you're passionate about that might surprise people?"
      ],
      'coffee-date': [
        "What's your coffee order and what does it say about you?",
        "What's the best book you've read this year?",
        "If you could travel anywhere tomorrow, where would you go?"
      ],
      'dinner-date': [
        "What's a skill you've always wanted to learn?",
        "What's your most memorable travel experience?",
        "What's something that always makes you laugh?"
      ]
    };

    return (fallbackStarters[selectedContext] || fallbackStarters['first-meeting'])
      .map((starter, index) => ({
        id: index + 1,
        text: starter,
        category: selectedContext,
        culture: selectedCulture
      }));
  };

  const toggleFavorite = (starterId) => {
    setFavorites(prev => 
      prev.includes(starterId)
        ? prev.filter(id => id !== starterId)
        : [...prev, starterId]
    );
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="text-center mb-6">
          <ChatBubbleLeftRightIcon className="h-12 w-12 text-purple-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-purple-900 mb-2">Conversation Starters</h1>
          <p className="text-gray-600">Generate culturally appropriate conversation starters for any dating situation</p>
        </div>

        {/* Culture Selection */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Select Cultural Context:</h3>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
            {cultures.map((culture) => (
              <button
                key={culture.id}
                onClick={() => setSelectedCulture(culture.id)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  selectedCulture === culture.id
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                }`}
              >
                <div className="text-2xl mb-1">{culture.flag}</div>
                <div className="text-xs font-medium">{culture.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Interest Selection */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Select Interest Areas:</h3>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {interests.map((interest) => (
              <button
                key={interest.id}
                onClick={() => toggleInterest(interest.id)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  selectedInterests.includes(interest.id)
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                }`}
              >
                <interest.icon className={`h-6 w-6 mx-auto mb-2 ${interest.color}`} />
                <div className="text-xs font-medium">{interest.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Context Selection */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Select Dating Context:</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {contexts.map((context) => (
              <button
                key={context.id}
                onClick={() => setSelectedContext(context.id)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  selectedContext === context.id
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                }`}
              >
                <div className="font-medium text-sm">{context.name}</div>
                <div className="text-xs text-gray-500 mt-1">{context.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <div className="text-center">
          <button
            onClick={generateStarters}
            disabled={isLoading || selectedInterests.length === 0}
            className="px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-lg font-medium"
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Generating...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <SparklesIcon className="h-5 w-5" />
                <span>Generate Starters</span>
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Generated Starters */}
      {starters.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Your Conversation Starters</h2>
            <div className="text-sm text-gray-500">
              {starters.length} starters for {contexts.find(c => c.id === selectedContext)?.name}
            </div>
          </div>

          <div className="space-y-4">
            {starters.map((starter) => (
              <div
                key={starter.id}
                className="border border-gray-200 rounded-lg p-4 hover:border-purple-300 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-gray-800 text-lg leading-relaxed">{starter.text}</p>
                    <div className="flex items-center space-x-4 mt-3 text-sm text-gray-500">
                      <span className="flex items-center">
                        <GlobeAltIcon className="h-4 w-4 mr-1" />
                        {cultures.find(c => c.id === starter.culture)?.name}
                      </span>
                      <span className="flex items-center">
                        <ChatBubbleLeftRightIcon className="h-4 w-4 mr-1" />
                        {contexts.find(c => c.id === starter.category)?.name}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={() => toggleFavorite(starter.id)}
                      className={`p-2 rounded-full transition-colors ${
                        favorites.includes(starter.id)
                          ? 'text-red-500 hover:text-red-600'
                          : 'text-gray-400 hover:text-red-500'
                      }`}
                    >
                      <HeartIcon className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => copyToClipboard(starter.text)}
                      className="p-2 text-gray-400 hover:text-purple-600 rounded-full transition-colors"
                      title="Copy to clipboard"
                    >
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Tips Section */}
          <div className="mt-8 p-4 bg-purple-50 rounded-lg">
            <h3 className="text-lg font-semibold text-purple-900 mb-2">💡 Pro Tips for Using These Starters:</h3>
            <ul className="text-purple-800 space-y-1 text-sm">
              <li>• Listen actively to their response and ask follow-up questions</li>
              <li>• Share your own thoughts and experiences to keep the conversation flowing</li>
              <li>• Be genuine and show interest in their perspective</li>
              <li>• Use these as starting points, not scripts</li>
              <li>• Adapt the language and tone to match the cultural context</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConversationStarter;
