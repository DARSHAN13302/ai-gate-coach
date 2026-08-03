const { generateWithSearch, isValidApiKey } = require('./utils/gemini');
require('dotenv').config();

async function testSearch() {
  console.log('🔍 Testing Gemini with Google Search grounding...\n');
  console.log('API Key Status:', isValidApiKey ? '✅ Valid' : '❌ Invalid or missing');
  
  if (!isValidApiKey) {
    console.log('\n⚠️ Please set your Gemini API key in backend/.env');
    console.log('GEMINI_API_KEY=your_api_key_here');
    return;
  }
  
  const prompt = 'Explain the latest developments in GATE EC syllabus for 2026';
  
  console.log('\nQuestion:', prompt);
  console.log('\n⏳ Searching and generating response...\n');
  
  try {
    const response = await generateWithSearch(prompt, { 
      useSearch: true, 
      maxTokens: 2000 
    });
    
    console.log('📝 Response:');
    console.log(response);
    console.log('\n✅ Search grounding test complete!');
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testSearch().catch(console.error);