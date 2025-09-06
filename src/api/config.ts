import axios, { type AxiosRequestConfig } from "axios";
import { API_URL } from "../constants/api";
import {
  getAccessToken,
  saveTokens,
  clearTokens,
  refreshTokens,
} from "../utils/tokens";
import { handleAPIError } from "../utils/errorHandler";

const HTTP = axios.create({
  baseURL: API_URL,
});

// Token utility functions

HTTP.interceptors.request.use(
  async (config) => {
    const { url } = config;

    if (url?.includes("/auth")) {
      return config;
    }

    config.headers.Authorization = `Bearer ${getAccessToken()}`;

    return config;
  },
  (error) => Promise.reject(error)
);

HTTP.interceptors.response.use(
  (res) => {
    console.log("response from config", res);
    const { url } = res.config;
    const { data } = res;
    if (url?.includes("auth")) {
      if (!data?.user) {
        console.error("Invalid user data in login response:", data);
        return res;
      }

      console.log("data", data);

      const user = {
        id: data.user._id,
        address: data.user.address,
        country: data.user.country,
        email: data.user.email,
        firstname: data.user.firstname,
        middlename: data.user.middlename,
        lastname: data.user.lastname,
        phone: data.user.phone,
        profile: data.user.profile,
        role: data.user.role,
      };
      saveTokens(
        data.access_token,
        data.refresh_token,
        JSON.stringify(user),
        user.email
      );
    }
    return res;
  },
  async (err) => {
    // Use the centralized error handler
    const structuredError = handleAPIError(err);
    console.log("API Error:", structuredError);

    // Handle token refresh for 401 with token_not_valid
    if (
      (console.log("err.response", err.response),
      err.response?.status === 401 &&
        err?.response?.data?.message !== "invalid refresh token")
    ) {
      console.log("Calling refresh tokens from HTTP response interceptors");
      try {
        await refreshTokens();
        return HTTP.request(err.config as AxiosRequestConfig);
      } catch (refreshError) {
        console.log("Refresh error:", refreshError);
        clearTokens();
        // window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    } else if (
      err.response?.status === 401 &&
      err?.response?.data?.message === "invalid refresh token"
    ) {
      // Clear tokens for other 401 errors
      clearTokens();
      return Promise.reject(err);
    }

    // For all other errors, return the structured error
    return Promise.reject(structuredError);
  }
);

export default HTTP;
