import axios from 'axios'; 

export const axiosInstance = axios.create({
    baseURL: import.meta.env.MODE == "dev" ? "http://localhost:8080/api" : "/api",
    withCredentials: true
})

