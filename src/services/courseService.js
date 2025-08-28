import { apiAuthInstance } from "../utils/axios";

export const getCourses = async () =>
  apiAuthInstance.get("/courses").then((res) => res.data);
export const getCoursesDetail = async (id, isPreview = false) =>
  apiAuthInstance
    .get(`/courses/${id}${isPreview ? "?preview=true" : ""}`)
    .then((res) => res.data);
export const createCourse = async (data) =>
  apiAuthInstance
    .post("/courses", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
    .then((res) => res.data);
export const updateCourse = async (data, id) =>
  apiAuthInstance
    .put(`/courses/${id}`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
    .then((res) => res.data);

export const deleteCourse = async (id) =>
  apiAuthInstance.delete(`/courses/${id}`).then((res) => res.data);

export const getCategories = async () =>
  apiAuthInstance.get("/categories").then((res) => res.data);

export const createCourseContent = async (data) =>
  apiAuthInstance.post("/courses/content", data).then((res) => res.data);

export const getCoursesContent = async (id) =>
  apiAuthInstance.get(`/courses/content/${id}`).then((res) => res.data);

export const updateCourseContent = async (data, id) =>
  apiAuthInstance.put(`/courses/content/${id}`, data).then((res) => res.data);

export const deleteCoursesContent = async (id) =>
  apiAuthInstance.delete(`/courses/content/${id}`).then((res) => res.data);

export const getStudentCourse = async (id) =>
  apiAuthInstance.get(`/courses/students/${id}`).then((res) => res.data);
export const addStudentCourse = async (data, id) =>
  apiAuthInstance.post(`/courses/students/${id}`, data).then((res) => res.data);
export const deleteStudentCourse = async (data, id) =>
  apiAuthInstance.put(`/courses/students/${id}`, data).then((res) => res.data);
