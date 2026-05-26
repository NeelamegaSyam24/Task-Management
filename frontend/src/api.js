import axios from 'axios';

const API_URL = 'http://localhost:4000';

function getAuthHeaders(token) {
  return { headers: { Authorization: `Bearer ${token}` } };
}

export async function login({ email, password }) {
  const response = await axios.post(`${API_URL}/auth/login`, { email, password });
  return response.data;
}

export async function registerUser({ name, email, password }) {
  const response = await axios.post(`${API_URL}/auth/register`, { name, email, password });
  return response.data;
}

export async function fetchTasks(token) {
  const response = await axios.get(`${API_URL}/tasks`, getAuthHeaders(token));
  return response.data;
}

export async function createTask(task, token) {
  const response = await axios.post(`${API_URL}/tasks`, task, getAuthHeaders(token));
  return response.data;
}

export async function updateTask(taskId, updates, token) {
  const response = await axios.put(`${API_URL}/tasks/${taskId}`, updates, getAuthHeaders(token));
  return response.data;
}

export async function deleteTask(taskId, token) {
  const response = await axios.delete(`${API_URL}/tasks/${taskId}`, getAuthHeaders(token));
  return response.data;
}
