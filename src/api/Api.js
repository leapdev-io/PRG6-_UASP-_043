import axios from "axios";

const API = axios.create({
  baseURL: "http://10.1.13.14:8080/api",
  timeout: 10000,
});
export default API;
