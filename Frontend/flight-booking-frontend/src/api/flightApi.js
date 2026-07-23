import axios from "axios";

const BASE_URL = "http://localhost:8082/api/flights";

export const getAllFlights = async () => {
  const response = await axios.get(BASE_URL);
  return response.data;
};

export const getFlightById = async (flightId) => {
  const response = await axios.get(
    `${BASE_URL}/${flightId}`
  );
  return response.data;
};

export const generateFlights = async () => {
  const response = await axios.post(
    `${BASE_URL}/generate`
  );
  return response.data;
};

export const searchFlights = async (
  sourceAirportId,
  destinationAirportId,
  flightDate
) => {

  const response = await axios.get(
    `${BASE_URL}/search`,
    {
      params: {
        sourceAirportId,
        destinationAirportId,
        flightDate,
      },
    }
  );

  return response.data;
};
