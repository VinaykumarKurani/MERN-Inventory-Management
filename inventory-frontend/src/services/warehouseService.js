import api from "./api";

// GET all warehouses
export const getWarehouses = () => {
  return api.get("/warehouses");
};
