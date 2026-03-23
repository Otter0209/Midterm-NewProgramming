import api from "../api/axios";


export const getProductById = (id) => api.get(`/products/${id}`);
export const createProduct = (data) => api.post("/products", data);
export const updateProduct = (id, data) => api.put(`/products/${id}`, data);
export const deleteProduct = (id) => api.delete(`/products/${id}`);
export const getProducts = (search = "", category = "") => {
  let url = "/products?";
  if (search) url += `search=${search}&`;
  if (category) url += `category=${category}`;
  return api.get(url);
};
