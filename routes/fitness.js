// backend/routes/fitness.js
const express = require('express');
const router = express.Router();
const { callAIService } = require('../services/aiService');

// Fitness plan generator route
router.post('/', async (req, res) => {
  try {
    const { fitnessLevel, goal, age } = req.body;

    if (!fitnessLevel || !goal || !age) {
      return res.status(400).json({ error: 'All fields are required: fitnessLevel, goal, age' });
    }

    // Validate inputs
    if (!['beginner', 'intermediate', 'advanced'].includes(fitnessLevel)) {
      return res.status(400).json({ error: 'Fitness level must be "beginner", "intermediate", or "advanced"' });
    }
    if (!['lose_weight', 'build_muscle', 'improve_endurance', 'general_fitness'].includes(goal)) {
      return res.status(400).json({ error: 'Goal must be "lose_weight", "build_muscle", "improve_endurance", or "general_fitness"' });
    }
    if (typeof age !== 'number' || age < 1 || age > 120) {
      return res.status(400).json({ error: 'Age must be a number between 1 and 120' });
    }

    // Prepare the prompt for the AI
    const prompt = `Create a personalized fitness plan for a ${age}-year-old individual at ${fitnessLevel} fitness level with a goal to ${goal.replace('_', ' ')}. 
    Include exercise recommendations, workout frequency, and general fitness tips. 
    Focus on safe and effective exercises appropriate for their level. 
    Do NOT provide specific medical advice for health conditions. 
    Emphasize the importance of consulting with healthcare professionals before starting any new fitness program, especially if they have health concerns. 
    Provide your response in HTML format with appropriate formatting.

    Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.`;

    // Call the AI service
    const aiResponse = await callAIService(prompt);

    res.json({
      plan: aiResponse
    });
  } catch (error) {
    console.error('Error in fitness route:', error);
    res.status(500).json({ 
      error: 'Failed to generate fitness plan', 
      message: 'Please try again later' 
    });
  }
});

module.exports = router;