import axios from "axios"; //library http to make all the requests that we want for the data
const API = axios.create({
    baseURL: "http://127.0.0.1:8000" //reusable http
});
export default API;

