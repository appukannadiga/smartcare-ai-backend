// backend/routes/sleep.js
const express = require('express');
const router = express.Router();
const { callAIService } = require('../services/aiService');

// Sleep analysis route
router.post('/', async (req, res) => {
  try {
    const { sleepHours, sleepQuality, bedtime, wakeTime } = req.body;

    if (sleepHours === undefined || sleepQuality === undefined || !bedtime || !wakeTime) {
      return res.status(400).json({ error: 'All fields are required: sleepHours, sleepQuality, bedtime, wakeTime' });
    }

    // Validate inputs
    if (typeof sleepHours !== 'number' || sleepHours < 1 || sleepHours > 16) {
      return res.status(400).json({ error: 'Sleep hours must be a number between 1 and 16' });
    }
    if (typeof sleepQuality !== 'number' || sleepQuality < 1 || sleepQuality > 10) {
      return res.status(400).json({ error: 'Sleep quality must be a number between 1 and 10' });
    }
    if (typeof bedtime !== 'string' || !/^\d{2}:\d{2}$/.test(bedtime)) {
      return res.status(400).json({ error: 'Bedtime must be in HH:MM format' });
    }
    if (typeof wakeTime !== 'string' || !/^\d{2}:\d{2}$/.test(wakeTime)) {
      return res.status(400).json({ error: 'Wake time must be in HH:MM format' });
    }

    // Calculate sleep score based on inputs
    let score = 0;
    
    // Hours of sleep (optimal is 7-9 hours)
    if (sleepHours >= 7 && sleepHours <= 9) {
      score += 3;
    } else if (sleepHours >= 6 || sleepHours <= 10) {
      score += 2;
    } else {
      score += 1;
    }
    
    // Quality rating
    score += Math.floor(sleepQuality / 3); // Convert 1-10 scale to 1-3 contribution
    
    // Regular schedule (less than 2 hours difference between bedtime/wake time)
    const bedtimeHour = parseInt(bedtime.split(':')[0]);
    const wakeHour = parseInt(wakeTime.split(':')[0]);
    const scheduleDiff = Math.abs(bedtimeHour - wakeHour);
    if (scheduleDiff <= 10 && scheduleDiff >= 6) { // reasonable sleep duration
      score += 1;
    }
    
    // Cap score at 10
    score = Math.min(score, 10);

    // Prepare the prompt for the AI
    const prompt = `Analyze this sleep data: ${sleepHours} hours of sleep with quality rating of ${sleepQuality}/10, 
    bedtime at ${bedtime}, wake time at ${wakeTime}. 
    The calculated sleep score is ${score}/10. 
    Provide general sleep hygiene recommendations and tips for improving sleep quality. 
    Do NOT provide specific medical advice for sleep disorders. 
    Focus on general wellness guidance for better sleep. 
    Provide your response in HTML format with appropriate formatting.

    Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.`;

    // Call the AI service
    const aiResponse = await callAIService(prompt);

    res.json({
      score: score,
      recommendations: aiResponse
    });
  } catch (error) {
    console.error('Error in sleep route:', error);
    res.status(500).json({ 
      error: 'Failed to analyze sleep data', 
      message: 'Please try again later' 
    });
  }
});

module.exports = router;