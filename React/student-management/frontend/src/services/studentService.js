import api from "./api";

export const getStudents = async (search = "") => {
  const res = await api.get("/students", { params: { search } });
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