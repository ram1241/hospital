import client from './client';

export const getAppointments = (params = {}) =>
  client.get('/appointments', { params });

export const getAppointment = (id) =>
  client.get(`/appointments/${id}`);

export const createAppointment = (data) =>
  client.post('/appointments', { appointment: data });

export const updateAppointment = (id, data) =>
  client.patch(`/appointments/${id}`, { appointment: data });

export const cancelAppointment = (id) =>
  client.delete(`/appointments/${id}`);