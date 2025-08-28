import axios from "axios";
import secureLocalStorage from "react-secure-storage";
import { STORAGE_KEY } from "./const";

const apiInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 3000,
  // headers: { 'X-Custom-Header': 'foobar' }
});

export const apiAuthInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 3000,
});

apiAuthInstance.interceptors.request.use((config) => {
  const session = secureLocalStorage.getItem(STORAGE_KEY);
  if (!session) {
    return config;
  }
  config.headers.Authorization = `JWT ${session.token}`;

  return config;
});

apiAuthInstance.interceptors.response.use(
  (response) => response,
  (err) => {
    if (err?.response?.status === 400) {
      window.location.replace("/manager/sign-in");
      secureLocalStorage.removeItem(STORAGE_KEY)
    }

    return Promise.reject('Err')
  }
);

export default apiInstance;
