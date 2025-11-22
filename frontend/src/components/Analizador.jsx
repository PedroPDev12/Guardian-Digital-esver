import { useState } from 'react';
import { analizarMensaje } from '../services/api';

const Analizador = ({ onAnalisisCompleto }) => {
  const [contenido, setContenido] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  const manejarEnvio = async (e) => {
    e.preventDefault();
    
    if (!contenido.trim()) {
      setError('Por favor, ingresa un mensaje para analizar');
      return;
    }

    setError(null);
    setCargando(true);

    try {
      const resultado = await analizarMensaje(contenido);
      onAnalisisCompleto(resultado);
      setContenido(''); // Limpiar el textarea después del análisis
    } catch (err) {
      setError(err.message || 'Error al analizar el mensaje');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Analizar Mensaje
        </h2>
        
        <form onSubmit={manejarEnvio} className="space-y-4">
          <div>
            <label
              htmlFor="mensaje"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Ingresa el mensaje a analizar:
            </label>
            <textarea
              id="mensaje"
              value={contenido}
              onChange={(e) => setContenido(e.target.value)}
              placeholder="Ejemplo: Tu cuenta bancaria ha sido bloqueada. Haz clic aquí para verificar..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows="6"
              disabled={cargando}
            />
            <p className="mt-1 text-sm text-gray-500">
              {contenido.length} / 5000 caracteres
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={cargando || !contenido.trim()}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
          >
            {cargando ? 'Analizando...' : 'Analizar Mensaje'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Analizador;




