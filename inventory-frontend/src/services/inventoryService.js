import api from "./api";

export const getInventory = () => {
  return api.get("/inventory");
};

export const createInventory = (data) => {
  return api.post("/inventory", data);
};

export const updateInventory = (id, data) => {
  return api.put(`/inventory/${id}`, data);
};

export const deleteInventory = (id) => {
  return api.delete(`/inventory/${id}`);
};
