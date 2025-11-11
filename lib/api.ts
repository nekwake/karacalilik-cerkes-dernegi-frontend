import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 5000, // 5 saniye timeout (build sırasında hızlı fail)
});

// Error handling for build time
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Build sırasında (NODE_ENV production veya build time) sessizce handle et
    if (process.env.NODE_ENV === "production" || process.env.NEXT_PHASE === "phase-production-build") {
      // Build sırasında sessizce fail et, console.error yapma
      return Promise.reject(error);
    }
    // Development'ta normal error handling
    return Promise.reject(error);
  }
);

// Etkinlikler API
export const etkinliklerAPI = {
  getAll: async () => {
    const response = await api.get("/etkinlikler");
    return response.data;
  },
  getBySlug: async (slug: string) => {
    const response = await api.get(`/etkinlikler/${slug}`);
    return response.data;
  },
};

// Galeri API
export const galeriAPI = {
  getAll: async () => {
    const response = await api.get("/galeri");
    return response.data;
  },
};

export default api;

