import axios from "axios";

const BASE_URL =
    "http://localhost:8081/api/users";

export const registerUser =
    async (userData) => {

        return axios.post(
            `${BASE_URL}/register`,
            userData
        );
    };

export const loginUser = async (userData) => {
  return axios.post(
    `${BASE_URL}/login`,
    userData
  );
};

export const getProfile = async (userId) => {
  return axios.get(
    `${BASE_URL}/profile/${userId}`
  );
};

export const uploadProfileImage = (
  userId,
  file
) => {

  const formData =
    new FormData();

  formData.append(
    "file",
    file
  );

  return axios.post(
    `http://localhost:8081/api/users/${userId}/profile-image`,
    formData,
    {
      headers: {
        "Content-Type":
          "multipart/form-data",
      },
    }
  );
};

export const updateProfile = (
  userId,
  data
) => {

  return axios.put(
    `${BASE_URL}/profile/${userId}`,
    data
  );

};