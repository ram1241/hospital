import client from './client';

export const getDashboard = () => client.get('/dashboard');
export const getProfile   = () => client.get('/profile');
export const getDoctors   = (params = {}) => client.get('/doctors', { params });
export const getPatients  = (params = {}) => client.get('/patients', { params });