import axios from "axios";

const api = axios.create({
  baseURL: "https://backendpdf-1-v3vo.onrender.com",
  withCredentials: true,
});

export default api;
