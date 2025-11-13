// backend/services/hfService.js
const axios = require('axios');
const fs = require('fs');

// Function to call Hugging Face inference API for image tasks
async function callHuggingFaceService(imagePath, modelId) {
  if (!process.env.HUGGINGFACE_API_KEY) {
    throw new Error('No Hugging Face API key provided');
  }

  try {
    // Read the image file
    const imageBuffer = fs.readFileSync(imagePath);
    const imageBase64 = imageBuffer.toString('base64');

    const response = await axios.post(
      `https://api-inference.huggingface.co/models/${modelId}`,
      { 
        inputs: imageBase64,
        options: {
          wait_for_model: true // Wait for model to be loaded if it's not already loaded
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
          'Content-Type': 'application/json',
        },
        timeout: 45000, // 45 seconds timeout for image processing
      }
    );

    return response.data;
  } catch (error) {
    console.error('Hugging Face API error:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
    throw error;
  }
}

// Alternative method that accepts a URL instead of a local file path
async function callHuggingFaceServiceFromUrl(imageUrl, modelId) {
  if (!process.env.HUGGINGFACE_API_KEY) {
    throw new Error('No Hugging Face API key provided');
  }

  try {
    // First, download the image
    const imageResponse = await axios.get(imageUrl, { 
      responseType: 'arraybuffer' 
    });
    
    const imageBuffer = Buffer.from(imageResponse.data, 'binary');
    const imageBase64 = imageBuffer.toString('base64');

    const response = await axios.post(
      `https://api-inference.huggingface.co/models/${modelId}`,
      { 
        inputs: imageBase64,
        options: {
          wait_for_model: true
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
          'Content-Type': 'application/json',
        },
        timeout: 45000,
      }
    );

    return response.data;
  } catch (error) {
    console.error('Hugging Face API error:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
    throw error;
  }
}

module.exports = {
  callHuggingFaceService,
  callHuggingFaceServiceFromUrl
};