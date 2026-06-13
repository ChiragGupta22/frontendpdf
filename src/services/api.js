import axios from "axios";

const api = axios.create({
  baseURL: "https://backendpdf-7.onrender.com",
  withCredentials: true,
});

export default api;
