// backend/routes/chat.js
const express = require('express');
const router = express.Router();
const { callAIService } = require('../services/aiService');

// AI Chatbot health assistant route
router.post('/', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Validate input
    if (typeof message !== 'string' || message.trim().length === 0) {
      return res.status(400).json({ error: 'Message must be a non-empty string' });
    }

    // Prepare the prompt for the AI
    const prompt = `As a health and wellness assistant, respond to this message: "${message}". 
    Provide general wellness guidance and information. 
    Do NOT provide medical diagnoses, specific medical advice, or replace professional healthcare consultation. 
    If the user mentions symptoms that could indicate serious conditions, gently encourage them to seek professional medical attention. 
    Keep the response friendly and informative.
    Provide your response in plain text format.

    Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.`;

    // Call the AI service
    const aiResponse = await callAIService(prompt);

    res.json({
      response: aiResponse
    });
  } catch (error) {
    console.error('Error in chat route:', error);
    res.status(500).json({ 
      error: 'Failed to process chat message', 
      message: 'Please try again later' 
    });
  }
});

module.exports = router;