import axios from "axios";
import { LocalStorage_key } from "./localStorage";
import toast from "react-hot-toast";
import { BASE_URL } from "../core";

const Axios = axios.create({
  baseURL: BASE_URL,
});

Axios.interceptors.request.use(
  (req) => {
    req.headers = {
      ...req.headers,
      Authorization: `Bearer ${JSON.parse(
        localStorage.getItem(LocalStorage_key.auth_token || "")
      )}`,
    };

    return req;
  },
  (error) => {
    console.log("%c  error:", "color: #0e93e0;background: #aaefe5;", error);
    if (error?.response?.status === 401) {
      localStorage.clear();
    }
    return Promise.reject(error);
  }
);

Axios.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.log("%c  error:", "color: #0e93e0;background: #aaefe5;", error);
    if (error?.response?.status === 401) {
      localStorage.clear();
    }
    console.log("err:======> ", error);
    toast.error(error.response.data.message, {
      id: error.response.data.message,
    });
    return Promise.reject(error);
  }
);

export { Axios };
