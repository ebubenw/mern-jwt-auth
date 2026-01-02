import axios from "axios";
import queryClient from "./queryClient";
import { navigate } from "../lib/navigation";

const options = {
  baseURL: import.meta.env.VITE_APP_URL || "http://localhost:4004",
  withCredentials: true,
};

const TokenRefreshClient = axios.create(options);
TokenRefreshClient.interceptors.response.use((response) => response.data);

const API = axios.create(options);

API.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const { config } = error;
    if (error.response) {
      const { status, data } = error.response;

      //TRY TO REFRESH ACCESS TOKEN BTS
      if (status === 401 && data.errorCode === "InvalidAccessToken") {
        try {
          await TokenRefreshClient.get("/auth/refresh");
          return TokenRefreshClient(config);
        } catch (err) {
          queryClient.clear();
          navigate("/login", {
            state: {
              redirectUrl: window.location.pathname,
            },
          });
        }
      }

      return Promise.reject({ status, ...data });
    }
    return Promise.reject(error);
  }
);

export default API;
