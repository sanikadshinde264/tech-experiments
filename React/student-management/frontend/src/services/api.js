import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

// Turn every error into a simple readable message
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Backend replied with an error (400, 404, 500...)
      error.message = error.response.data?.message || "Something went wrong";
    } else {
      // Backend did not reply at all
      error.message = "Cannot connect to server. Is the backend running?";
    }
    return Promise.reject(error);
  }
);

export default api;