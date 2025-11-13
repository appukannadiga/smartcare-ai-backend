// backend/routes/emergency.js
const express = require('express');
const router = express.Router();
const { callAIService } = require('../services/aiService');

// Emergency red-flag checker route
router.post('/', async (req, res) => {
  try {
    const { symptoms } = req.body;

    if (!symptoms) {
      return res.status(400).json({ error: 'Symptoms are required' });
    }

    // Validate input
    if (typeof symptoms !== 'string') {
      return res.status(400).json({ error: 'Symptoms must be a string' });
    }

    // Check for emergency keywords
    const emergencyKeywords = [
      'chest pain', 'severe chest pain', 'difficulty breathing', 'severe bleeding', 
      'unconscious', 'seizure', 'stroke', 'heart attack', 'severe allergic reaction',
      'severe headache', 'sudden weakness', 'difficulty speaking', 'poisoning',
      'severe burn', 'major trauma', 'severe abdominal pain', 'severe dehydration'
    ];
    
    const isEmergency = emergencyKeywords.some(keyword => 
      symptoms.toLowerCase().includes(keyword.toLowerCase())
    );

    // Prepare the prompt for the AI
    let prompt = `Assess these symptoms for potential emergency warning signs: ${symptoms}. 
    Identify any red flags that might indicate a serious condition requiring immediate medical attention. 
    If emergency symptoms are detected, emphasize the need for immediate care. 
    If symptoms don't appear to be emergency-level, still recommend consulting a healthcare professional if symptoms persist or worsen. 
    Do NOT provide specific medical diagnosis or replace professional medical evaluation. 
    Provide your response in HTML format with appropriate formatting.`;
    
    if (isEmergency) {
      prompt += ` CRITICAL: The symptom pattern includes potential emergency indicators. Advise to call emergency services or go to the nearest emergency room immediately.`;
    } else {
      prompt += ` NOTE: While these symptoms may not indicate an immediate emergency, persistent or worsening symptoms warrant evaluation by a healthcare professional.`;
    }

    prompt += `
    Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.`;

    // Call the AI service
    const aiResponse = await callAIService(prompt);

    res.json({
      emergency: isEmergency,
      warning: isEmergency 
        ? 'CRITICAL: These symptoms may indicate a serious condition. Call emergency services immediately or go to the nearest emergency room.' 
        : 'These symptoms do not appear to indicate an immediate emergency, but persistent or worsening symptoms warrant professional evaluation.',
      details: aiResponse
    });
  } catch (error) {
    console.error('Error in emergency route:', error);
    res.status(500).json({ 
      error: 'Failed to assess emergency symptoms', 
      message: 'Please try again later' 
    });
  }
});

module.exports = router;