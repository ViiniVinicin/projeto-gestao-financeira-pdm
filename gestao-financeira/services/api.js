import Constants from "expo-constants";
import { Platform } from "react-native";

const defaultBaseUrl = Platform.select({
  android: "http://10.0.2.2:3000",
  default: "http://localhost:3000",
});

const baseUrl = Constants.expoConfig?.extra?.apiBaseUrl ?? defaultBaseUrl;

async function request(path, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    const error = new Error(data?.error ?? "Erro ao acessar a API");
    error.details = data?.details ?? [];
    error.status = response.status;
    throw error;
  }

  return data;
}

function buildQuery(filters = {}) {
  const params = new URLSearchParams();

  if (filters.month) {
    params.set("month", filters.month);
  }

  if (filters.year) {
    params.set("year", filters.year);
  }

  const query = params.toString();
  return query ? `?${query}` : "";
}

export const api = {
  baseUrl,
  health: () => request("/"),
  login: (credentials) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    }),
  getCategories: () => request("/categories"),
  createCategory: (category) =>
    request("/categories", {
      method: "POST",
      body: JSON.stringify(category),
    }),
  updateCategory: (id, category) =>
    request(`/categories/${id}`, {
      method: "PUT",
      body: JSON.stringify(category),
    }),
  deleteCategory: (id) =>
    request(`/categories/${id}`, {
      method: "DELETE",
    }),
  getTransactions: (filters) => request(`/transactions${buildQuery(filters)}`),
  createTransaction: (transaction) =>
    request("/transactions", {
      method: "POST",
      body: JSON.stringify(transaction),
    }),
  updateTransaction: (id, transaction) =>
    request(`/transactions/${id}`, {
      method: "PUT",
      body: JSON.stringify(transaction),
    }),
  deleteTransaction: (id) =>
    request(`/transactions/${id}`, {
      method: "DELETE",
    }),
};
