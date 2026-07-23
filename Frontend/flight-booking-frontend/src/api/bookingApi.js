import axios from "axios";

const BASE_URL =
  "http://localhost:8083/api/bookings"; // change port if needed

export const getAllBookings = async () => {
  return axios.get(BASE_URL);
};

export const getBookingById = async (
  bookingId
) => {
  return axios.get(
    `${BASE_URL}/${bookingId}`
  );
};

export const cancelBooking = async (
  bookingId
) => {
  return axios.put(
    `${BASE_URL}/${bookingId}/cancel`
  );
};

export const getBookingByReference =
  async (bookingReference) => {
    return axios.get(
      `${BASE_URL}/reference/${bookingReference}`
    );
  };

export const createBooking = (
  bookingData
) => {
  return axios.post(
    BASE_URL,
    bookingData
  );
};


export const getBookingsByUser = async (
  userId
) => {
  const response = await axios.get(
    `${BASE_URL}/user/${userId}`
  );

  return response.data;
};
