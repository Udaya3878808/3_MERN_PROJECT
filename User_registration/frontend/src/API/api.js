import axios from "axios";

const Api = import.meta.env.VITE_API_URL;

export const registerAPI = (formData) => {
  return axios.post(`${Api}/api/auth/register`, formData);
};

export const loginAPI = (formData) => {
  return axios.post(`${Api}/api/auth/login`, formData);
};
export const forgotPasswordAPI = (formData) => {
  return axios.post(`${Api}/api/auth/forgot-password`, formData);
};

export const resetPasswordAPI = (token, formData) => {
  return axios.post(`${Api}/api/auth/reset-password/${token}`, formData);
};

export const userProfile = (token) => {
  return axios.get(`${Api}/api/auth/profile`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const manualResetPasswordAPI = (formData,token) => {
  return axios.post(`${Api}/api/auth/change-password`,formData,{
    headers:{
      Authorization:`Bearer ${token}`,
       "Content-Type": "application/json"
    }
  })
}
