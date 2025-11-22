import { useState, useEffect } from 'react';
import { obtenerHistorial } from '../services/api';

const Historial = () => {
  const [analisis, setAnalisis] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargarHistorial = async () => {
    setCargando(true);
    setError(null);
    try {
      const datos = await obtenerHistorial(50);
      setAnalisis(datos);
    } catch (err) {
      setError(err.message || 'Error al cargar el historial');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarHistorial();
  }, []);

  const obtenerColorClasificacion = (clasificacion) => {
    switch (clasificacion) {
      case 'peligroso':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'spam':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'legitimo':
        return 'bg-green-100 text-green-800 border-green-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const obtenerTextoClasificacion = (clasificacion) => {
    switch (clasificacion) {
      case 'peligroso':
        return 'PELIGROSO';
      case 'spam':
        return 'SPAM';
      case 'legitimo':
        return 'LEGÍTIMO';
      default:
        return clasificacion.toUpperCase();
    }
  };

  const formatearFecha = (fecha) => {
    return new Date(fecha).toLocaleString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const truncarTexto = (texto, maxLength = 100) => {
    if (texto.length <= maxLength) return texto;
    return texto.substring(0, maxLength) + '...';
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Historial de Análisis</h2>
          <button
            onClick={cargarHistorial}
            disabled={cargando}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
          >
            {cargando ? 'Cargando...' : 'Actualizar'}
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        {cargando && analisis.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-600">Cargando historial...</p>
          </div>
        ) : analisis.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-600">No hay análisis en el historial aún.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {analisis.map((item) => (
              <div
                key={item.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${obtenerColorClasificacion(
                      item.clasificacion
                    )}`}
                  >
                    {obtenerTextoClasificacion(item.clasificacion)}
                  </span>
                  <span className="text-xs text-gray-500">
                    {formatearFecha(item.fecha_analisis)}
                  </span>
                </div>
                <p className="text-gray-700 text-sm mt-2">
                  {truncarTexto(item.contenido)}
                </p>
                <p className="text-xs text-gray-500 mt-2">ID: {item.id}</p>
              </div>
            ))}
          </div>
        )}

        {analisis.length > 0 && (
          <div className="mt-4 text-center text-sm text-gray-600">
            Mostrando {analisis.length} análisis
          </div>
        )}
      </div>
    </div>
  );
};

export default Historial;




