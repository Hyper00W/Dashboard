import axios from "axios";

// ✅ Base URL: points to your backend server port
export const api = axios.create({
  baseURL: "http://localhost:5205/api",  // <-- change if your backend uses another port
});

// ✅ Automatically attach token if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ---------- AUTH ----------
export async function login(rollNo, password) {
  const { data } = await api.post("/auth/login", { rollNo, password });
  return data; // { token, rollNo, name }
}

// ---------- STUDENT DATA ----------
export async function fetchSummary(rollNo) {
  const { data } = await api.get(`/students/${rollNo}/summary`);
  return data;
}

export async function fetchProfile(rollNo) {
  const { data } = await api.get(`/students/${rollNo}/profile`);
  return data;
}

export async function fetchMarks(rollNo) {
  const { data } = await api.get(`/students/${rollNo}/marks`);
  return data;
}

export async function fetchAttendance(rollNo) {
  const { data } = await api.get(`/students/${rollNo}/attendance`);
  return data;
}
