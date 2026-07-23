import axios from "axios";

const BASE_URL =
  "http://localhost:8086/api/pricing";

export const getAllServices = () => {
  return axios.get(BASE_URL);
};


export const getAllPricing = () => {
  return axios.get(BASE_URL);
};

export const createPricing = (data) => {
  return axios.post(
    BASE_URL,
    data
  );
};

export const updatePricing = (
  id,
  data
) => {
  return axios.put(
    `${BASE_URL}/${id}`,
    data
  );
};

export const deletePricing = (id) => {
  return axios.delete(
    `${BASE_URL}/${id}`
  );
};