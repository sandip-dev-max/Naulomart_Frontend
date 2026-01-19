import axios from "axios";
const API = axios.create({
  baseURL: "http://localhost:5050/api",
  headers: { "Content-Type": "application/json", Accept: "application/json" },
});
const APIAuthenticated = axios.create({
  baseURL: "http://localhost:5050/api",
  headers: { "Content-Type": "application/json", Accept: "application/json" },
});
export { API, APIAuthenticated };
