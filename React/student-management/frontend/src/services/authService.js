import api from "./api";

export const loginAdmin = async (email, password) => {
  const res = await api.post("/auth/login", { email, password });
  return res.data; // { token, admin, message }
};

export const getCurrentAdmin = async () => {
  const res = await api.get("/auth/me");
  return res.data.admin;
};