// src/store/weatherSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_KEY = '95d94cc3de369bb8fad4b868754a635b';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const fetchWeather = createAsyncThunk(
  'weather/fetchWeather',
  async (city, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Error fetching weather');
    }
  }
);

const weatherSlice = createSlice({
  name: 'weather',
  initialState: { data: null, loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchWeather.fulfilled, (state, action) => { state.loading = false; state.data = action.payload; })
      .addCase(fetchWeather.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
  },
});

export default weatherSlice.reducer;
