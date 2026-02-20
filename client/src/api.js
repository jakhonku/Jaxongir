import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

export const getMaqoms = () => api.get('/maqoms');
export const getMaqom = (id) => api.get(`/maqoms/${id}`);

export default api;
