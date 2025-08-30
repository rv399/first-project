const express = require('express');
const router = express.Router();
const aiCoach = require('./ai-service');

// Mock date simulation
router.post('/mock-date', async (req, res) => {
  try {
    const { userProfile, scenario, language } = req.body;
    const response = await aiCoach.simulateMockDate(userProfile, scenario, language);
    res.json({ success: true, response });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Conversation starters
router.post('/conversation-starters', async (req, res) => {
  try {
    const { culture, interests, context } = req.body;
    const starters = await aiCoach.generateConversationStarter(culture, interests, context);
    res.json({ success: true, starters });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Rejection handling advice
router.post('/rejection-advice', async (req, res) => {
  try {
    const { culture, context } = req.body;
    const advice = await aiCoach.generateRejectionAdvice(culture, context);
    res.json({ success: true, advice });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Cultural guidance
router.post('/cultural-guidance', async (req, res) => {
  try {
    const { culture, topic } = req.body;
    const guidance = await aiCoach.getCulturalGuidance(culture, topic);
    res.json({ success: true, guidance });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Confidence building
router.post('/confidence-exercise', async (req, res) => {
  try {
    const { userLevel, focus } = req.body;
    const exercise = await aiCoach.generateConfidenceExercise(userLevel, focus);
    res.json({ success: true, exercise });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
