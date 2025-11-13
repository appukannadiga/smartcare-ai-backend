// backend/routes/skin.js
const express = require('express');
const router = express.Router();
const { callHuggingFaceService } = require('../services/hfService');
const path = require('path');
const fs = require('fs');

// Skin analyzer route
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
      // Call Hugging Face service for skin analysis
      // For this example, we'll use a general image classification model
      // In a real implementation, you would use a specific skin analysis model
      const hfResult = await callHuggingFaceService(imagePath, 'google/vit-base-patch16-224');

      // Process the result to extract skin-related information
      // Since generic vision models give general labels, we'll interpret them for skin
      let skinType = 'Normal';
      let moistureLevel = 'Balanced';
      let analysis = 'The image shows skin with normal texture and appearance.';
      let recommendations = 'Based on the analysis, maintain your current skincare routine.';

      // This is a simplified example - in reality, we would use a more specific model
      // and better analysis of the results
      if (hfResult && Array.isArray(hfResult) && hfResult.length > 0) {
        const topLabel = hfResult[0].label.toLowerCase();
        
        if (topLabel.includes('leather') || topLabel.includes('rough')) {
          skinType = 'Dry';
          moistureLevel = 'Low';
          analysis = 'The skin appears dry with a rougher texture.';
          recommendations = 'Consider using moisturizing products with hyaluronic acid and ceramides.';
        } else if (topLabel.includes('glossy') || topLabel.includes('shiny')) {
          skinType = 'Oily';
          moistureLevel = 'High Oil';
          analysis = 'The skin appears oily with increased shine.';
          recommendations = 'Use a gentle cleanser and oil-free moisturizer. Consider products with salicylic acid.';
        } else if (topLabel.includes('smooth') || topLabel.includes('clear')) {
          skinType = 'Normal';
          moistureLevel = 'Balanced';
          analysis = 'The skin appears healthy with a smooth texture.';
          recommendations = 'Maintain your current skincare routine. Continue with gentle cleansing and moisturizing.';
        }
      }

      // Prepare the prompt for additional AI insights
      const prompt = `Analyze this skin image assessment: Skin type is ${skinType}, moisture level is ${moistureLevel}. 
      Provide general skincare recommendations and insights. 
      Do NOT provide specific medical advice for skin conditions or diseases. 
      Focus on general wellness guidance for skincare. 
      Provide your response in HTML format with appropriate formatting.

      Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.`;

      // Call the AI service for additional insights
      const aiResponse = await require('../services/aiService').callAIService(prompt);

      // Clean up the uploaded file
      fs.unlinkSync(imagePath);

      res.json({
        skinType: skinType,
        moistureLevel: moistureLevel,
        analysis: analysis,
        recommendations: aiResponse
      });
    } catch (hfError) {
      console.error('Hugging Face API error:', hfError);

      // Clean up the uploaded file
      fs.unlinkSync(imagePath);

      // Provide generic response if Hugging Face fails
      res.json({
        skinType: 'Unable to analyze',
        moistureLevel: 'Unknown',
        analysis: 'AI analysis failed. The image did not provide clear skin characteristics.',
        recommendations: 'We recommend consulting with a dermatologist for an accurate skin assessment. For general skincare, maintain a routine with gentle cleanser and moisturizer.'
      });
    }
  } catch (error) {
    console.error('Error in skin route:', error);
    
    // Clean up the uploaded file if exists
    if (req.file && req.file.path) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (cleanupError) {
        console.error('Error cleaning up file:', cleanupError);
      }
    }
    
    res.status(500).json({ 
      error: 'Failed to analyze skin image', 
      message: 'Please try again later' 
    });
  }
});

module.exports = router;