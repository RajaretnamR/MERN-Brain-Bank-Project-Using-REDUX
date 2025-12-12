  
import axios from "axios";

const API = axios.create({
    baseURL: 'http://localhost:4000/api',
});

// Thought API

export const fetchThoughts = (params) => API.get("/thoughts", {params}); 
export const fetchThoughtById = (id) => API.get(`/thoughts/${id}`); 
export const createThought = (thoughtData) => API.post(`/thoughts`, thoughtData); 
export const updateThought = (id, thoughtData) => API.put(`/thoughts/${id}`, thoughtData); 
export const deleteThought = (id) => API.delete(`/thoughts/${id}`); 
export const toggleFavorite = (id) => API.patch(`/thoughts/${id}/favorite`); 
export const fetchFavorites = (id) => API.get(`thoughts/favorites/all`); 
export const fetchStats = (id) => API.get(`thoughts/stats/summary`);
