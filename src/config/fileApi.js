import axios from "axios";
import { baseUrl } from "./url";

const token = localStorage.getItem('token');

export const fileInstance = axios.create({
    baseURL: baseUrl,
    headers: {
        "Content-Type": "multipart/form-data",
        //"Content-Type": "application/json",
        "Authorization": token ? `Bearer ${token}` : ""
    },
    withCredentials: true
});


fileInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers["Authorization"] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);
export default fileInstance;