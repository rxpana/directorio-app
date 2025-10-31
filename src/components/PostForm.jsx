import { useState } from 'react';
import { postService } from '../services/postService';
import { validatePost } from '../utils/validators';
import { Button, Label, TextInput, Textarea, Alert } from 'flowbite-react';
import { HiPlus } from 'react-icons/hi';

function PostForm({ userId, onPostCreated, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    body: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage('');

    const validation = validatePost(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setLoading(true);
    try {
      const newPost = await postService.createPost(userId, formData);
      setSuccessMessage('¡Post creado exitosamente!');
      setTimeout(() => {
        onPostCreated(newPost);
      }, 1500);
    } catch (error) {
      console.error('Error:', error);
      setErrors({ general: 'Error al crear post. Por favor intenta nuevamente.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {successMessage && (
        <Alert color="success">
          <span className="font-medium">{successMessage}</span>
        </Alert>
      )}

      {errors.general && (
        <Alert color="failure">{errors.general}</Alert>
      )}

      {/* Título */}
      <div>
        <div className="flex justify-between mb-2">
          <Label htmlFor="title">
            Título <span className="text-red-600">*</span>
          </Label>
          <span className={`text-xs ${formData.title.length > 40 ? 'text-red-600 font-bold' : 'text-gray-500'}`}>
            {formData.title.length}/40 caracteres
          </span>
        </div>
        <TextInput
          id="title"
          type="text"
          placeholder="Escribe el título del post..."
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          color={errors.title ? 'failure' : 'gray'}
          helperText={errors.title}
          maxLength={40}
        />
        {formData.title.trim() && /^\d+$/.test(formData.title.trim()) && (
          <p className="mt-1 text-xs text-yellow-600">
            ⚠️ El título no puede contener únicamente números
          </p>
        )}
      </div>

      {/* Contenido */}
      <div>
        <div className="flex justify-between mb-2">
          <Label htmlFor="body">
            Contenido <span className="text-red-600">*</span>
          </Label>
          <span className={`text-xs ${formData.body.length > 200 ? 'text-red-600 font-bold' : 'text-gray-500'}`}>
            {formData.body.length}/200 caracteres
          </span>
        </div>
        <Textarea
          id="body"
          rows={6}
          placeholder="Escribe el contenido del post..."
          value={formData.body}
          onChange={(e) => handleChange('body', e.target.value)}
          color={errors.body ? 'failure' : 'gray'}
          helperText={errors.body}
          maxLength={200}
        />
      </div>

      {/* Información */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800">
        <p className="font-semibold mb-1">📋 Requisitos:</p>
        <ul className="list-disc list-inside space-y-1 text-xs">
          <li>Título: máximo 40 caracteres, no solo números</li>
          <li>Contenido: máximo 200 caracteres</li>
        </ul>
      </div>

      {/* Botones */}
      <div className="flex gap-3 pt-4">
        <Button 
          color="fealure" 
          onClick={onCancel} 
          disabled={loading}
          className="flex-1"
        >
          Cancelar
        </Button>
        <Button 
          type="submit" 
          disabled={loading}
          className="flex-1 bg-gradient-to-r from-black via-slate-900 to-blue-700 hover:from-black hover:via-slate-800 hover:to-blue-600 focus:ring-4 focus:ring-blue-300"
        >
          {loading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Creando...</span>
            </div>
          ) : (
            <>
              <HiPlus className="mr-2 h-4 w-4" />
              Crear Post
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

export default PostForm;