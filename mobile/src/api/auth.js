import client from './client';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const signIn = async (email, password) => {
  const response = await client.post('/auth/sign_in', {
    user: { email, password },
  });
  // JWT token comes in Authorization header
  const token = response.headers['authorization']?.replace('Bearer ', '');
  if (token) {
    await AsyncStorage.setItem('auth_token', token);
  }
  await AsyncStorage.setItem('current_user', JSON.stringify(response.data.user));
  return response.data;
};

export const signOut = async () => {
  try {
    await client.delete('/auth/sign_out');
  } catch (_) {}
  await AsyncStorage.removeItem('auth_token');
  await AsyncStorage.removeItem('current_user');
};

export const getStoredUser = async () => {
  const raw = await AsyncStorage.getItem('current_user');
  return raw ? JSON.parse(raw) : null;
};

export const getStoredToken = async () => {
  return AsyncStorage.getItem('auth_token');
};