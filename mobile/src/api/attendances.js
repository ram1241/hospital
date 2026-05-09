import client from './client';

export const getAttendances = (params = {}) =>
  client.get('/attendances', { params });

export const markAttendance = (data) =>
  client.post('/attendances', { attendance: data });

export const updateAttendance = (id, data) =>
  client.patch(`/attendances/${id}`, { attendance: data });

export const deleteAttendance = (id) =>
  client.delete(`/attendances/${id}`);