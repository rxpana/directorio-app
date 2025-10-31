import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { Button, Label, TextInput, Alert } from 'flowbite-react';
import { HiLockClosed, HiUser, HiInformationCircle } from 'react-icons/hi';
import { HiBuildingOffice2 } from 'react-icons/hi2';

function Login() {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validar que usuario y contraseña sean iguales
    if (userId !== password) {
      setError('El usuario y la contraseña deben ser iguales (usar el ID de usuario)');
      setLoading(false);
      return;
    }

    // Intentar hacer login
    const result = await authService.login(userId);
    
    if (result.success) {
      navigate('/users');
    } else {
      setError(result.message);
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-slate-900 to-blue-700 p-4">
      {/* Fondo animado con círculos */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-40 left-20 w-80 h-80 bg-slate-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Card de Login */}
      <div className="relative w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Logo y Título */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-black via-slate-900 to-blue-700 rounded-full mb-4 shadow-lg">
              <HiBuildingOffice2 className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">XYZ Corp</h1>
            <p className="text-gray-600">Directorio de Usuarios</p>
          </div>

          {/* Alerta de error */}
          {error && (
            <Alert color="failure" icon={HiInformationCircle} className="mb-6">
              <span className="font-medium">{error}</span>
            </Alert>
          )}

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Campo Usuario */}
            <div>
              <Label htmlFor="userId" value="ID de Usuario" className="mb-2 block" />
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <HiUser className="w-5 h-5 text-gray-400" />
                </div>
                <TextInput
                  id="userId"
                  type="text"
                  placeholder="Ingresa tu ID de usuario"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  required
                  className="pl-10"
                />
              </div>
            </div>

            {/* Campo Contraseña */}
            <div>
              <Label htmlFor="password" value="Contraseña" className="mb-2 block" />
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <HiLockClosed className="w-5 h-5 text-gray-400" />
                </div>
                <TextInput
                  id="password"
                  type="password"
                  placeholder="Ingresa tu contraseña (mismo ID)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="pl-10"
                />
              </div>
            </div>

            {/* Información de ayuda */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <HiInformationCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-blue-900 mb-1">
                    IMPORTANTE
                  </p>
                  <p className="text-sm text-blue-800 mb-2">
                    Usuario y contraseña deben ser el mismo ID
                  </p>
                </div>
              </div>
            </div>

            {/* Botón de Login */}
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full bg-gradient-to-r from-black via-slate-900 to-blue-700 hover:from-black hover:via-slate-800 hover:to-blue-600"
              size="lg"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Ingresando...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <HiLockClosed className="w-5 h-5" />
                  <span>Iniciar Sesión</span>
                </div>
              )}
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center text-xs text-gray-500">
            <p>Desarrollado por rxpana 💙</p>
          </div>
        </div>

        {/* Decoración adicional */}
        <div className="absolute -z-10 top-0 left-0 right-0 h-full bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl transform rotate-1 scale-105 opacity-10"></div>
      </div>
    </div>
  );
}

export default Login;