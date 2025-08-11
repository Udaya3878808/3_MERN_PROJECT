import axios from "axios";

const Api = import.meta.env.VITE_API_URL;

export const registerUser = (formData) => {
  return axios.post(`${Api}/api/auth/register`, formData, {
    withCredentials: true,
  });
};

export const loginUser = (formData) => {
  return axios.post(`${Api}/api/auth/login`, formData, {
    withCredentials: true,
  });
};

export const logoutUser = () => {
  return axios.post(
    `${Api}/api/auth/logout`,
    {},
    {
      withCredentials: true,
    }
  );
};

export const getProfile = () => {
  return axios.get(`${Api}/api/auth/profile`, {
    withCredentials: true,
  });
};
