import api from './api';

export const postService = {
  // Obtener posts de un usuario
  async getUserPosts(userId) {
    try {
      const response = await api.get(`/users/${userId}/posts`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener posts:', error);
      throw error;
    }
  },

  // Crear un nuevo post
  async createPost(userId, postData) {
    try {
      const response = await api.post(`/users/${userId}/posts`, postData);
      return response.data;
    } catch (error) {
      console.error('Error al crear post:', error);
      throw error;
    }
  }
};