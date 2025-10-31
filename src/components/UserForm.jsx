import { useState } from 'react';
import { userService } from '../services/userService';
import { validateUser } from '../utils/validators';
import { Button, Label, TextInput, Select, Alert } from 'flowbite-react';
import { HiPlus } from 'react-icons/hi';

function UserForm({ onUserCreated, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    gender: '',
    status: ''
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

    const validation = validateUser(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setLoading(true);
    try {
      const newUser = await userService.createUser(formData);
      setSuccessMessage('¡Usuario creado exitosamente!');
      setTimeout(() => {
        onUserCreated(newUser);
      }, 1500);
    } catch (error) {
      console.error('Error:', error);
      setErrors({ general: 'Error al crear usuario. Por favor intenta nuevamente.' });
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

      {/* Nombre completo */}
      <div>
        <Label htmlFor="name" className="mb-2 block">
          Nombre completo <span className="text-red-600">*</span>
        </Label>
        <TextInput
          id="name"
          type="text"
          placeholder="Ingresa el nombre completo"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          color={errors.name ? 'failure' : 'gray'}
          helperText={errors.name}
        />
      </div>

      {/* Correo electrónico */}
      <div>
        <Label htmlFor="email" className="mb-2 block">
          Correo electrónico <span className="text-red-600">*</span>
        </Label>
        <TextInput
          id="email"
          type="email"
          placeholder="usuario@ejemplo.com"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
          color={errors.email ? 'failure' : 'gray'}
          helperText={errors.email}
        />
      </div>

      {/* Género */}
      <div>
        <Label htmlFor="gender" className="mb-2 block">
          Género <span className="text-red-600">*</span>
        </Label>
        <Select
          id="gender"
          value={formData.gender}
          onChange={(e) => handleChange('gender', e.target.value)}
          color={errors.gender ? 'failure' : 'gray'}
        >
          <option value="">Selecciona el género</option>
          <option value="male">Masculino</option>
          <option value="female">Femenino</option>
        </Select>
        {errors.gender && (
          <p className="mt-1 text-sm text-red-600">{errors.gender}</p>
        )}
      </div>

      {/* Estado */}
      <div>
        <Label htmlFor="status" className="mb-2 block">
          Estado <span className="text-red-600">*</span>
        </Label>
        <Select
          id="status"
          value={formData.status}
          onChange={(e) => handleChange('status', e.target.value)}
          color={errors.status ? 'failure' : 'gray'}
        >
          <option value="">Selecciona el estado</option>
          <option value="active">Activo</option>
          <option value="inactive">Inactivo</option>
        </Select>
        {errors.status && (
          <p className="mt-1 text-sm text-red-600">{errors.status}</p>
        )}
      </div>

      {/* Botones */}
      <div className="flex gap-3 pt-6">
        <Button color="failure" onClick={onCancel} disabled={loading} className="flex-1">
          Cancelar
        </Button>
        <Button 
          type="submit" 
          disabled={loading}
          className="flex-1 bg-blue-600 hover:bg-blue-700"
        >
          {loading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Creando...</span>
            </div>
          ) : (
            <>
              <HiPlus className="mr-2 h-4 w-4" />
              Crear Usuario
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

export default UserForm;