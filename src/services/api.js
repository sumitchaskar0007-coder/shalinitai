import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('pcmc-token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    const message =
      error.response?.data?.message || error.message || 'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

/** Complaint API — ready for Express + MongoDB backend */
export async function submitComplaint(formData) {
  // Simulate API when backend is not running
  if (!import.meta.env.VITE_API_URL) {
    await new Promise((r) => setTimeout(r, 1200));
    const id = `PCMC-${Date.now().toString(36).toUpperCase()}`;
    return {
      success: true,
      data: { complaintId: id, status: 'submitted', createdAt: new Date().toISOString() },
    };
  }

  const payload = new FormData();
  Object.entries(formData).forEach(([key, value]) => {
    if (value != null) payload.append(key, value);
  });

  const { data } = await api.post('/complaints', payload, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
}

export async function getComplaintStatus(complaintId) {
  if (!import.meta.env.VITE_API_URL) {
    await new Promise((r) => setTimeout(r, 600));
    return {
      complaintId,
      status: 'in_progress',
      updatedAt: new Date().toISOString(),
      remarks: 'Your complaint is being reviewed by the concerned department.',
    };
  }
  const { data } = await api.get(`/complaints/${complaintId}`);
  return data;
}

export async function login(credentials) {
  const { data } = await api.post('/auth/login', credentials);
  if (data.token) localStorage.setItem('pcmc-token', data.token);
  return data;
}

export async function logout() {
  localStorage.removeItem('pcmc-token');
  try {
    await api.post('/auth/logout');
  } catch {
    /* ignore */
  }
}

export default api;
