import axios from 'axios';

// Determine the base URL based on environment
const isProduction = window.location.hostname !== 'localhost' && 
                     window.location.hostname !== '127.0.0.1';

// Use live backend URL when deployed, localhost for development
const DEVELOPMENT_API_URL = 'http://localhost:5000/api';
const PRODUCTION_API_URL = 'https://ai-gate-coach-backend.onrender.com/api';

const baseURL = isProduction ? PRODUCTION_API_URL : DEVELOPMENT_API_URL;

// Create axios instance with default config
const api = axios.create({
  baseURL: baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds timeout
});

// Request interceptor for debugging
api.interceptors.request.use(
  (config) => {
    console.log(`🚀 API Request: ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for debugging
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    if (error.response) {
      // The request was made and the server responded with a status code
      console.error('❌ API Error Response:', {
        status: error.response.status,
        data: error.response.data,
        url: error.config?.url
      });
    } else if (error.request) {
      // The request was made but no response was received
      console.error('❌ No Response from Server:', error.message);
    } else {
      // Something happened in setting up the request
      console.error('❌ Request Setup Error:', error.message);
    }
    return Promise.reject(error);
  }
);

// Helper methods for common API calls
export const apiHelpers = {
  // AI Tutor
  async getTutorResponse(message, history = []) {
    try {
      const response = await api.post('/ai/tutor', { message, history });
      return response.data;
    } catch (error) {
      console.error('Tutor API error:', error);
      throw error;
    }
  },

  // Study Notes
  async getStudyNote(topic, subject) {
    try {
      const response = await api.post('/ai/study-note', { topic, subject });
      return response.data;
    } catch (error) {
      console.error('Study note API error:', error);
      throw error;
    }
  },

  // Generate Questions
  async generateQuestions(topic, count = 5) {
    try {
      const response = await api.post('/ai/generate-questions', { topic, count });
      return response.data;
    } catch (error) {
      console.error('Generate questions API error:', error);
      throw error;
    }
  },

  // Progress Tracking
  async getProgress() {
    try {
      const response = await api.get('/progress');
      return response.data;
    } catch (error) {
      console.error('Progress API error:', error);
      throw error;
    }
  },

  async updateSyllabus(topicKey, checked) {
    try {
      const response = await api.post('/progress/syllabus', { topicKey, checked });
      return response.data;
    } catch (error) {
      console.error('Update syllabus API error:', error);
      throw error;
    }
  },

  async updateWeakTopics(subject, correct) {
    try {
      const response = await api.post('/progress/weak-topics', { subject, correct });
      return response.data;
    } catch (error) {
      console.error('Update weak topics API error:', error);
      throw error;
    }
  },

  async getProgressSummary() {
    try {
      const response = await api.get('/progress/summary');
      return response.data;
    } catch (error) {
      console.error('Progress summary API error:', error);
      throw error;
    }
  },

  // PYQs and Questions
  async getPYQs(year) {
    try {
      const response = await api.get(`/questions/pyq/${year}`);
      return response.data;
    } catch (error) {
      console.error('PYQ API error:', error);
      throw error;
    }
  },

  async getMockQuestions(count = 10, subjects = []) {
    try {
      const response = await api.post('/questions/mock', { count, subjects });
      return response.data;
    } catch (error) {
      console.error('Mock questions API error:', error);
      throw error;
    }
  },

  // Health Check
  async healthCheck() {
    try {
      const response = await api.get('/health');
      return response.data;
    } catch (error) {
      console.error('Health check API error:', error);
      throw error;
    }
  }
};

export default api;