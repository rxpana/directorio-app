import { useState, useEffect } from 'react';
import { userService } from '../services/userService';
import UserCard from '../components/UserCard';
import SearchBar from '../components/SearchBar';
import UserForm from '../components/UserForm';
import { Button, Spinner, Card } from 'flowbite-react';
import { HiPlus, HiX } from 'react-icons/hi';

function Users() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await userService.getUsers(1, 50);
      console.log('Usuarios cargados:', data);
      setUsers(data);
      setFilteredUsers(data);
    } catch (error) {
      console.error('Error al cargar usuarios:', error);
      setError('Error al cargar los usuarios. Por favor intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (filters) => {
    let filtered = users;

    if (filters.name) {
      filtered = filtered.filter(user =>
        user.name.toLowerCase().includes(filters.name.toLowerCase())
      );
    }

    if (filters.email) {
      filtered = filtered.filter(user =>
        user.email.toLowerCase().includes(filters.email.toLowerCase())
      );
    }

    if (filters.gender) {
      filtered = filtered.filter(user => user.gender === filters.gender);
    }

    if (filters.status) {
      filtered = filtered.filter(user => user.status === filters.status);
    }

    setFilteredUsers(filtered);
  };

  const handleUserCreated = (newUser) => {
    setUsers([newUser, ...users]);
    setFilteredUsers([newUser, ...filteredUsers]);
    setShowModal(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="text-center">
          <Spinner size="xl" />
          <p className="mt-4 text-gray-600">Cargando usuarios...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <Button onClick={loadUsers}>Reintentar</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Directorio de Usuarios</h1>
              <p className="text-gray-600 mt-1">Total de usuarios: {filteredUsers.length}</p>
            </div>
            
          <Button 
            onClick={() => setShowModal(true)}
            size="lg"
            className="bg-gradient-to-r from-black via-slate-900 to-blue-700 hover:from-black hover:via-slate-800 hover:to-blue-600"
          >
              <HiPlus className="mr-2 h-5 w-5" />
              Nuevo Usuario
            </Button>
          </div>

          <SearchBar onSearch={handleSearch} />
        </div>

        {filteredUsers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-500 text-lg mb-4">No se encontraron usuarios</p>
            <Button onClick={() => handleSearch({})} color="gray">
              Limpiar filtros
            </Button>
          </div>
        )}
      </div>

      {/* Abrir el PopUp */}
      {showModal && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowModal(false)}
        >
          <div 
            className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Titulo del PopUp */}
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-900">Crear Nuevo Usuario</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <HiX className="w-6 h-6" />
              </button>
            </div>

            {/* Body del modal */}
            <div className="p-6">
              <UserForm 
                onUserCreated={handleUserCreated} 
                onCancel={() => setShowModal(false)} 
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Users;