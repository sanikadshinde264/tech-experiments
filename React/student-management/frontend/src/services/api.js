import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

// Attach the saved token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Turn errors into readable messages, and handle expired logins
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      error.message = error.response.data?.message || "Something went wrong";

      // Token expired or invalid: clear it and go to the login page.
      // (Skip for the login request itself, where 401 means "wrong password".)
      const isLoginRequest = error.config?.url?.includes("/auth/login");
      if (error.response.status === 401 && !isLoginRequest) {
        localStorage.removeItem("token");
        if (window.location.pathname !== "/login") {
          window.location.assign("/login");
        }
      }
    } else {
      error.message = "Cannot connect to server. Is the backend running?";
    }
    return Promise.reject(error);
  }
);

export default api;