import { apiAuthInstance } from "../utils/axios";

export const getStudents = async () =>
  apiAuthInstance.get("/students").then((res) => res.data);

export const getStudentsById = async (id) =>
  apiAuthInstance.get(`/students/${id}`).then((res) => res.data);

export const createStudents = async (data) =>
  apiAuthInstance
    .post("/students", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
    .then((res) => res.data);

export const updateStudents = async (data, id) =>
  apiAuthInstance
    .put(`/students/${id}`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
    .then((res) => res.data);

export const deleteStudents = async (id) =>
  apiAuthInstance.delete(`/students/${id}`).then((res) => res.data);

export const getCoursesStudents = async () =>
  apiAuthInstance.get("/students-courses").then((res) => res.data);
