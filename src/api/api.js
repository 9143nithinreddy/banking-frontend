import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8089/api", // Spring Boot backend URL
});

export const registerUser = (userData) => API.post("/users/register", userData);
export const loginUser = (loginData) => API.post("/users/login", loginData);
