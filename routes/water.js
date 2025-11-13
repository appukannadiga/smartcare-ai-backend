// backend/routes/water.js
const express = require('express');
const router = express.Router();
const { callAIService } = require('../services/aiService');

// Water intake calculator route
router.post('/', async (req, res) => {
  try {
    const { weight, activityLevel, climate } = req.body;

    if (weight === undefined || !activityLevel || !climate) {
      return res.status(400).json({ error: 'Weight, activity level, and climate are required' });
    }

    // Validate inputs
    if (typeof weight !== 'number' || weight < 1 || weight > 300) {
      return res.status(400).json({ error: 'Weight must be a number between 1 and 300' });
    }
    const validActivityLevels = ['sedentary', 'light', 'moderate', 'active', 'very_active'];
    if (!validActivityLevels.includes(activityLevel)) {
      return res.status(400).json({ error: `Activity level must be one of: ${validActivityLevels.join(', ')}` });
    }
    const validClimates = ['cold', 'moderate', 'hot', 'humid'];
    if (!validClimates.includes(climate)) {
      return res.status(400).json({ error: `Climate must be one of: ${validClimates.join(', ')}` });
    }

    // Calculate water intake (in liters)
    let baseWater = weight * 0.033; // 33ml per kg of body weight
    
    // Adjust for activity level
    switch(activityLevel) {
      case 'sedentary':
        baseWater *= 1.0;
        break;
      case 'light':
        baseWater *= 1.1;
        break;
      case 'moderate':
        baseWater *= 1.2;
        break;
      case 'active':
        baseWater *= 1.3;
        break;
      case 'very_active':
        baseWater *= 1.4;
        break;
    }
    
    // Adjust for climate
    switch(climate) {
      case 'hot':
      case 'humid':
        baseWater *= 1.2; // Increase by 20% in hot/humid climates
        break;
      case 'cold':
        baseWater *= 0.9; // Slightly decrease in cold climates
        break;
    }
    
    // Round to 2 decimal places
    const waterLiters = Math.round(baseWater * 100) / 100;
    const waterGlasses = Math.round(waterLiters * 4); // Approx 4 glasses per liter
    const cups = Math.round(waterLiters * 4.23); // More precise cups per liter

    // Prepare the prompt for the AI
    const prompt = `Calculate water intake recommendations for a person weighing ${weight}kg with ${activityLevel} activity level in ${climate} climate. 
    Calculated water intake: ${waterLiters} liters (${waterGlasses} glasses) per day. 
    Provide general hydration tips, timing recommendations, and signs of adequate hydration. 
    Do NOT provide specific medical advice for hydration-related health conditions. 
    Focus on general wellness guidance for maintaining proper hydration. 
    Provide your response in HTML format with appropriate formatting.

    Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.`;

    // Call the AI service
    const aiResponse = await callAIService(prompt);

    res.json({
      recommendation: {
        liters: waterLiters,
        glasses: waterGlasses
      },
      cups: cups,
      schedule: 'Throughout the day',
      tips: aiResponse
    });
  } catch (error) {
    console.error('Error in water route:', error);
    res.status(500).json({ 
      error: 'Failed to calculate water intake', 
      message: 'Please try again later' 
    });
  }
});

module.exports = router;