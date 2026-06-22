import axios from "axios";

const axiosInstance = axios.create({
  // baseURL: import.meta.env.VITE_API_URL,
  // baseURL: "http://localhost:8000",
  withCredentials: true,
});

export default axiosInstance;
