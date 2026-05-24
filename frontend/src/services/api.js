import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

const TOKEN_KEY = "fs_admin_token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (t) => localStorage.setItem(TOKEN_KEY, t);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

const authHeaders = () => {
  const t = getToken();
  return t ? { "X-Admin-Token": t } : {};
};

export const api = {
  // public
  getProfile: () => axios.get(`${API}/profile`).then((r) => r.data),
  list: (section) => axios.get(`${API}/${section}`).then((r) => r.data),

  // admin
  login: (password) =>
    axios.post(`${API}/admin/login`, { password }).then((r) => r.data),
  verify: () =>
    axios.get(`${API}/admin/verify`, { headers: authHeaders() }).then((r) => r.data),
  updateProfile: (data) =>
    axios.put(`${API}/profile`, data, { headers: authHeaders() }).then((r) => r.data),
  create: (section, data) =>
    axios.post(`${API}/${section}`, data, { headers: authHeaders() }).then((r) => r.data),
  update: (section, id, data) =>
    axios.put(`${API}/${section}/${id}`, data, { headers: authHeaders() }).then((r) => r.data),
  remove: (section, id) =>
    axios.delete(`${API}/${section}/${id}`, { headers: authHeaders() }).then((r) => r.data),
};

export const fileToDataUri = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
