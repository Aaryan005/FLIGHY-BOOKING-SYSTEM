import axios from "axios";

const BASE_URL =
  "http://localhost:8087/api/airports";

export const getAllAirports = async () => {
  const response = await axios.get(
    BASE_URL
  );

  return response.data;
};

export const getAirportById = async (
  airportId
) => {
  const response = await axios.get(
    `${BASE_URL}/${airportId}`
  );

  return response.data;
};

export const addAirport = async (
  airportData
) => {
  const response = await axios.post(
    BASE_URL,
    airportData
  );

  return response.data;
};

export const updateAirport = async (
  airportId,
  airportData
) => {

  console.log(
    `${BASE_URL}/${airportId}`
  );

  const response = await axios.put(
    `${BASE_URL}/${airportId}`,
    airportData
  );

  return response.data;
};

export const deleteAirport = async (
  airportId
) => {
  const response = await axios.delete(
    `${BASE_URL}/${airportId}`
  );

  return response.data;
};