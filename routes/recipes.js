// backend/routes/recipes.js
const express = require('express');
const router = express.Router();
const { callAIService } = require('../services/aiService');

// Healthy recipes generator route
router.post('/', async (req, res) => {
  try {
    const { dietaryPreferences, cuisine, ingredients } = req.body;

    // Validate inputs
    if (dietaryPreferences && !Array.isArray(dietaryPreferences)) {
      return res.status(400).json({ error: 'Dietary preferences must be an array' });
    }
    if (cuisine && typeof cuisine !== 'string') {
      return res.status(400).json({ error: 'Cuisine must be a string' });
    }
    if (ingredients && typeof ingredients !== 'string') {
      return res.status(400).json({ error: 'Ingredients must be a string' });
    }

    // Prepare the prompt for the AI
    const prompt = `Generate 2-3 healthy recipes based on these preferences: 
    - Dietary preferences: ${dietaryPreferences ? dietaryPreferences.join(', ') : 'no specific preferences'}
    ${cuisine ? `- Cuisine type: ${cuisine}` : ''}
    ${ingredients ? `- Available ingredients: ${ingredients}` : ''}
    
    For each recipe, include: title, ingredients list, preparation steps, and nutritional benefits. 
    Focus on healthy, balanced meals that align with the dietary preferences. 
    Do NOT provide specific medical dietary advice or replace professional nutritional consultation. 
    Provide your response in HTML format with appropriate formatting.

    Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.`;

    // Call the AI service
    const aiResponse = await callAIService(prompt);

    res.json({
      recipes: aiResponse
    });
  } catch (error) {
    console.error('Error in recipes route:', error);
    res.status(500).json({ 
      error: 'Failed to generate recipes', 
      message: 'Please try again later' 
    });
  }
});

module.exports = router;