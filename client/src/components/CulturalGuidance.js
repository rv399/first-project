import React, { useState, useEffect } from 'react';
import { 
  GlobeAltIcon, 
  UsersIcon, 
  HeartIcon, 
  ShieldCheckIcon,
  InformationCircleIcon,
  BookOpenIcon,
  ChatBubbleLeftRightIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

const CulturalGuidance = ({ user }) => {
  const [selectedCulture, setSelectedCulture] = useState(user.culture || 'western');
  const [selectedTopic, setSelectedTopic] = useState('dating-norms');
  const [guidance, setGuidance] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  [isLoading, setIsLoading] = useState(false);
  const [savedGuidance, setSavedGuidance] = useState([]);

  const cultures = [
    { 
      id: 'western', 
      name: 'Western', 
      flag: '🇺🇸', 
      description: 'Individualistic, direct communication',
      regions: ['North America', 'Europe', 'Australia']
    },
    { 
      id: 'eastern', 
      name: 'Eastern', 
      flag: '🇯🇵', 
      description: 'Harmony-focused, indirect communication',
      regions: ['Japan', 'Korea', 'China', 'Southeast Asia']
    },
    { 
      id: 'middle-eastern', 
      name: 'Middle Eastern', 
      flag: '🇸🇦', 
      description: 'Family-oriented, traditional values',
      regions: ['Saudi Arabia', 'UAE', 'Egypt', 'Turkey']
    },
    { 
      id: 'latin', 
      name: 'Latin American', 
      flag: '🇲🇽', 
      description: 'Warm, expressive, family-centered',
      regions: ['Mexico', 'Brazil', 'Argentina', 'Colombia']
    },
    { 
      id: 'african', 
      name: 'African', 
      flag: '🇿🇦', 
      description: 'Community-focused, diverse traditions',
      regions: ['South Africa', 'Nigeria', 'Kenya', 'Ghana']
    },
    { 
      id: 'indian', 
      name: 'Indian', 
      flag: '🇮🇳', 
      description: 'Family values, arranged marriage traditions',
      regions: ['India', 'Pakistan', 'Bangladesh', 'Sri Lanka']
    },
    { 
      id: 'chinese', 
      name: 'Chinese', 
      flag: '🇨🇳', 
      description: 'Confucian values, family harmony',
      regions: ['China', 'Hong Kong', 'Taiwan', 'Singapore']
    }
  ];

  const topics = [
    { 
      id: 'dating-norms', 
      name: 'Dating Norms', 
      icon: HeartIcon,
      description: 'Understanding dating expectations and behaviors'
    },
    { 
      id: 'family-dynamics', 
      name: 'Family Dynamics', 
      icon: UsersIcon,
      description: 'Managing family expectations and involvement'
    },
    { 
      id: 'communication-styles', 
      name: 'Communication Styles', 
      icon: ChatBubbleLeftRightIcon,
      description: 'How to communicate effectively across cultures'
    },
    { 
      id: 'traditional-vs-modern', 
      name: 'Traditional vs Modern', 
      icon: BookOpenIcon,
      description: 'Balancing traditional values with modern dating'
    },
    { 
      id: 'cultural-sensitivity', 
      name: 'Cultural Sensitivity', 
      icon: ShieldCheckIcon,
      description: 'Avoiding cultural misunderstandings'
    }
  ];

  useEffect(() => {
    // Load saved guidance from localStorage
    const saved = localStorage.getItem('savedCulturalGuidance');
    if (saved) {
      setSavedGuidance(JSON.parse(saved));
    }
  }, []);

  const getCulturalGuidance = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/cultural-guidance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          culture: selectedCulture,
          topic: selectedTopic
        })
      });

      const data = await response.json();
      
      if (data.success) {
        setGuidance(data.guidance);
      }
    } catch (error) {
      console.error('Error getting cultural guidance:', error);
      setGuidance(getFallbackGuidance());
    } finally {
      setIsLoading(false);
    }
  };

  const getFallbackGuidance = () => {
    const fallbackData = {
      'western': {
        'dating-norms': 'Western dating typically involves direct communication, individual choice, and casual dating before commitment. It\'s common to date multiple people and be explicit about intentions.',
        'family-dynamics': 'Family involvement varies but is generally less formal than in traditional cultures. Parents may meet partners after dating for some time.',
        'communication-styles': 'Direct and honest communication is valued. Expressing feelings and intentions clearly is expected.',
        'traditional-vs-modern': 'Modern Western dating emphasizes equality, consent, and personal choice while respecting individual boundaries.'
      },
      'eastern': {
        'dating-norms': 'Eastern dating often involves more formal approaches, group activities, and gradual progression toward serious relationships.',
        'family-dynamics': 'Family approval is often important, and introductions may happen earlier in the relationship.',
        'communication-styles': 'Indirect communication is common, with emphasis on harmony and avoiding conflict.',
        'traditional-vs-modern': 'Balancing traditional family expectations with modern dating preferences requires sensitivity and patience.'
      }
    };

    return fallbackData[selectedCulture]?.[selectedTopic] || 
           'Cultural guidance for this combination is being developed. Focus on mutual respect and open communication.';
  };

  const saveGuidance = () => {
    if (!guidance.trim()) return;
    
    const newGuidance = {
      id: Date.now(),
      culture: selectedCulture,
      topic: selectedTopic,
      content: guidance,
      timestamp: new Date().toISOString()
    };
    
    const updated = [...savedGuidance, newGuidance];
    setSavedGuidance(updated);
    localStorage.setItem('savedCulturalGuidance', JSON.stringify(updated));
  };

  const removeSavedGuidance = (id) => {
    const updated = savedGuidance.filter(g => g.id !== id);
    setSavedGuidance(updated);
    localStorage.setItem('savedCulturalGuidance', JSON.stringify(updated));
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="text-center mb-6">
          <GlobeAltIcon className="h-12 w-12 text-purple-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-purple-900 mb-2">Cultural Dating Guidance</h1>
          <p className="text-gray-600">Navigate dating across different cultures with confidence and sensitivity</p>
        </div>

        {/* Culture Selection */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Select Cultural Background:</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {cultures.map((culture) => (
              <button
                key={culture.id}
                onClick={() => setSelectedCulture(culture.id)}
                className={`p-4 rounded-lg border-2 transition-all text-center ${
                  selectedCulture === culture.id
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                }`}
              >
                <div className="text-3xl mb-2">{culture.flag}</div>
                <div className="font-medium text-sm">{culture.name}</div>
                <div className="text-xs text-gray-500 mt-1">{culture.description}</div>
                <div className="text-xs text-gray-400 mt-2">
                  {culture.regions.slice(0, 2).join(', ')}
                  {culture.regions.length > 2 && '...'}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Topic Selection */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Select Topic:</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {topics.map((topic) => (
              <button
                key={topic.id}
                onClick={() => setSelectedTopic(topic.id)}
                className={`p-4 rounded-lg border-2 transition-all text-center ${
                  selectedTopic === topic.id
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                }`}
              >
                <topic.icon className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                <div className="font-medium">{topic.name}</div>
                <div className="text-xs text-gray-500 mt-1">{topic.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Get Guidance Button */}
        <div className="text-center mb-6">
          <button
            onClick={getCulturalGuidance}
            disabled={isLoading}
            className="px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-lg font-medium"
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Getting Guidance...</span>
              </span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <GlobeAltIcon className="h-5 w-5" />
                <span>Get Cultural Guidance</span>
              </div>
            )}
          </button>
        </div>

        {/* Current Culture Info */}
        <div className="bg-purple-50 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <InformationCircleIcon className="h-6 w-6 text-purple-600" />
            <div>
              <h4 className="font-semibold text-purple-900">
                {cultures.find(c => c.id === selectedCulture)?.name} Dating Culture
              </h4>
              <p className="text-purple-700 text-sm">
                {cultures.find(c => c.id === selectedCulture)?.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Generated Guidance */}
      {guidance && (
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              Guidance for {cultures.find(c => c.id === selectedCulture)?.name} - {topics.find(t => t.id === selectedTopic)?.name}
            </h2>
            <button
              onClick={saveGuidance}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
            >
              Save Guidance
            </button>
          </div>
          
          <div className="prose max-w-none">
            <div className="bg-gray-50 rounded-lg p-6">
              <p className="text-gray-800 text-lg leading-relaxed whitespace-pre-wrap">{guidance}</p>
            </div>
          </div>

          {/* Cultural Tips */}
          <div className="mt-6 p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
            <div className="flex items-start space-x-3">
              <ExclamationTriangleIcon className="h-6 w-6 text-yellow-600 mt-1" />
              <div>
                <h4 className="font-semibold text-yellow-900">Cultural Sensitivity Reminder</h4>
                <p className="text-yellow-800 text-sm mt-1">
                  Remember that cultural guidance provides general insights. Individual experiences may vary, 
                  and it's always best to communicate openly with your partner about their specific preferences 
                  and cultural background.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Saved Guidance */}
      {savedGuidance.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Saved Cultural Guidance</h2>
          <div className="space-y-4">
            {savedGuidance.map((item) => (
              <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-sm font-medium text-purple-600">
                        {cultures.find(c => c.id === item.culture)?.name}
                      </span>
                      <span className="text-sm text-gray-500">•</span>
                      <span className="text-sm font-medium text-gray-700">
                        {topics.find(t => t.id === item.topic)?.name}
                      </span>
                    </div>
                    <p className="text-gray-800 text-sm leading-relaxed line-clamp-3">
                      {item.content}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      Saved on {new Date(item.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                  <button
                    onClick={() => removeSavedGuidance(item.id)}
                    className="ml-4 p-2 text-red-400 hover:text-red-600 rounded-full transition-colors"
                    title="Remove from saved"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CulturalGuidance;
