import axios from "axios";

const API_URL = "http://localhost:8087/api/aircraft";
// change port if Master Service uses another port

export const getAllAircraft = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const getAircraftById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const createAircraft = async (data) => {
  const response = await axios.post(API_URL, data);
  return response.data;
};

export const updateAircraft = async (id, data) => {
  const response = await axios.put(`${API_URL}/${id}`, data);
  return response.data;
};

export const deleteAircraft = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};
