import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api', // change if backend port is different
});

export const getRecipes = async (page = 1, limit = 15) => {
  const res = await api.get('/recipes', { params: { page, limit } });
  return res.data;
};

export const searchRecipes = async (filters) => {
  const res = await api.get('/recipes/search', { params: filters });
  return res.data.data || [];
};