// backend/routes/calories.js
const express = require('express');
const router = express.Router();
const { callHuggingFaceService } = require('../services/hfService');
const path = require('path');
const fs = require('fs');

// Food calorie estimator route
router.post('/', async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Image file is required' });
    }

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!allowedTypes.includes(req.file.mimetype)) {
      return res.status(400).json({ error: 'Only JPEG, JPG, and PNG files are allowed' });
    }

    // Path to uploaded image
    const imagePath = req.file.path;

    try {
      // Call Hugging Face service for food identification
      // Using a food classification model
      const hfResult = await callHuggingFaceService(imagePath, 'nateraw/food-category-classification');

      let foodItem = 'Unknown food';
      let calories = 'N/A';
      let confidence = 0;
      let details = 'Unable to identify the food item in the image.';
      let nutrition = 'No nutritional information available for the identified item.';

      // Process the result to extract food-related information
      if (hfResult && Array.isArray(hfResult) && hfResult.length > 0) {
        const topResult = hfResult[0];
        foodItem = topResult.label.replace(/_/g, ' ');
        confidence = Math.round(topResult.score * 100);

        // Estimate calories based on the food type
        // This is a simplified estimation - in reality, you would need a database of foods with calories
        const calorieEstimates = {
          'apple': { min: 50, max: 100 },
          'banana': { min: 80, max: 120 },
          'orange': { min: 60, max: 90 },
          'broccoli': { min: 20, max: 50 },
          'carrot': { min: 25, max: 50 },
          'chicken': { min: 150, max: 250 },
          'rice': { min: 200, max: 300 },
          'bread': { min: 70, max: 120 },
          'pasta': { min: 200, max: 300 },
          'salad': { min: 50, max: 150 },
          'sandwich': { min: 300, max: 500 }
        };

        const normalizedFood = foodItem.toLowerCase();
        if (calorieEstimates[normalizedFood]) {
          const estimate = calorieEstimates[normalizedFood];
          calories = Math.floor(Math.random() * (estimate.max - estimate.min + 1)) + estimate.min;
          details = `The image appears to contain ${foodItem}. This is an estimate based on the image.`;
          nutrition = `Approximate calories: ${calories} kcal. This is a rough estimate and actual calories may vary significantly based on portion size and preparation method.`;
        } else {
          // Generic response for unknown foods
          calories = 'Estimate available';
          details = `The image appears to contain ${foodItem}. Calorie estimation for this item is not specifically available, so providing a general range.`;
          nutrition = `A typical portion of this food contains approximately 150-400 calories depending on portion size and preparation method.`;
        }
      }

      // Prepare the prompt for additional AI insights
      const prompt = `Analyze this food image assessment: Food item is ${foodItem} with estimated calories of ${calories} kcal. 
      Provide general nutritional insights and information. 
      Do NOT provide specific medical advice for dietary requirements or health conditions. 
      Focus on general wellness guidance for nutrition. 
      Provide your response in HTML format with appropriate formatting.

      Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.`;

      // Call the AI service for additional insights
      const aiResponse = await require('../services/aiService').callAIService(prompt);

      // Clean up the uploaded file
      fs.unlinkSync(imagePath);

      res.json({
        foodItem: foodItem,
        calories: calories,
        confidence: confidence,
        details: details,
        nutrition: aiResponse
      });
    } catch (hfError) {
      console.error('Hugging Face API error:', hfError);

      // Clean up the uploaded file
      fs.unlinkSync(imagePath);

      // Provide generic response if Hugging Face fails
      res.json({
        foodItem: 'Unable to identify',
        calories: 'N/A',
        confidence: 0,
        details: 'AI analysis failed to identify the food item in the image.',
        nutrition: 'We recommend using a dedicated food tracking app for accurate calorie counting. For general nutrition, focus on a balanced diet with plenty of fruits, vegetables, lean proteins, and whole grains.'
      });
    }
  } catch (error) {
    console.error('Error in calories route:', error);
    
    // Clean up the uploaded file if exists
    if (req.file && req.file.path) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (cleanupError) {
        console.error('Error cleaning up file:', cleanupError);
      }
    }
    
    res.status(500).json({ 
      error: 'Failed to analyze food image', 
      message: 'Please try again later' 
    });
  }
});

module.exports = router;