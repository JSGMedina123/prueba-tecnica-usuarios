import axios from 'axios';

// URL base del backend Laravel. Se puede sobreescribir con VITE_API_URL en .env
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

export const listarUsuarios = (params = {}) =>
  api.get('/usuarios', { params }).then((res) => res.data);

export const obtenerUsuario = (id) =>
  api.get(`/usuarios/${id}`).then((res) => res.data);

export const crearUsuario = (payload) =>
  api.post('/usuarios', payload).then((res) => res.data);

export const actualizarUsuario = (id, payload) =>
  api.put(`/usuarios/${id}`, payload).then((res) => res.data);

export const eliminarUsuario = (id) =>
  api.delete(`/usuarios/${id}`).then((res) => res.data);

export default api;
