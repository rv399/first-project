const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

class AIDatingCoach {
  constructor() {
    this.conversationContexts = new Map();
    this.culturalProfiles = new Map();
  }

  // Generate conversation starters based on cultural context
  async generateConversationStarter(culture, interests, context) {
    try {
      const prompt = `Generate 3 culturally appropriate conversation starters for ${culture} dating culture. 
      Interests: ${interests}
      Context: ${context}
      Make them respectful, engaging, and culturally sensitive.`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 200,
        temperature: 0.8,
      });

      return completion.choices[0].message.content;
    } catch (error) {
      console.error('Error generating conversation starter:', error);
      return 'How about we start with something simple? What brings you joy?';
    }
  }

  // Simulate AI mock date conversation
  async simulateMockDate(userProfile, dateScenario, language = 'en') {
    try {
      const prompt = `You are an AI dating coach simulating a ${dateScenario} scenario. 
      User profile: ${JSON.stringify(userProfile)}
      Language: ${language}
      
      Respond as if you're on a date, keeping responses natural and helpful for practice.`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 150,
        temperature: 0.7,
      });

      return completion.choices[0].message.content;
    } catch (error) {
      console.error('Error in mock date simulation:', error);
      return 'I\'d love to hear more about you! What\'s your story?';
    }
  }

  // Generate rejection handling advice
  async generateRejectionAdvice(culture, context) {
    try {
      const prompt = `Provide healthy rejection handling advice for ${culture} culture. 
      Context: ${context}
      Focus on resilience, self-worth, and healthy coping mechanisms.`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 250,
        temperature: 0.6,
      });

      return completion.choices[0].message.content;
    } catch (error) {
      console.error('Error generating rejection advice:', error);
      return 'Remember, rejection is not a reflection of your worth. Focus on self-care and growth.';
    }
  }

  // Cultural dating guidance
  async getCulturalGuidance(culture, topic) {
    try {
      const prompt = `Provide dating advice for ${culture} culture regarding ${topic}. 
      Include cultural norms, family dynamics, and modern vs traditional expectations.`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 300,
        temperature: 0.5,
      });

      return completion.choices[0].message.content;
    } catch (error) {
      console.error('Error getting cultural guidance:', error);
      return 'Cultural dating norms vary widely. Focus on mutual respect and understanding.';
    }
  }

  // Confidence building exercises
  async generateConfidenceExercise(userLevel, focus) {
    try {
      const prompt = `Create a confidence-building exercise for dating. 
      User level: ${userLevel}
      Focus area: ${focus}
      Make it practical and achievable.`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 200,
        temperature: 0.7,
      });

      return completion.choices[0].message.content;
    } catch (error) {
      console.error('Error generating confidence exercise:', error);
      return 'Practice positive self-talk daily. List 3 things you appreciate about yourself.';
    }
  }
}

module.exports = new AIDatingCoach();
