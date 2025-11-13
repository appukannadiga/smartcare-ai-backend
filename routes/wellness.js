// backend/routes/wellness.js
const express = require('express');
const router = express.Router();
const { callAIService } = require('../services/aiService');

// Emotional wellness companion route
router.post('/', async (req, res) => {
  try {
    const { stressor, mood } = req.body;

    if (!mood) {
      return res.status(400).json({ error: 'Mood is required' });
    }

    // Validate inputs
    if (stressor && typeof stressor !== 'string') {
      return res.status(400).json({ error: 'Stressor must be a string if provided' });
    }
    if (typeof mood !== 'string') {
      return res.status(400).json({ error: 'Mood must be a string' });
    }

    // Prepare the prompt for the AI
    const prompt = `Provide emotional wellness support for someone feeling ${mood}. 
    ${stressor ? `They mentioned these concerns: ${stressor}` : 'They did not specify particular concerns.'} 
    Offer general wellness guidance, coping strategies, and emotional support techniques. 
    Do NOT provide specific mental health treatment advice or replace professional mental health care. 
    Include general tips for stress management and emotional well-being. 
    Provide your response in HTML format with appropriate formatting.

    Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.`;

    // Call the AI service
    const aiResponse = await callAIService(prompt);

    // Prepare wellness tips prompt
    const tipsPrompt = `Provide 3-5 emotional wellness tips for someone feeling ${mood}. 
    Focus on general wellness guidance, healthy habits, and positive coping strategies. 
    Do NOT provide specific therapeutic interventions or replace professional mental health care. 
    Provide your response in HTML format with appropriate formatting.

    Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.`;

    // Call the AI service for tips
    const tipsResponse = await callAIService(tipsPrompt);

    res.json({
      support: aiResponse,
      tips: tipsResponse
    });
  } catch (error) {
    console.error('Error in wellness route:', error);
    res.status(500).json({ 
      error: 'Failed to provide wellness support', 
      message: 'Please try again later' 
    });
  }
});

module.exports = router;