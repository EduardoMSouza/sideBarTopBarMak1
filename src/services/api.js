import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080/api", // sua API Spring Boot
});

export default api;
