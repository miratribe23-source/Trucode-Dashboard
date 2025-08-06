import axios from "axios";
import { baseUrl } from "./url";

const token = localStorage.getItem('token');

const instance = axios.create({
    baseURL: baseUrl,
    headers: {
        // "Content-Type": "multipart/form-data",
        "Content-Type": "application/json",
        "Authorization": token ? `Bearer ${token}` : ""
    },
    withCredentials: true
});


// Add a request interceptor to dynamically get the latest token
instance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        // console.log("eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee", token);
        if (token) {
            config.headers["Authorization"] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);


instance.interceptors.response.use(
    (response) => {
        // Process response
        if(response.status == 500){
            alert("Internal Server Error");
        }
        return response;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default instance;