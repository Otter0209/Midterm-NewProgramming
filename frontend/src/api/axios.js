import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000", // Link Backend của chúng ta
});

export default api;