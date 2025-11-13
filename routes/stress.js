// backend/routes/stress.js
const express = require('express');
const router = express.Router();
const { callAIService } = require('../services/aiService');

// Stress analyzer route
router.post('/', async (req, res) => {
  try {
    const { answers } = req.body;

    if (!answers) {
      return res.status(400).json({ error: 'Answers are required' });
    }

    // Validate answers object
    const requiredQuestions = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10'];
    for (const q of requiredQuestions) {
      if (answers[q] === undefined || typeof answers[q] !== 'number' || answers[q] < 0 || answers[q] > 4) {
        return res.status(400).json({ error: `Question ${q} must be a number between 0 and 4` });
      }
    }

    // Calculate total stress score
    const totalScore = Object.values(answers).reduce((sum, val) => sum + val, 0);

    // Determine stress level
    let level;
    if (totalScore <= 10) {
      level = 'Low Stress';
    } else if (totalScore <= 20) {
      level = 'Moderate Stress';
    } else if (totalScore <= 30) {
      level = 'High Stress';
    } else {
      level = 'Very High Stress';
    }

    // Prepare the prompt for the AI
    const prompt = `Analyze these stress assessment results: 
    Stress score: ${totalScore}/40 (Level: ${level}).
    Based on the Perceived Stress Scale (PSS) scoring, provide general wellness recommendations for managing stress. 
    Include stress management techniques, relaxation exercises, and lifestyle tips. 
    Do NOT provide specific medical advice for stress-related health conditions. 
    Emphasize that this is general wellness guidance and users should consult healthcare professionals for medical concerns. 
    Provide your response in HTML format with appropriate formatting.

    Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.`;

    // Call the AI service
    const aiResponse = await callAIService(prompt);

    res.json({
      score: totalScore,
      level: level,
      recommendations: aiResponse
    });
  } catch (error) {
    console.error('Error in stress route:', error);
    res.status(500).json({ 
      error: 'Failed to analyze stress levels', 
      message: 'Please try again later' 
    });
  }
});

module.exports = router;