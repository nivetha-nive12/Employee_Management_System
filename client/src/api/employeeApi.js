import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export async function fetchEmployees(params = {}) {
  const { data } = await api.get('/employees', { params });
  return data;
}

export async function fetchEmployeeStats() {
  const { data } = await api.get('/employees/stats');
  return data;
}

export async function createEmployee(payload) {
  const { data } = await api.post('/employees', payload);
  return data;
}

export async function updateEmployee(id, payload) {
  const { data } = await api.put(`/employees/${id}`, payload);
  return data;
}

export async function deleteEmployee(id) {
  const { data } = await api.delete(`/employees/${id}`);
  return data;
}
