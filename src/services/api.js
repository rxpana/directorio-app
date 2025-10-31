import axios from 'axios';

const API_BASE_URL = 'https://gorest.co.in/public/v2';
const API_TOKEN = '6d1d7ea17f43c955da3e27105f616cfe5e967c5e6c857c0b7697deeb3709508e';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Authorization': `Bearer ${API_TOKEN}`,
    'Content-Type': 'application/json'
  }
});

// Interceptor para logging (opcional, para debug)
api.interceptors.response.use(
  response => {
    console.log('API Response:', response);
    return response;
  },
  error => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export default api;