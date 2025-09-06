import axios from "axios";

const API_URL = "http://localhost:8000"; // backend FastAPI

export const getSongs = async () => {
  const res = await axios.get(`${API_URL}/songs`);
  return res.data;
};

export const createSong = async (song) => {
  const res = await axios.post(`${API_URL}/songs`, song);
  return res.data;
};

export const deleteSong = async (id) => {
  const res = await axios.delete(`${API_URL}/songs/${id}`);
  return res.data;
};
