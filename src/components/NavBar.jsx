import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { Button } from 'flowbite-react';
import { HiLogout, HiUser } from 'react-icons/hi';

function Navbar() {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo y Título */}
          <button 
            onClick={() => navigate('/users')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-black via-slate-900 to-blue-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">XYZ</span>
            </div>
            <span className="text-xl font-semibold text-gray-900 hidden sm:inline">
              Directorio de Usuarios
            </span>
          </button>

          {/* Usuario y Logout */}
          <div className="flex items-center gap-4">
            {user && (
              <div className="flex items-center gap-2 text-gray-700 bg-gray-100 px-3 py-2 rounded-lg">
                <HiUser className="h-5 w-5 text-blue-700" />
                <span className="hidden md:inline font-medium">{user.name}</span>
                <span className="md:hidden font-medium text-sm">
                  {user.name.split(' ')[0]}
                </span>
              </div>
            )}
            <Button color="failure" size="sm" onClick={handleLogout}>
              <HiLogout className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Cerrar Sesión</span>
              <span className="sm:hidden">Salir</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;