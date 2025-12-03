// api.js - API configuration and utility functions
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3002';

const api = {
  // User authentication endpoints
  login: (email, password) => {
    return fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });
  },

  signup: (name, email, password) => {
    return fetch(`${API_BASE_URL}/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password }),
    });
  },
};

// Convenience functions using axios (as used in the components)
const loginWithAxios = async (email, password) => {
  const response = await axios.post(`${API_BASE_URL}/login`, {
    email,
    password,
  });
  return response;
};

const signupWithAxios = async (name, email, password) => {
  const response = await axios.post(`${API_BASE_URL}/signup`, {
    name,
    email,
    password,
  });
  return response;
};

export default api;
export { API_BASE_URL, loginWithAxios, signupWithAxios };