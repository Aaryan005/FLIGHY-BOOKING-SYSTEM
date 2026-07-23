import axios from "axios";

const API_URL = "http://localhost:8087/api/schedules";

export const getAllSchedules = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createSchedule = async (schedule) => {
  const response = await axios.post(API_URL, schedule);
  return response.data;
};

export const updateSchedule = async (id, schedule) => {
  const response = await axios.put(
    `${API_URL}/${id}`,
    schedule
  );
  return response.data;
};

export const deleteSchedule = async (id) => {
  const response = await axios.delete(
    `${API_URL}/${id}`
  );
  return response.data;
};