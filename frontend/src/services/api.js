import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Overlay API
export const overlayApi = {
  // Get all overlays
  getAll: async () => {
    const response = await api.get('/api/overlays');
    return response.data;
  },

  // Get single overlay
  getById: async (id) => {
    const response = await api.get(`/api/overlays/${id}`);
    return response.data;
  },

  // Create new overlay
  create: async (overlayData) => {
    const response = await api.post('/api/overlays', overlayData);
    return response.data;
  },

  // Update overlay
  update: async (id, overlayData) => {
    const response = await api.put(`/api/overlays/${id}`, overlayData);
    return response.data;
  },

  // Delete overlay
  delete: async (id) => {
    const response = await api.delete(`/api/overlays/${id}`);
    return response.data;
  },
};

// Stream API
export const streamApi = {
  // Start stream
  start: async (rtspUrl) => {
    const response = await api.post('/api/stream/start', { rtspUrl });
    return response.data;
  },

  // Stop stream
  stop: async (streamId = null) => {
    const response = await api.post('/api/stream/stop', { streamId });
    return response.data;
  },

  // Get stream status
  getStatus: async () => {
    const response = await api.get('/api/stream/status');
    return response.data;
  },
};

// Settings API
export const settingsApi = {
  // Get settings
  get: async () => {
    const response = await api.get('/api/settings');
    return response.data;
  },

  // Update settings
  update: async (settings) => {
    const response = await api.put('/api/settings', settings);
    return response.data;
  },
};

// Health check
export const healthCheck = async () => {
  const response = await api.get('/api/health');
  return response.data;
};

export default api;
