// src/pages/Home.jsx
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import { fetchWeather } from '../store/weatherSlice';

const Home = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.weather);

  const handleSearch = (city) => {
    dispatch(fetchWeather(city));
  };

  return (
    <div>
      <SearchBar onSearch={handleSearch} />
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      <WeatherCard weather={data} />
    </div>
  );
};

export default Home;
