import { useState } from 'react';
import { TextInput, Select, Button, Card } from 'flowbite-react';
import { HiSearch, HiX, HiFilter } from 'react-icons/hi';

function SearchBar({ onSearch }) {
  const [filters, setFilters] = useState({
    name: '',
    email: '',
    gender: '',
    status: ''
  });

  const handleChange = (field, value) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
    onSearch(newFilters);
  };

  const handleClear = () => {
    const clearedFilters = {
      name: '',
      email: '',
      gender: '',
      status: ''
    };
    setFilters(clearedFilters);
    onSearch(clearedFilters);
  };

  const hasActiveFilters = filters.name || filters.email || filters.gender || filters.status;

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <HiFilter className="h-5 w-5 text-indigo-600" />
          <h3 className="text-lg font-semibold text-gray-900">Buscar y Filtrar</h3>
        </div>
        {hasActiveFilters && (
          <Button color="gray" size="sm" onClick={handleClear}>
            <HiX className="mr-2 h-4 w-4" />
            Limpiar Filtros
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Buscar por nombre
          </label>
          <TextInput
            icon={HiSearch}
            type="text"
            placeholder="Nombre..."
            value={filters.name}
            onChange={(e) => handleChange('name', e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Buscar por email
          </label>
          <TextInput
            icon={HiSearch}
            type="email"
            placeholder="Email..."
            value={filters.email}
            onChange={(e) => handleChange('email', e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Género
          </label>
          <Select
            value={filters.gender}
            onChange={(e) => handleChange('gender', e.target.value)}
          >
            <option value="">Todos los géneros</option>
            <option value="male">👨 Masculino</option>
            <option value="female">👩 Femenino</option>
          </Select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Estado
          </label>
          <Select
            value={filters.status}
            onChange={(e) => handleChange('status', e.target.value)}
          >
            <option value="">Todos los estados</option>
            <option value="active">✅ Activo</option>
            <option value="inactive">⏸️ Inactivo</option>
          </Select>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex flex-wrap gap-2">
            {filters.name && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-indigo-100 text-indigo-800">
                Nombre: {filters.name}
                <button
                  onClick={() => handleChange('name', '')}
                  className="ml-2 hover:text-indigo-600"
                >
                  ×
                </button>
              </span>
            )}
            {filters.email && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-indigo-100 text-indigo-800">
                Email: {filters.email}
                <button
                  onClick={() => handleChange('email', '')}
                  className="ml-2 hover:text-indigo-600"
                >
                  ×
                </button>
              </span>
            )}
            {filters.gender && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-indigo-100 text-indigo-800">
                Género: {filters.gender === 'male' ? 'Masculino' : 'Femenino'}
                <button
                  onClick={() => handleChange('gender', '')}
                  className="ml-2 hover:text-indigo-600"
                >
                  ×
                </button>
              </span>
            )}
            {filters.status && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-indigo-100 text-indigo-800">
                Estado: {filters.status === 'active' ? 'Activo' : 'Inactivo'}
                <button
                  onClick={() => handleChange('status', '')}
                  className="ml-2 hover:text-indigo-600"
                >
                  ×
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </Card>
  );
}

export default SearchBar;