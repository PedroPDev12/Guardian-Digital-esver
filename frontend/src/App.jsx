import { useState } from 'react';
import Analizador from './components/Analizador';
import Resultado from './components/Resultado';
import Historial from './components/Historial';

function App() {
  const [resultado, setResultado] = useState(null);
  const [vistaActual, setVistaActual] = useState('analizar'); // 'analizar' o 'historial'

  const manejarAnalisisCompleto = (resultadoAnalisis) => {
    setResultado(resultadoAnalisis);
    setVistaActual('analizar'); // Mantener en la vista de analizar para ver el resultado
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-3xl font-bold text-gray-800">
            🛡️ Guardian Digital
          </h1>
          <p className="text-gray-600 mt-1">
            Analizador de mensajes sospechosos
          </p>
        </div>
      </header>

      {/* Navegación */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-4">
            <button
              onClick={() => {
                setVistaActual('analizar');
                setResultado(null);
              }}
              className={`py-3 px-6 font-semibold transition-colors duration-200 ${
                vistaActual === 'analizar'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Analizar Mensaje
            </button>
            <button
              onClick={() => setVistaActual('historial')}
              className={`py-3 px-6 font-semibold transition-colors duration-200 ${
                vistaActual === 'historial'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Historial
            </button>
          </div>
        </div>
      </nav>

      {/* Contenido Principal */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {vistaActual === 'analizar' ? (
          <>
            <Analizador onAnalisisCompleto={manejarAnalisisCompleto} />
            {resultado && <Resultado resultado={resultado} />}
          </>
        ) : (
          <Historial />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-gray-600 text-sm">
          <p>Guardian Digital v1.0.0 - Sistema de análisis de mensajes</p>
        </div>
      </footer>
    </div>
  );
}

export default App;


