// backend/services/aiService.js
const axios = require('axios');

// Function to call various AI services based on available keys
async function callAIService(prompt) {
  // Check for available AI service keys in environment variables
  const services = [];
  
  if (process.env.QWEN_API_KEY) {
    services.push('qwen');
  }
  if (process.env.DEEPSEEK_API_KEY) {
    services.push('deepseek');
  }
  if (process.env.GEMINI_API_KEY) {
    services.push('gemini');
  }
  
  // If any premium service is available, try it first
  if (services.length > 0) {
    const service = services[0]; // Use the first available service
    try {
      switch(service) {
        case 'qwen':
          return await callQwenService(prompt);
        case 'deepseek':
          return await callDeepSeekService(prompt);
        case 'gemini':
          return await callGeminiService(prompt);
        default:
          break;
      }
    } catch (error) {
      console.error(`Error with ${service} service:`, error.message);
      // If the premium service fails, fall back to Hugging Face
    }
  }
  
  // Fallback to Hugging Face if premium services are not available or failed
  try {
    return await callHuggingFaceTextService(prompt);
  } catch (error) {
    console.error('Error with Hugging Face service:', error.message);
    // Return a helpful static response if all services fail
    return '<p>AI service temporarily unavailable. Please try again later.</p>' +
           '<p><strong>General Wellness Tip:</strong> For health concerns, always consult with a qualified healthcare professional.</p>';
  }
}

// Function to call Qwen API (placeholder - would need actual implementation)
async function callQwenService(prompt) {
  console.log('Attempting to call Qwen API...');
  // This would contain the actual Qwen API implementation
  // For now, returning a placeholder response
  return await callHuggingFaceTextService(prompt);
}

// Function to call DeepSeek API (placeholder - would need actual implementation)
async function callDeepSeekService(prompt) {
  console.log('Attempting to call DeepSeek API...');
  // This would contain the actual DeepSeek API implementation
  // For now, returning a placeholder response
  return await callHuggingFaceTextService(prompt);
}

// Function to call Gemini API (placeholder - would need actual implementation)
async function callGeminiService(prompt) {
  console.log('Attempting to call Gemini API...');
  // This would contain the actual Gemini API implementation
  // For now, returning a placeholder response
  return await callHuggingFaceTextService(prompt);
}

// Function to call Hugging Face text generation service
async function callHuggingFaceTextService(prompt) {
  if (!process.env.HUGGINGFACE_API_KEY) {
    throw new Error('No Hugging Face API key provided');
  }

  try {
    const response = await axios.post(
      'https://api-inference.huggingface.co/models/gpt2', // Using GPT-2 as an example
      {
        inputs: prompt,
        parameters: {
          max_new_tokens: 200,
          return_full_text: false,
        },
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
          'Content-Type': 'application/json',
        },
        timeout: 30000, // 30 seconds timeout
      }
    );

    if (response.data && response.data[0] && response.data[0].generated_text) {
      return response.data[0].generated_text;
    } else {
      throw new Error('Unexpected response format from Hugging Face API');
    }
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
  callAIService,
  callQwenService,
  callDeepSeekService,
  callGeminiService,
  callHuggingFaceTextService
};