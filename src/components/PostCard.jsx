import { useState } from 'react';
import { Card, Badge } from 'flowbite-react';
import { HiCalendar, HiEye, HiHeart, HiShare } from 'react-icons/hi';

function PostCard({ post, user }) {
  const avatarColor = user?.gender === 'male' 
    ? 'bg-gradient-to-br from-blue-500 to-blue-700' 
    : 'bg-gradient-to-br from-pink-500 to-pink-700';

  const [views, setViews] = useState(0);
  const [likes, setLikes] = useState(0);

  return (
    <Card className="hover:shadow-xl transition-shadow">
      {/* Header del post */}
      <div className="flex items-start gap-4 mb-4">
        {user && (
          <div className={`w-12 h-12 rounded-full flex-shrink-0 ${avatarColor} flex items-center justify-center text-white text-lg font-bold shadow-md`}>
            {user.name.charAt(0).toUpperCase()}
          </div>
        )}

        <div className="flex-1 min-w-0">
          {user && (
            <h3 className="font-semibold text-gray-900 truncate">{user.name}</h3>
          )}
          <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mt-1">
            <div className="flex items-center gap-1">
              <HiCalendar className="h-3 w-3" />
              <span>Publicación #{post.id}</span>
            </div>
          </div>
        </div>

        <Badge color="info" size="sm">Público</Badge>
      </div>


      

      {/* Título del post */}
      <h4 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
        {post.title}
      </h4>

      {/* Cuerpo del post */}
      <p className="text-gray-700 leading-relaxed mb-4">
        {post.body}
      </p>

      {/* Footer con estadísticas */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1 hover:text-blue-600 cursor-pointer transition-colors" onClick={() => setViews(v => v + 1)}>
            <HiEye className="h-4 w-4" />
            <span>{views} visualizaciones</span>
          </div>
          <div className="flex items-center gap-1 hover:text-red-600 cursor-pointer transition-colors" onClick={() => setLikes(l => l + 1)}>
            <HiHeart className="h-4 w-4" />
            <span>{likes} me gusta</span>
          </div>
        </div>
        <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-indigo-600 transition-colors">
          <HiShare className="h-4 w-4" />
          <span className="hidden sm:inline">Compartir</span>
        </button>
      </div>
    </Card>
  );
}

export default PostCard;