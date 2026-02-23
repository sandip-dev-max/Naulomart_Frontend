import axios from "axios";
const API = axios.create({
  baseURL: "https://www.naulomart.com/api",
  headers: { "Content-Type": "application/json", Accept: "application/json" },
});
const APIAuthenticated = axios.create({
  baseURL: "https://www.naulomart.com/api",
  headers: { "Content-Type": "application/json", Accept: "application/json" },
});
export { API, APIAuthenticated };
