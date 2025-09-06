//NOTE -  Don't Change the BASE URL LINK

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const API_URL = `${BASE_URL}`;

export const API = {
  BASE: API_URL,
  AUTH: `${API_URL}/v1/auth`,
  REFRESH: `${API_URL}/v1/token/refresh`,
  USER: `${API_URL}/v1/register/`,
  LOGOUT: `${API_URL}/v1/logout/`,
  DASHBOARD: `${API_URL}/v1/dashboard/`,
  TRANSACTIONS: `${API_URL}/v1/transactions/all`,
};
