import axios from "axios";


const axiosInstance = axios.create({
  baseURL: "https://newsapi.org/v2", 
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;