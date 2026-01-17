import api from "./api";

export const getMovements = () =>
  api.get("/inventory/movements");

export const createMovement = (data) =>
  api.post("/inventory/movements", data);

export const updateMovement = (id, data) =>
  api.put(`/inventory/movements/${id}`, data);

export const deleteMovement = (id) =>
  api.delete(`/inventory/movements/${id}`);
