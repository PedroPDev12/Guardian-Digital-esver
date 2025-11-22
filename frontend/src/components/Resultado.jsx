const Resultado = ({ resultado }) => {
  if (!resultado) {
    return null;
  }

  const obtenerColorClasificacion = (clasificacion) => {
    switch (clasificacion) {
      case 'peligroso':
        return 'bg-red-100 border-red-500 text-red-800';
      case 'spam':
        return 'bg-yellow-100 border-yellow-500 text-yellow-800';
      case 'legitimo':
        return 'bg-green-100 border-green-500 text-green-800';
      default:
        return 'bg-gray-100 border-gray-500 text-gray-800';
    }
  };

  const obtenerIconoClasificacion = (clasificacion) => {
    switch (clasificacion) {
      case 'peligroso':
        return '⚠️';
      case 'spam':
        return '📧';
      case 'legitimo':
        return '✅';
      default:
        return 'ℹ️';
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

  return (
    <div className="w-full max-w-2xl mx-auto mt-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Resultado del Análisis
        </h2>

        <div
          className={`border-2 rounded-lg p-4 mb-4 ${obtenerColorClasificacion(
            resultado.clasificacion
          )}`}
        >
          <div className="flex items-center gap-3">
            <span className="text-3xl">
              {obtenerIconoClasificacion(resultado.clasificacion)}
            </span>
            <div>
              <h3 className="text-xl font-bold">
                {obtenerTextoClasificacion(resultado.clasificacion)}
              </h3>
              <p className="text-sm mt-1">{resultado.razon}</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-sm text-gray-600">Puntuación Total</p>
              <p className="text-2xl font-bold text-gray-800">
                {resultado.puntuacion_riesgo}
              </p>
            </div>
            <div className="bg-red-50 rounded-lg p-3">
              <p className="text-sm text-red-600">Riesgo Peligroso</p>
              <p className="text-2xl font-bold text-red-800">
                {resultado.puntuacion_peligroso}
              </p>
            </div>
            <div className="bg-yellow-50 rounded-lg p-3">
              <p className="text-sm text-yellow-600">Riesgo Spam</p>
              <p className="text-2xl font-bold text-yellow-800">
                {resultado.puntuacion_spam}
              </p>
            </div>
          </div>

          {resultado.palabras_detectadas && resultado.palabras_detectadas.length > 0 && (
            <div className="mt-4">
              <h4 className="font-semibold text-gray-700 mb-2">
                Palabras Detectadas ({resultado.palabras_detectadas.length}):
              </h4>
              <div className="flex flex-wrap gap-2">
                {resultado.palabras_detectadas.map((item, index) => (
                  <span
                    key={index}
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      item.tipo === 'peligroso'
                        ? 'bg-red-200 text-red-800'
                        : 'bg-yellow-200 text-yellow-800'
                    }`}
                  >
                    {item.palabra}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              <strong>Total de palabras:</strong> {resultado.total_palabras}
            </p>
            {resultado.fecha_analisis && (
              <p className="text-sm text-gray-600 mt-1">
                <strong>Fecha de análisis:</strong>{' '}
                {new Date(resultado.fecha_analisis).toLocaleString('es-ES')}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resultado;




