const API_URL = import.meta.env.VITE_API_URL || "";

const request = async (url, options) => {
  const response = await fetch(`${API_URL}${url}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
};

export const getItems = (params = {}) => {
  const query = new URLSearchParams(
    Object.entries(params).filter(([, value]) => value)
  );
  return request(`/api/items${query.toString() ? `?${query}` : ""}`);
};

export const getItemById = (id) => request(`/api/items/${id}`);
export const createItem = (item) =>
  request("/api/items", { method: "POST", body: JSON.stringify(item) });
export const updateItem = (id, updates) =>
  request(`/api/items/${id}`, { method: "PUT", body: JSON.stringify(updates) });
export const deleteItem = (id) =>
  request(`/api/items/${id}`, { method: "DELETE" });
