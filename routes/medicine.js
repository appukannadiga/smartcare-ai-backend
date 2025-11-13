// backend/routes/medicine.js
const express = require('express');
const router = express.Router();
const { callAIService } = require('../services/aiService');

// Medicine information route
router.post('/', async (req, res) => {
  try {
    const { medicine } = req.body;

    if (!medicine) {
      return res.status(400).json({ error: 'Medicine name is required' });
    }

    // Validate input
    if (typeof medicine !== 'string' || medicine.trim().length === 0) {
      return res.status(400).json({ error: 'Medicine name must be a non-empty string' });
    }

    // Prepare the prompt for the AI
    const prompt = `Provide general information about ${medicine}. 
    Include what it's commonly used for, typical usage, and important considerations. 
    Do NOT provide specific dosing instructions or medical advice. 
    Focus on general wellness information and emphasize that users should consult healthcare professionals for specific medical needs. 
    Provide your response in HTML format with appropriate formatting.

    Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.`;

    // Call the AI service
    const aiResponse = await callAIService(prompt);

    res.json({
      info: aiResponse
    });
  } catch (error) {
    console.error('Error in medicine route:', error);
    res.status(500).json({ 
      error: 'Failed to get medicine information', 
      message: 'Please try again later' 
    });
  }
});

module.exports = router;