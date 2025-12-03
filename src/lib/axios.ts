import axios, { InternalAxiosRequestConfig } from "axios";

if (!process.env.NEXT_PUBLIC_API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL environment variable is required.");
}

const NGROK_SKIP_BROWSER_WARNING_HEADER = "69420";
const TOKEN_COOKIE_NAME = "auth.token";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
});

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;

  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return parts.pop()?.split(";").shift() || null;
  }
  return null;
}

function getAccessToken(): string | null {
  return getCookie(TOKEN_COOKIE_NAME);
}

axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getAccessToken();

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Add ngrok header if needed (in development)
    if (config.headers) {
      config.headers["ngrok-skip-browser-warning"] =
        NGROK_SKIP_BROWSER_WARNING_HEADER;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    // If 401, redirect to login
    if (error.response?.status === 401) {
      if (typeof window !== "undefined") {
        const currentPath = window.location.pathname;
        const redirectPath = currentPath.startsWith("/") ? currentPath : "/";
        window.location.href =
          "/dang-nhap?redirect=" + encodeURIComponent(redirectPath);
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
