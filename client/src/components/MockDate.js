import React, { useState, useRef, useEffect } from 'react';
import { 
  MicrophoneIcon, 
  PaperAirplaneIcon, 
  PlayIcon, 
  PauseIcon,
  SpeakerWaveIcon
} from '@heroicons/react/24/outline';

const MockDate = ({ user }) => {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [scenario, setScenario] = useState('coffee-shop');
  const [aiPersona, setAiPersona] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const recognitionRef = useRef(null);
  const synthesisRef = useRef(window.speechSynthesis);

  const scenarios = [
    { id: 'coffee-shop', name: 'Coffee Shop Meetup', description: 'Casual first meeting over coffee' },
    { id: 'restaurant', name: 'Dinner Date', description: 'Evening restaurant date' },
    { id: 'park-walk', name: 'Park Walk', description: 'Outdoor walking date' },
    { id: 'museum', name: 'Museum Visit', description: 'Cultural and educational date' },
    { id: 'virtual', name: 'Virtual Date', description: 'Online video chat date' }
  ];

  const personas = [
    { id: 'emma', name: 'Emma', age: 28, interests: 'Art, Travel, Cooking', personality: 'Creative and adventurous' },
    { id: 'sarah', name: 'Sarah', age: 26, interests: 'Technology, Fitness, Reading', personality: 'Intellectual and active' },
    { id: 'maya', name: 'Maya', age: 29, interests: 'Music, Dance, Photography', personality: 'Artistic and energetic' },
    { id: 'lisa', name: 'Lisa', age: 27, interests: 'Science, Nature, Yoga', personality: 'Thoughtful and mindful' }
  ];

  useEffect(() => {
    // Initialize speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = user.language || 'en-US';

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        handleSendMessage(transcript);
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }

    // Start with a welcome message
    setMessages([
      {
        id: 1,
        text: `Hi ${user.username}! I'm your AI dating coach. I'll help you practice dating conversations. Choose a scenario and persona to get started!`,
        sender: 'coach',
        timestamp: new Date()
      }
    ]);
  }, [user]);

  const startListening = () => {
    if (recognitionRef.current) {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      setIsListening(false);
      recognitionRef.current.stop();
    }
  };

  const speakText = (text) => {
    if (synthesisRef.current) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = user.language || 'en-US';
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      
      synthesisRef.current.speak(utterance);
    }
  };

  const handleSendMessage = async (text) => {
    if (!text.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: text,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/mock-date', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          userProfile: {
            name: user.username,
            culture: user.culture,
            interests: user.preferences?.interests || []
          },
          dateScenario: scenario,
          language: user.language || 'en'
        })
      });

      const data = await response.json();
      
      if (data.success) {
        const aiMessage = {
          id: Date.now() + 1,
          text: data.response,
          sender: 'ai',
          timestamp: new Date()
        };
        
        setMessages(prev => [...prev, aiMessage]);
        
        // Auto-speak AI response
        speakText(data.response);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: 'Sorry, I encountered an error. Please try again.',
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleScenarioChange = (newScenario) => {
    setScenario(newScenario);
    setMessages([
      {
        id: Date.now(),
        text: `Great choice! You're now practicing a ${scenarios.find(s => s.id === newScenario)?.name.toLowerCase()} scenario. I'll adapt my responses accordingly.`,
        sender: 'coach',
        timestamp: new Date()
      }
    ]);
  };

  const handlePersonaChange = (personaId) => {
    const persona = personas.find(p => p.id === personaId);
    setAiPersona(personaId);
    setMessages([
      {
        id: Date.now(),
        text: `Perfect! I'll now act as ${persona.name}, a ${persona.age}-year-old who loves ${persona.interests}. ${persona.personality}. Let's start our date!`,
        sender: 'coach',
        timestamp: new Date()
      }
    ]);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h1 className="text-3xl font-bold text-purple-900 mb-4">AI Mock Date Practice</h1>
        <p className="text-gray-600 mb-6">Practice real dating conversations with our AI personas in various scenarios.</p>
        
        {/* Scenario Selection */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Choose Your Date Scenario:</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {scenarios.map((s) => (
              <button
                key={s.id}
                onClick={() => handleScenarioChange(s.id)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  scenario === s.id
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                }`}
              >
                <div className="font-medium text-sm">{s.name}</div>
                <div className="text-xs text-gray-500 mt-1">{s.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Persona Selection */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Choose Your Date Persona:</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {personas.map((p) => (
              <button
                key={p.id}
                onClick={() => handlePersonaChange(p.id)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  aiPersona === p.id
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                }`}
              >
                <div className="font-medium">{p.name}</div>
                <div className="text-sm text-gray-600">{p.age} years old</div>
                <div className="text-xs text-gray-500 mt-1">{p.interests}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chat Interface */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-purple-600 text-white p-4">
          <h2 className="text-xl font-semibold">
            {aiPersona ? `Date with ${personas.find(p => p.id === aiPersona)?.name}` : 'Choose a persona to start'}
          </h2>
          <p className="text-purple-100">
            {scenario ? scenarios.find(s => s.id === scenario)?.name : 'Choose a scenario'}
          </p>
        </div>

        {/* Messages */}
        <div className="h-96 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.sender === 'user'
                    ? 'bg-purple-600 text-white'
                    : message.sender === 'ai'
                    ? 'bg-gray-100 text-gray-800'
                    : 'bg-blue-100 text-blue-800'
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <p className="text-xs opacity-70 mt-1">
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg">
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-600"></div>
                  <span className="text-sm">AI is thinking...</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex space-x-3">
            <div className="flex-1 flex space-x-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
                placeholder="Type your message or use voice input..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                disabled={isLoading}
              />
              
              {/* Voice Input Button */}
              <button
                onClick={isListening ? stopListening : startListening}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  isListening
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'bg-purple-600 text-white hover:bg-purple-700'
                }`}
                disabled={isLoading}
              >
                <MicrophoneIcon className="h-5 w-5" />
              </button>
            </div>
            
            <button
              onClick={() => handleSendMessage(inputText)}
              disabled={!inputText.trim() || isLoading}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <PaperAirplaneIcon className="h-5 w-5" />
            </button>
          </div>
          
          <div className="mt-2 text-xs text-gray-500">
            {isListening && <span className="text-red-500">🎤 Listening... Speak now!</span>}
            {isSpeaking && <span className="text-purple-500">🔊 AI is speaking...</span>}
            {!isListening && !isSpeaking && <span>💡 Tip: Use voice input for a more natural experience</span>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MockDate;
