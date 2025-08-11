import axios from "axios";

const Api = import.meta.env.VITE_API_URL;

export const weatherSearch = (city) => {
  return axios.get(`${Api}/api/weather/${city}`, {
    withCredentials: true,
  });
};

export const SearchHistory = () => {
  return axios.get(`${Api}/api/weather/weather-history`, {
    withCredentials: true,
  });
};

export const CityFromHistory = (city) => {
  return axios.get(`${Api}/api/weather/weather-history?city=${city}`, {
    withCredentials: true,
  });
};

export const deleteHistory = (id) => {
  return axios.delete(`${Api}/api/weather/weather-history/${id}`, {
    withCredentials: true,
  });
};
