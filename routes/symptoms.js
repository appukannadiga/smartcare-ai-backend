// backend/routes/symptoms.js
const express = require('express');
const router = express.Router();
const { callAIService } = require('../services/aiService');

// Symptom checker route
router.post('/', async (req, res) => {
  try {
    const { symptoms } = req.body;

    if (!symptoms) {
      return res.status(400).json({ error: 'Symptoms are required' });
    }

    // Validate input
    if (typeof symptoms !== 'string' || symptoms.trim().length === 0) {
      return res.status(400).json({ error: 'Symptoms must be a non-empty string' });
    }

    // Prepare the prompt for the AI
    const prompt = `As a general wellness assistant, provide non-medical guidance based on these symptoms: ${symptoms}. 
    Give general self-care suggestions and recommend when someone should see a healthcare professional. 
    Do not diagnose any conditions. 
    Keep the response concise and focus on wellness tips and when to seek professional care.
    Provide your response in HTML format with appropriate formatting.

    Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.`;

    // Call the AI service
    const aiResponse = await callAIService(prompt);

    res.json({
      analysis: aiResponse
    });
  } catch (error) {
    console.error('Error in symptoms route:', error);
    res.status(500).json({ 
      error: 'Failed to analyze symptoms', 
      message: 'Please try again later' 
    });
  }
});

module.exports = router;