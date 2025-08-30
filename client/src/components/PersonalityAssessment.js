import React, { useState, useEffect } from 'react';
import { 
  UserIcon, 
  HeartIcon, 
  BrainIcon, 
  ChartBarIcon,
  CheckCircleIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

const PersonalityAssessment = ({ user }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isComplete, setIsComplete] = useState(false);
  const [personalityType, setPersonalityType] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const questions = [
    {
      id: 1,
      question: "How do you typically approach new social situations?",
      options: [
        { value: 'extrovert', text: "I dive right in and introduce myself to everyone", category: 'social-style' },
        { value: 'introvert', text: "I observe first and gradually warm up to people", category: 'social-style' },
        { value: 'ambivert', text: "It depends on my mood and the situation", category: 'social-style' }
      ]
    },
    {
      id: 2,
      question: "When making decisions about relationships, you tend to:",
      options: [
        { value: 'logical', text: "Analyze the pros and cons carefully", category: 'decision-making' },
        { value: 'emotional', text: "Follow your heart and gut feelings", category: 'decision-making' },
        { value: 'balanced', text: "Consider both logic and emotions equally", category: 'decision-making' }
      ]
    },
    {
      id: 3,
      question: "In dating, you prefer to:",
      options: [
        { value: 'traditional', text: "Follow traditional dating norms and expectations", category: 'dating-style' },
        { value: 'modern', text: "Embrace modern, flexible dating approaches", category: 'dating-style' },
        { value: 'hybrid', text: "Mix traditional and modern elements", category: 'dating-style' }
      ]
    },
    {
      id: 4,
      question: "How do you express affection?",
      options: [
        { value: 'physical', text: "Through physical touch and closeness", category: 'love-language' },
        { value: 'verbal', text: "Through words of affirmation and compliments", category: 'love-language' },
        { value: 'acts', text: "Through thoughtful actions and gestures", category: 'love-language' }
      ]
    },
    {
      id: 5,
      question: "When facing rejection, you typically:",
      options: [
        { value: 'resilient', text: "Bounce back quickly and learn from the experience", category: 'resilience' },
        { value: 'sensitive', text: "Take time to process and heal emotionally", category: 'resilience' },
        { value: 'analytical', text: "Analyze what went wrong to improve next time", category: 'resilience' }
      ]
    },
    {
      id: 6,
      question: "Your ideal date would be:",
      options: [
        { value: 'adventure', text: "An exciting outdoor activity or adventure", category: 'date-preference' },
        { value: 'intimate', text: "A quiet, intimate setting for deep conversation", category: 'date-preference' },
        { value: 'cultural', text: "A cultural event like a museum or concert", category: 'date-preference' }
      ]
    },
    {
      id: 7,
      question: "Communication in relationships is most important for:",
      options: [
        { value: 'clarity', text: "Being clear and direct about needs and feelings", category: 'communication' },
        { value: 'harmony', text: "Maintaining peace and avoiding conflict", category: 'communication' },
        { value: 'connection', text: "Building emotional intimacy and understanding", category: 'communication' }
      ]
    },
    {
      id: 8,
      question: "How do you handle stress in relationships?",
      options: [
        { value: 'supportive', text: "I provide emotional support and comfort", category: 'stress-response' },
        { value: 'problem-solver', text: "I focus on finding practical solutions", category: 'stress-response' },
        { value: 'space-giver', text: "I give space and time to process", category: 'stress-response' }
      ]
    }
  ];

  useEffect(() => {
    // Load previous assessment if available
    const saved = localStorage.getItem('personalityAssessment');
    if (saved) {
      const data = JSON.parse(saved);
      setAnswers(data.answers || {});
      setPersonalityType(data.personalityType);
      if (data.isComplete) {
        setIsComplete(true);
      }
    }
  }, []);

  const handleAnswer = (questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const completeAssessment = () => {
    if (Object.keys(answers).length === questions.length) {
      setIsLoading(true);
      
      // Analyze answers to determine personality type
      const analysis = analyzePersonality(answers);
      setPersonalityType(analysis);
      
      // Save results
      const results = {
        answers,
        personalityType: analysis,
        isComplete: true,
        completedAt: new Date().toISOString()
      };
      localStorage.setItem('personalityAssessment', JSON.stringify(results));
      
      setIsComplete(true);
      setIsLoading(false);
    }
  };

  const analyzePersonality = (userAnswers) => {
    const categories = {};
    
    // Count answers by category
    Object.values(userAnswers).forEach(answer => {
      const question = questions.find(q => q.options.some(opt => opt.value === answer));
      if (question) {
        const option = question.options.find(opt => opt.value === answer);
        if (option) {
          categories[option.category] = categories[option.category] || {};
          categories[option.category][answer] = (categories[option.category][answer] || 0) + 1;
        }
      }
    });

    // Determine dominant traits
    const dominantTraits = {};
    Object.keys(categories).forEach(category => {
      const maxCount = Math.max(...Object.values(categories[category]));
      const dominant = Object.keys(categories[category]).find(key => categories[category][key] === maxCount);
      dominantTraits[category] = dominant;
    });

    // Generate personality description
    return generatePersonalityDescription(dominantTraits);
  };

  const generatePersonalityDescription = (traits) => {
    const descriptions = {
      'social-style': {
        'extrovert': 'You are naturally outgoing and social, making it easy for you to connect with new people.',
        'introvert': 'You are thoughtful and selective about your social interactions, preferring deeper connections.',
        'ambivert': 'You are adaptable in social situations, balancing outgoing and reserved behaviors.'
      },
      'decision-making': {
        'logical': 'You make relationship decisions based on careful analysis and rational thinking.',
        'emotional': 'You trust your feelings and intuition when it comes to matters of the heart.',
        'balanced': 'You consider both logic and emotions when making relationship decisions.'
      },
      'dating-style': {
        'traditional': 'You value traditional dating customs and appreciate structured approaches to romance.',
        'modern': 'You embrace contemporary dating practices and flexible relationship dynamics.',
        'hybrid': 'You blend traditional values with modern dating approaches.'
      }
    };

    let description = "Based on your assessment, you are a ";
    
    if (traits['social-style'] === 'extrovert' && traits['decision-making'] === 'emotional') {
      description += "Passionate Connector - someone who naturally draws people in with your warmth and enthusiasm.";
    } else if (traits['social-style'] === 'introvert' && traits['decision-making'] === 'logical') {
      description += "Thoughtful Observer - someone who builds meaningful connections through careful consideration.";
    } else if (traits['dating-style'] === 'traditional' && traits['social-style'] === 'extrovert') {
      description += "Traditional Charmer - someone who excels at classic romance and social grace.";
    } else {
      description += "Balanced Individual - someone who adapts their approach based on the situation and person.";
    }

    return {
      type: 'Balanced Individual',
      description,
      traits,
      strengths: generateStrengths(traits),
      growthAreas: generateGrowthAreas(traits)
    };
  };

  const generateStrengths = (traits) => {
    const strengths = [];
    if (traits['social-style'] === 'extrovert') strengths.push('Natural social confidence');
    if (traits['social-style'] === 'introvert') strengths.push('Deep listening skills');
    if (traits['decision-making'] === 'logical') strengths.push('Clear communication');
    if (traits['decision-making'] === 'emotional') strengths.push('Emotional intelligence');
    if (traits['dating-style'] === 'traditional') strengths.push('Reliability and consistency');
    if (traits['dating-style'] === 'modern') strengths.push('Adaptability and openness');
    return strengths;
  };

  const generateGrowthAreas = (traits) => {
    const growthAreas = [];
    if (traits['social-style'] === 'extrovert') growthAreas.push('Practice active listening');
    if (traits['social-style'] === 'introvert') growthAreas.push('Step out of comfort zone gradually');
    if (traits['decision-making'] === 'logical') growthAreas.push('Connect with emotional aspects');
    if (traits['decision-making'] === 'emotional') growthAreas.push('Balance feelings with practical considerations');
    return growthAreas;
  };

  const resetAssessment = () => {
    setAnswers({});
    setCurrentQuestion(0);
    setIsComplete(false);
    setPersonalityType(null);
    localStorage.removeItem('personalityAssessment');
  };

  const progressPercentage = (Object.keys(answers).length / questions.length) * 100;

  if (isComplete && personalityType) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="text-center mb-6">
            <UserIcon className="h-16 w-16 text-purple-600 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-purple-900 mb-2">Your Personality Assessment Results</h1>
            <p className="text-gray-600">Understanding yourself is the first step to better relationships</p>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 mb-6">
            <h2 className="text-2xl font-bold text-purple-900 mb-4">{personalityType.type}</h2>
            <p className="text-gray-700 text-lg leading-relaxed">{personalityType.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-green-50 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-green-800 mb-3">Your Strengths</h3>
              <ul className="space-y-2">
                {personalityType.strengths.map((strength, index) => (
                  <li key={index} className="flex items-center text-green-700">
                    <CheckCircleIcon className="h-5 w-5 mr-2 text-green-600" />
                    {strength}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-blue-50 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-blue-800 mb-3">Growth Areas</h3>
              <ul className="space-y-2">
                {personalityType.growthAreas.map((area, index) => (
                  <li key={index} className="flex items-center text-blue-700">
                    <ArrowRightIcon className="h-5 w-5 mr-2 text-blue-600" />
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={resetAssessment}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
            >
              Retake Assessment
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="text-center mb-6">
          <UserIcon className="h-16 w-16 text-purple-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-purple-900 mb-2">Personality Assessment</h1>
          <p className="text-gray-600">Discover your dating personality and relationship style</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="text-sm text-gray-500">
              {Math.round(progressPercentage)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Current Question */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            {questions[currentQuestion].question}
          </h2>
          
          <div className="space-y-3">
            {questions[currentQuestion].options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleAnswer(questions[currentQuestion].id, option.value)}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                  answers[questions[currentQuestion].id] === option.value
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                }`}
              >
                {option.text}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={previousQuestion}
            disabled={currentQuestion === 0}
            className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
          >
            Previous
          </button>
          
          {currentQuestion === questions.length - 1 ? (
            <button
              onClick={completeAssessment}
              disabled={Object.keys(answers).length !== questions.length || isLoading}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              {isLoading ? 'Analyzing...' : 'Complete Assessment'}
            </button>
          ) : (
            <button
              onClick={nextQuestion}
              disabled={!answers[questions[currentQuestion].id]}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PersonalityAssessment;
