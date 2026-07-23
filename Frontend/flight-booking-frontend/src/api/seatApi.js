import axios from "axios";

const BASE_URL =
  "http://localhost:8085/api/seats";

export const getSeatsByFlight = async (
  flightId
) => {
  const response = await axios.get(
    `${BASE_URL}/flight/${flightId}`
  );

  return response.data;
};

export const getSeatSummary = async (
  flightId
) => {
  const response = await axios.get(
    `${BASE_URL}/summary/${flightId}`
  );

  return response.data;
};