// backend/routes/period.js
const express = require('express');
const router = express.Router();
const { callAIService } = require('../services/aiService');
const { db } = require('../utils/firebaseAdmin');

// Period cycle tracker route
router.post('/', async (req, res) => {
  try {
    const { lastPeriod, cycleLength, periodLength, symptoms } = req.body;

    if (!lastPeriod || !cycleLength || !periodLength) {
      return res.status(400).json({ error: 'Last period date, cycle length, and period length are required' });
    }

    // Validate inputs
    const lastPeriodDate = new Date(lastPeriod);
    if (isNaN(lastPeriodDate.getTime())) {
      return res.status(400).json({ error: 'Invalid last period date' });
    }
    if (typeof cycleLength !== 'number' || cycleLength < 21 || cycleLength > 35) {
      return res.status(400).json({ error: 'Cycle length must be a number between 21 and 35' });
    }
    if (typeof periodLength !== 'number' || periodLength < 2 || periodLength > 10) {
      return res.status(400).json({ error: 'Period length must be a number between 2 and 10' });
    }
    if (symptoms && !Array.isArray(symptoms)) {
      return res.status(400).json({ error: 'Symptoms must be an array' });
    }

    // Calculate next period date
    const nextPeriodDate = new Date(lastPeriodDate);
    nextPeriodDate.setDate(nextPeriodDate.getDate() + cycleLength);
    
    // Calculate fertile window (typically days 9-14 of cycle)
    const fertileStart = new Date(lastPeriodDate);
    fertileStart.setDate(fertileStart.getDate() + 9);
    const fertileEnd = new Date(lastPeriodDate);
    fertileEnd.setDate(fertileEnd.getDate() + 14);

    // Prepare the prompt for the AI
    const prompt = `Provide general wellness information for a person with a ${cycleLength}-day cycle and ${periodLength}-day period. 
    The last period started on ${lastPeriod}, with predicted next period on ${nextPeriodDate.toISOString().split('T')[0]}. 
    Common symptoms reported: ${symptoms ? symptoms.join(', ') : 'none reported'}. 
    Include general tips for cycle tracking, nutrition during cycle, and managing symptoms. 
    Do NOT provide specific medical advice for reproductive health conditions. 
    Focus on general wellness guidance for cycle management. 
    Provide your response in HTML format with appropriate formatting.

    Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.`;

    // Call the AI service
    const aiResponse = await callAIService(prompt);

    // Save to Firestore if Firebase Admin is initialized
    if (db) {
      // This would be saved per user, but we'll need to add authentication
      // For now, we're just returning the computed values
    } else {
      console.warn('Firebase Admin not initialized, skipping period log storage');
    }

    res.json({
      nextPeriod: nextPeriodDate.toISOString().split('T')[0],
      fertileWindow: `${fertileStart.toISOString().split('T')[0]} to ${fertileEnd.toISOString().split('T')[0]}`,
      predictions: aiResponse
    });
  } catch (error) {
    console.error('Error in period route:', error);
    res.status(500).json({ 
      error: 'Failed to track period data', 
      message: 'Please try again later' 
    });
  }
});

module.exports = router;