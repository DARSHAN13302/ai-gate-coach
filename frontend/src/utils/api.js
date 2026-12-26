import axios from 'axios';

// The frontend uses the same-origin API in production. Vite's development
// server proxies /api to the local Express backend during development.
const baseURL = import.meta.env.VITE_API_BASE_URL || '/api';

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

api.interceptors.request.use(
  (config) => {
    if (import.meta.env.DEV) {
      console.debug(`API request: ${config.method?.toUpperCase()} ${config.url}`);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error('API request failed:', {
        status: error.response.status,
        url: error.config?.url,
      });
    } else if (error.request) {
      console.error('API server did not respond:', error.message);
    } else {
      console.error('API request setup failed:', error.message);
    }
    return Promise.reject(error);
  }
);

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
  },
};

export default api;
