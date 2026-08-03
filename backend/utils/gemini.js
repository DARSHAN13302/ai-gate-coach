const { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } = require('@google/generative-ai');
require('dotenv').config();

const API_KEY = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY || 'demo-key');

const isValidApiKey = API_KEY && API_KEY !== 'demo-key' && API_KEY.length > 10;

async function generateContent(prompt, options = {}) {
  const { maxTokens = 3000, temperature = 0.7, model = 'gemini-pro' } = options;
  
  try {
    if (!isValidApiKey) {
      return getFallbackResponse(prompt);
    }

    const modelInstance = genAI.getGenerativeModel({
      model: model,
      generationConfig: { temperature, maxOutputTokens: maxTokens }
    });

    const result = await modelInstance.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    return text && text.length > 20 ? text : getFallbackResponse(prompt);
  } catch (error) {
    console.error('Gemini error:', error.message);
    return getFallbackResponse(prompt);
  }
}

async function generateWithSearch(prompt, options = {}) {
  // For now, just use generateContent (search grounding will be added later)
  return generateContent(prompt, options);
}

async function generateContentStream(prompt, onChunk, options = {}) {
  try {
    const response = await generateContent(prompt, options);
    if (onChunk) onChunk(response);
    return response;
  } catch (error) {
    console.error('Stream error:', error.message);
    return null;
  }
}

function getFallbackResponse(prompt) {
  const lower = prompt.toLowerCase();
  
  if (lower.includes('eigenvalue')) {
    return `📐 **Eigenvalues - GATE EC Topic**

**Concept:** An eigenvalue (λ) is a scalar that scales an eigenvector: A×v = λ×v

**Key Formula:** det(A - λI) = 0

**GATE Shortcut:** For triangular matrices, eigenvalues are diagonal entries.

**Example:** For A = [[2,1],[1,2]], eigenvalues are λ = 1 and λ = 3.`;
  }
  
  if (lower.includes('thevenin')) {
    return `⚡ **Thevenin's Theorem - GATE EC Topic**

**Concept:** Any linear circuit = Vth in series with Rth

**Formulas:**
• Vth = open circuit voltage
• Rth = resistance with sources off
• RL = Rth for max power`;
  }
  
  if (lower.includes('pid')) {
    return `🎯 **PID Controller - GATE EC Topic**

**Concept:** PID = Proportional + Integral + Derivative

**Formula:** u(t) = Kp×e + Ki∫e + Kd×de/dt

**Effects:**
• Kp ↑ → Faster response
• Ki ↑ → Eliminates error
• Kd ↑ → Improves stability`;
  }
  
  return `📚 **GATE EC Tutor**

I can help you with ALL GATE EC topics!

**Try asking:**
• "Explain eigenvalues"
• "What is Thevenin's theorem?"
• "How does a PID controller work?"
• "What is BJT?"

**To enable full AI responses, add your Gemini API key in .env file.** 🚀`;
}

module.exports = {
  generateContent,
  generateContentStream,
  generateWithSearch,
  isValidApiKey
};