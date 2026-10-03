import api from "./api";

// params: { search, course, year, gender, city, sortBy, order, page, limit }
// Returns the full response: { data, total, page, totalPages, ... }
export const getStudents = async (params = {}) => {
  const res = await api.get("/students", { params });
  return res.data;
};

export const getFilterOptions = async () => {
  const res = await api.get("/students/filters");
  return res.data.data;
};

export const getStudentById = async (id) => {
  const res = await api.get(`/students/${id}`);
  return res.data.data;
};

export const createStudent = async (student) => {
  const res = await api.post("/students", student);
  return res.data;
};

export const updateStudent = async (id, student) => {
  const res = await api.put(`/students/${id}`, student);
  return res.data;
};

export const deleteStudent = async (id) => {
  const res = await api.delete(`/students/${id}`);
  return res.data;
};

export const getStats = async () => {
  const res = await api.get("/students/stats");
  return res.data.data;
};