
import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api'
});

// Automatically attach JWT token to every request
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Item APIs
export const createItem = (data) => API.post('/items', data);
export const getAllItems = () => API.get('/items');
export const getLostItems = () => API.get('/items/lost');
export const getFoundItems = () => API.get('/items/found');
export const getItemById = (id) => API.get(`/items/${id}`);

export const getMyItems = () => API.get('/items/my-items');
export const deleteItem = (id) => API.delete(`/items/${id}`);
export const getItemMatches = (id) => API.get(`/items/${id}/matches`);
export const resolveItem = (id) => API.patch(`/items/${id}/resolve`);

// Authentication APIs
export const registerUser = (userData) =>
    API.post('/auth/register', userData);

export const loginUser = (userData) =>
    API.post('/auth/login', userData);

export default API;
