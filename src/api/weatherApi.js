// src/api/weatherApi.js
import axios from 'axios';

const API_KEY = '4340d3e479b1525fb9ff597095da6deb';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const fetchWeather = (city) => {
  return axios.get(`${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`);
};
