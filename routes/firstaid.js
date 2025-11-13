// backend/routes/firstaid.js
const express = require('express');
const router = express.Router();
const { callAIService } = require('../services/aiService');

// First-aid guide route
router.post('/', async (req, res) => {
  try {
    const { condition } = req.body;

    if (!condition) {
      return res.status(400).json({ error: 'Condition is required' });
    }

    // Validate input
    if (typeof condition !== 'string' || condition.trim().length === 0) {
      return res.status(400).json({ error: 'Condition must be a non-empty string' });
    }

    // Check if the condition might be an emergency
    const emergencyKeywords = [
      'chest pain', 'difficulty breathing', 'severe bleeding', 
      'severe allergic reaction', 'stroke', 'heart attack', 
      'severe burn', 'head injury', 'seizure', 'unconscious', 'poisoning'
    ];
    
    const isEmergency = emergencyKeywords.some(keyword => 
      condition.toLowerCase().includes(keyword.toLowerCase())
    );

    // Prepare the prompt for the AI
    let prompt = `Provide basic first-aid information for: ${condition}. 
    Include immediate steps to take, precautions, and when to seek medical attention. 
    Do NOT provide specific medical treatment advice or replace professional medical care. 
    Focus on general wellness guidance for basic first-aid. 
    Provide your response in HTML format with appropriate formatting.`;
    
    if (isEmergency) {
      prompt += ` IMPORTANT: This condition may require immediate medical attention. Advise to call emergency services if symptoms are severe.`;
    }

    prompt += `
    Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.`;

    // Call the AI service
    const aiResponse = await callAIService(prompt);

    res.json({
      information: aiResponse,
      isEmergency: isEmergency
    });
  } catch (error) {
    console.error('Error in firstaid route:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve first-aid information', 
      message: 'Please try again later' 
    });
  }
});

module.exports = router;