import axios from "axios";

const BASE_URL =
  "http://localhost:8084/api/tickets";

export const getTicketByBooking = async (
  bookingId
) => {
  const response = await axios.get(
    `${BASE_URL}/booking/${bookingId}`
  );

  return response.data;
};

export const downloadTicketPdf = async (
  bookingId
) => {

  const response = await axios.get(
    `http://localhost:8084/api/tickets/booking/${bookingId}/pdf`,
    {
      responseType: "blob",
    }
  );

  return response.data;
};

export const getTicketByPnr =
  async (pnr) => {

    const response =
      await axios.get(
        `${BASE_URL}/pnr/${pnr}`
      );

    return response.data;
  };