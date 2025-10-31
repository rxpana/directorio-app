import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { postService } from '../services/postService';
import { userService } from '../services/userService';
import PostCard from '../components/PostCard';
import PostForm from '../components/PostForm';
import { Button, Spinner, Card, Badge, TextInput, Select } from 'flowbite-react';
import { HiArrowLeft, HiPlus, HiSearch, HiEye, HiHeart, HiTrendingUp } from 'react-icons/hi';

function UserPosts() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('recent');

  useEffect(() => {
    loadUserAndPosts();
  }, [userId]);

  useEffect(() => {
    filterAndSortPosts();
  }, [searchTerm, sortOrder, posts]);

  const loadUserAndPosts = async () => {
    try {
      setLoading(true);
      const [userData, postsData] = await Promise.all([
        userService.getUserById(userId),
        postService.getUserPosts(userId)
      ]);
      
      setUser(userData);
      setPosts(postsData);
      setFilteredPosts(postsData);
    } catch (error) {
      console.error('Error al cargar datos:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortPosts = () => {
    let filtered = [...posts];

    // Filtrar por búsqueda
    if (searchTerm) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.body.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Ordenar
    if (sortOrder === 'recent') {
      filtered.sort((a, b) => b.id - a.id);
    } else if (sortOrder === 'oldest') {
      filtered.sort((a, b) => a.id - b.id);
    }

    setFilteredPosts(filtered);
  };

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]);
    setShowModal(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="text-center">
          <Spinner size="xl" />
          <p className="mt-4 text-gray-600">Cargando información...</p>
        </div>
      </div>
    );
  }

  // Avatar color según género
  const avatarColor = user?.gender === 'male' 
    ? 'bg-gradient-to-br from-blue-500 to-blue-700' 
    : 'bg-gradient-to-br from-pink-500 to-pink-700';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center text-sm text-gray-600">
            <button 
              onClick={() => navigate('/users')}
              className="hover:text-indigo-600 transition-colors"
            >
              Directorio de Usuarios
            </button>
            <span className="mx-2">&gt;</span>
            <span className="text-gray-900 font-medium">Perfil de Usuario</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Botón Volver */}
        <Button 
          color="gray" 
          onClick={() => navigate('/users')} 
          className="mb-6"
          size="sm"
        >
          <HiArrowLeft className="mr-2 h-4 w-4" />
          Volver al Directorio
        </Button>

        {/* Card de Perfil de Usuario */}
        {user && (
          <Card className="mb-8 shadow-lg">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              {/* Avatar con indicador de estado */}
              <div className="relative">
                <div className={`w-24 h-24 rounded-full ${avatarColor} flex items-center justify-center text-white text-4xl font-bold shadow-lg`}>
                  {user.name.charAt(0).toUpperCase()}
                </div>
                {/* Indicador de estado (punto verde o gris) */}
                <div className={`absolute bottom-0 right-0 w-7 h-7 ${
                  user.status === 'active' ? 'bg-green-500' : 'bg-gray-400'
                } border-4 border-white rounded-full`}></div>
              </div>

              {/* Información del usuario */}
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-2xl font-bold text-gray-900 mb-1">{user.name}</h1>
                <p className="text-gray-600 mb-3">{user.email}</p>
                
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  <Badge color={user.gender === 'male' ? 'info' : 'pink'} size="sm">
                    👤 {user.gender === 'male' ? 'Masculino' : 'Femenino'}
                  </Badge>
                  <Badge color={user.status === 'active' ? 'success' : 'gray'} size="sm">
                    {user.status === 'active' ? '🟢 Activo' : '⚫ Inactivo'}
                  </Badge>
                  <Badge color="purple" size="sm">
                    🔒 ID: {user.id}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Estadísticas */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 text-blue-600 mb-1">
                  <HiSearch className="w-5 h-5" />
                  <span className="text-2xl font-bold">{posts.length}</span>
                </div>
                <p className="text-sm text-gray-600">Publicaciones</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 text-gray-600 mb-1">
                  <HiEye className="w-5 h-5" />
                  <span className="text-2xl font-bold">{posts.length * 127}</span>
                </div>
                <p className="text-sm text-gray-600">Visualizaciones</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 text-red-600 mb-1">
                  <HiHeart className="w-5 h-5" />
                  <span className="text-2xl font-bold">{posts.length * 42}</span>
                </div>
                <p className="text-sm text-gray-600">Me gusta</p>
              </div>
            </div>
          </Card>
        )}

        {/* Header de Publicaciones */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Publicaciones</h2>
            <p className="text-gray-600 text-sm mt-1">
              {filteredPosts.length} de {posts.length} publicaciones
            </p>
          </div>
        <Button onClick={() => setShowModal(true)} className="bg-gradient-to-r from-black via-slate-900 to-blue-700 hover:from-black hover:via-slate-800 hover:to-blue-600">
            <HiPlus className="mr-2 h-5 w-5" />
            Nueva Publicación
          </Button>
        </div>

        {/* Barra de búsqueda y filtros */}
        <Card className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextInput
              icon={HiSearch}
              placeholder="Buscar publicaciones..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="recent">Más recientes</option>
              <option value="oldest">Más antiguas</option>
            </Select>
          </div>
        </Card>

        {/* Lista de Posts */}
        {filteredPosts.length > 0 ? (
          <div className="space-y-4">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} user={user} />
            ))}
          </div>
        ) : posts.length === 0 ? (
          <Card className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <HiSearch className="w-16 h-16 mx-auto" />
            </div>
            <p className="text-gray-500 text-lg mb-4">Este usuario aún no tiene publicaciones</p>
            <Button onClick={() => setShowModal(true)} className="bg-blue-600">
              <HiPlus className="mr-2 h-5 w-5" />
              Crear la primera publicación
            </Button>
          </Card>
        ) : (
          <Card className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">No se encontraron publicaciones con ese criterio</p>
            <Button onClick={() => setSearchTerm('')} color="gray">
              Limpiar búsqueda
            </Button>
          </Card>
        )}
      </div>

      {/* popup para crear post */}
      {showModal && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowModal(false)}
        >
          <div 
            className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-900">Crear Nueva Publicación</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors text-2xl"
              >
                ×
              </button>
            </div>
            <div className="p-6">
              <PostForm 
                userId={userId} 
                onPostCreated={handlePostCreated} 
                onCancel={() => setShowModal(false)} 
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserPosts;