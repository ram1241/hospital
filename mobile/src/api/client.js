import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// Prefer EXPO_PUBLIC_API_BASE_URL when provided (via shell/.env).
const ENV_API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;

const PLATFORM_DEFAULT_API_BASE_URL =
  Platform.OS === 'android'
    ? 'http://10.0.2.2:3001/api/v1'
    : 'http://127.0.0.1:3001/api/v1';

// Use env override first, then safe emulator/simulator defaults.
export const API_BASE_URL = ENV_API_BASE_URL || PLATFORM_DEFAULT_API_BASE_URL;

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 10000,
});

// Attach JWT token to every request
client.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle 401 globally
client.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await AsyncStorage.removeItem('auth_token');
      await AsyncStorage.removeItem('current_user');
    }
    return Promise.reject(error);
  }
);

export default client;