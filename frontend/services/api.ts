import axios from "axios";

// API requests use same-origin Next.js rewrites to avoid browser CORS errors.
export const api = axios.create({
  baseURL: "",
  headers: {
    "Content-Type": "application/json",
  },
});

// Keep the short-lived access token in memory.
// We will introduce HttpOnly refresh-token cookies for persistent sessions.
let accessToken: string | null = null;

export function setAccessToken(token: string | null) {
  accessToken = token;
}

export function getAccessToken() {
  return accessToken;
}

// Attach the access token to protected API requests.
api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});