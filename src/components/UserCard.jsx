import { useNavigate } from 'react-router-dom';
import { Card, Badge } from 'flowbite-react';
import { HiMail, HiUser } from 'react-icons/hi';
import { FaMale, FaFemale } from 'react-icons/fa';
import { FcBusinessman, FcBusinesswoman } from 'react-icons/fc';

function UserCard({ user }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/users/${user.id}/posts`);
  };

  // Determinar el color de fondo según el género
  const avatarColor = user.gender === 'male' 
    ? 'bg-gradient-to-br from-blue-400 to-blue-600' 
    : 'bg-gradient-to-br from-pink-400 to-pink-600';

  return (
    <Card 
      className="hover:shadow-lg transition-shadow cursor-pointer"
      onClick={handleClick}
    >
      <div className="flex flex-col items-center pb-4">
        {/* Avatar con icono */}
        <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-3 shadow-lg">
          {user.gender === 'male' ? (
            <FcBusinessman className="w-16 h-16" />
          ) : (
            <FcBusinesswoman className="w-16 h-16" />
          )}
        </div>

        {/* Nombre */}
        <h5 className="text-xl font-bold text-gray-900 text-center mb-1">
          {user.name}
        </h5>

        {/* Correo */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
          <HiMail className="h-4 w-4" />
          <span className="truncate max-w-full">{user.email}</span>
        </div>

        {/* Status  */}
        <div className="flex gap-2 flex-wrap justify-center">
          <Badge color={user.status === 'active' ? 'success' : 'gray'}>
            {user.status === 'active' ? '🟢 Activo' : '⚫ Inactivo'}
          </Badge>
          <Badge color="info">
            {user.gender === 'male' ? (
              <>
                <FaMale className="inline mr-1" />
                Masculino
              </>
            ) : (
              <>
                <FaFemale className="inline mr-1" />
                Femenino
              </>
            )}
          </Badge>
        </div>

        {/* ID del usuario */}
        <div className="mt-3 text-xs text-gray-500">
          ID: {user.id}
        </div>
      </div>
    </Card>
  );
}

export default UserCard;