import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:5000/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

import { UserAuth } from "./store/store";

let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Avoid infinite loops by checking a retry flag
    if (error.response?.status === 401 && !originalRequest._retry) {
      // Don't refresh if the request was specifically login/logout/register
      const url = originalRequest.url ?? "";
      if (url.includes("/auth/login") || url.includes("/auth/logout") || url.includes("/auth/admin/register")) {
        return Promise.reject(error);
      }

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return api(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshUrl = `${import.meta.env.VITE_API_URL ?? "http://localhost:5000/api"}/auth/refresh`;
        const response = await axios.post(
          refreshUrl,
          {},
          { withCredentials: true }
        );

        const newAccessToken = response.data.data.accessToken;
        localStorage.setItem("access_token", newAccessToken);

        // Update Authorization header for defaults and original request
        api.defaults.headers.common["Authorization"] = `Bearer ${newAccessToken}`;
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        // Update Zustand store token and user
        const currentAuth = UserAuth.getState();
        if (currentAuth.user) {
          currentAuth.login(currentAuth.user, newAccessToken);
        }

        processQueue(null, newAccessToken);
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        // Clear tokens and log out the user on refresh failure
        UserAuth.getState().logout();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export const getApiErrorMessage = (error: unknown) => {
  if (typeof error === "object" && error !== null && "response" in error) {
    const response = (error as { response?: { data?: { message?: string; errors?: string[] } | string } }).response;
    const data = response?.data;

    if (typeof data === "string") {
      return data || "Something went wrong";
    }

    const errors = data?.errors;

    if (errors?.length) {
      return errors.join(", ");
    }

    return data?.message ?? "Something went wrong";
  }

  return error instanceof Error ? error.message : "Something went wrong";
};

export default api;
