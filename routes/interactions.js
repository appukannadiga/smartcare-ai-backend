// backend/routes/interactions.js
const express = require('express');
const router = express.Router();
const { callAIService } = require('../services/aiService');

// Medicine interaction checker route
router.post('/', async (req, res) => {
  try {
    const { medicines } = req.body;

    if (!medicines || !Array.isArray(medicines) || medicines.length === 0) {
      return res.status(400).json({ error: 'At least one medicine is required' });
    }

    // Validate medicines array
    for (const med of medicines) {
      if (!med.name || typeof med.name !== 'string') {
        return res.status(400).json({ error: 'Each medicine must have a name' });
      }
    }

    // Extract medicine names
    const medicineNames = medicines.map(med => med.name).join(', ');

    // Prepare the prompt for the AI
    const prompt = `Check for potential interactions between these medicines: ${medicineNames}. 
    Provide information about possible interactions, contraindications, or important considerations. 
    Do NOT provide specific medical advice or replace professional medical consultation. 
    If there are no significant known interactions, state that clearly. 
    Focus on general wellness guidance about medicine safety. 
    Provide your response in HTML format with appropriate formatting.

    Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.`;

    // Call the AI service
    const aiResponse = await callAIService(prompt);

    // For demonstration purposes, we'll also create a mock interactions array
    // In a real implementation, this would come from a medical database
    const interactions = [];
    if (medicineNames.toLowerCase().includes('aspirin') && medicineNames.toLowerCase().includes('ibuprofen')) {
      interactions.push('Aspirin and Ibuprofen may increase risk of gastrointestinal bleeding when taken together');
    }
    if (medicineNames.toLowerCase().includes('warfarin') && medicineNames.toLowerCase().includes('aspirin')) {
      interactions.push('Combination may increase bleeding risk');
    }

    res.json({
      interactions: interactions,
      analysis: aiResponse,
      info: `Information about ${medicineNames}`
    });
  } catch (error) {
    console.error('Error in interactions route:', error);
    res.status(500).json({ 
      error: 'Failed to check medicine interactions', 
      message: 'Please try again later' 
    });
  }
});

module.exports = router;