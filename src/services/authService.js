import api from './api';

export const authService = {
  // Verificar si el usuario existe con el ID proporcionado
  async login(userId) {
    try {
      const response = await api.get(`/users/${userId}`);
      if (response.data && response.data.id) {
        // Guardar datos del usuario en localStorage
        localStorage.setItem('user', JSON.stringify(response.data));
        localStorage.setItem('isAuthenticated', 'true');
        return { success: true, user: response.data };
      }
      return { success: false, message: 'Usuario no encontrado' };
    } catch (error) {
      return { success: false, message: 'Usuario o contraseña incorrectos' };
    }
  },

  // Cerrar sesión
  logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('isAuthenticated');
  },

  // Obtener usuario actual
  getCurrentUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Verificar si está autenticado
  isAuthenticated() {
    return localStorage.getItem('isAuthenticated') === 'true';
  }
};