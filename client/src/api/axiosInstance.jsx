import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "http://localhost:8081/api",
});

axiosInstance.interceptors.request.use(
    (config) => {

        const authToken = localStorage.getItem("token");

        if (authToken) {
            config.headers.Authorization = `Bearer ${authToken}`;
        }

        return config;

    },
    (error) => {
        return Promise.reject(error);
    }
);

export default axiosInstance;