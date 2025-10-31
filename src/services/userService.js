import api from './api';

export const userService = {
  // Obtener todos los usuarios
  async getUsers(page = 1, perPage = 20) {
    try {
      const response = await api.get(`/users?page=${page}&per_page=${perPage}`);
      console.log('Respuesta API:', response.data); // Para debug
      return response.data;
    } catch (error) {
      console.error('Error al obtener usuarios:', error);
      throw error;
    }
  },

  // Obtener un usuario por ID
  async getUserById(userId) {
    try {
      const response = await api.get(`/users/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener usuario:', error);
      throw error;
    }
  },

  // Crear un nuevo usuario
  async createUser(userData) {
    try {
      const response = await api.post('/users', userData);
      return response.data;
    } catch (error) {
      console.error('Error al crear usuario:', error);
      throw error;
    }
  },

  // Buscar usuarios por filtros
  async searchUsers(filters) {
    try {
      let queryParams = '?';
      if (filters.name) queryParams += `name=${filters.name}&`;
      if (filters.email) queryParams += `email=${filters.email}&`;
      if (filters.gender) queryParams += `gender=${filters.gender}&`;
      if (filters.status) queryParams += `status=${filters.status}&`;
      
      const response = await api.get(`/users${queryParams}`);
      return response.data;
    } catch (error) {
      console.error('Error al buscar usuarios:', error);
      throw error;
    }
  }
};