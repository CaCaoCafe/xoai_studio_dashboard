import axios from "axios";
import { getSessionReadonly } from "./session";

if (!process.env.NEXT_PUBLIC_API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL environment variable is required.");
}

/**
 * Create an axios instance for server-side requests with token from iron-session
 */
export async function createServerAxios() {
  const session = await getSessionReadonly();
  const token = session.accessToken;

  const instance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  });

  if (token) {
    instance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }

  return instance;
}

/**
 * Helper function for server-side GET requests
 */
export async function serverGet<T>(url: string, params?: Record<string, any>): Promise<T> {
  const axiosInstance = await createServerAxios();
  const res = await axiosInstance.get(url, { params });
  return res.data;
}

/**
 * Helper function for server-side POST requests
 */
export async function serverPost<T>(url: string, data?: any): Promise<T> {
  const axiosInstance = await createServerAxios();
  const res = await axiosInstance.post(url, data);
  return res.data;
}

/**
 * Helper function for server-side PUT requests
 */
export async function serverPut<T>(url: string, data?: any): Promise<T> {
  const axiosInstance = await createServerAxios();
  const res = await axiosInstance.put(url, data);
  return res.data;
}

/**
 * Helper function for server-side DELETE requests
 */
export async function serverDelete<T>(url: string): Promise<T> {
  const axiosInstance = await createServerAxios();
  const res = await axiosInstance.delete(url);
  return res.data;
}
