import axios from "axios";

const API_URL = "http://localhost:8087/api/routes";

export const getAllRoutes = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createRoute = async (route) => {
  const response = await axios.post(API_URL, route);
  return response.data;
};

export const updateRoute = async (id, route) => {
  const response = await axios.put(`${API_URL}/${id}`, route);
  return response.data;
};

export const deleteRoute = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};

export const getRouteById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};