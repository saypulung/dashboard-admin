import axios, { AxiosInstance } from 'axios';

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

console.log(apiBaseUrl);

const client: AxiosInstance = axios.create({
  baseURL: apiBaseUrl,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

client.interceptors.request.use(
  (config) => {
    // Add auth token or other headers here if needed
    return config;
  },
  (error) => Promise.reject(error)
);

client.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle errors globally
    return Promise.reject(error);
  }
);

export default client;
