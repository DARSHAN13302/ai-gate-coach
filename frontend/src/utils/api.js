import axios from 'axios';

// Use a same-origin /api proxy on Vercel so browser requests do not depend
// on cross-origin CORS configuration. Local development still targets Express.
const isProduction = window.location.hostname !== 'localhost' &&
                     window.location.hostname !== '127.0.0.1';

const DEVELOPMENT_API_URL = 'http://localhost:5000/api';
const PRODUCTION_API_URL = process.env.REACT_APP_API_BASE_URL || '/api';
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
      console.error('❌ API Error Response:', {
        status: error.response.status,
        data: error.response.data,
        url: error.config?.url
      });
    } else if (error.request) {
      console.error('❌ No Response from Server:', error.message);
    } else {
      console.error('❌ Request Setup Error:', error.message);
    }
    return Promise.reject(error);
  }
);

// Helper methods for common API calls
export const apiHelpers = {
  async getTutorResponse(message, history = []) {
    const response = await api.post('/ai/tutor', { message, history });
    return response.data;
  },

  async getStudyNote(topic, subject) {
    const response = await api.post('/ai/study-note', { topic, subject });
    return response.data;
  },

  async generateQuestions(topic, count = 5) {
    const response = await api.post('/ai/generate-questions', { topic, count });
    return response.data;
  },

  async getProgress() {
    const response = await api.get('/progress');
    return response.data;
  },

  async updateSyllabus(topicKey, checked) {
    const response = await api.post('/progress/syllabus', { topicKey, checked });
    return response.data;
  },

  async updateWeakTopics(subject, correct) {
    const response = await api.post('/progress/weak-topics', { subject, correct });
    return response.data;
  },

  async getProgressSummary() {
    const response = await api.get('/progress/summary');
    return response.data;
  },

  async getPYQs(year) {
    const response = await api.get(`/questions/pyq/${year}`);
    return response.data;
  },

  async getMockQuestions(count = 10, subjects = []) {
    const response = await api.post('/questions/mock', { count, subjects });
    return response.data;
  },

  async healthCheck() {
    const response = await api.get('/health');
    return response.data;
  }
};

export default api;
