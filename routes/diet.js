// backend/routes/diet.js
const express = require('express');
const router = express.Router();
const { callAIService } = require('../services/aiService');

// Diet planner route
router.post('/', async (req, res) => {
  try {
    const { age, weight, height, goal } = req.body;

    if (!age || !weight || !height || !goal) {
      return res.status(400).json({ error: 'All fields are required: age, weight, height, goal' });
    }

    // Validate inputs
    if (typeof age !== 'number' || age < 1 || age > 120) {
      return res.status(400).json({ error: 'Age must be a number between 1 and 120' });
    }
    if (typeof weight !== 'number' || weight < 1 || weight > 500) {
      return res.status(400).json({ error: 'Weight must be a number between 1 and 500' });
    }
    if (typeof height !== 'number' || height < 50 || height > 300) {
      return res.status(400).json({ error: 'Height must be a number between 50 and 300' });
    }
    if (!['lose', 'maintain', 'gain'].includes(goal)) {
      return res.status(400).json({ error: 'Goal must be "lose", "maintain", or "gain"' });
    }

    // Prepare the prompt for the AI
    const prompt = `Create a personalized diet plan for a ${age}-year-old person who weighs ${weight}kg and is ${height}cm tall with a goal to ${goal} weight. 
    Provide general dietary recommendations, meal ideas, and nutritional guidelines. 
    Focus on balanced nutrition and healthy eating habits. 
    Do NOT provide specific medical advice for health conditions. 
    Emphasize that this is general wellness guidance and users should consult healthcare professionals for medical concerns. 
    Provide your response in HTML format with appropriate formatting.

    Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.`;

    // Call the AI service
    const aiResponse = await callAIService(prompt);

    res.json({
      plan: aiResponse
    });
  } catch (error) {
    console.error('Error in diet route:', error);
    res.status(500).json({ 
      error: 'Failed to generate diet plan', 
      message: 'Please try again later' 
    });
  }
});

module.exports = router;