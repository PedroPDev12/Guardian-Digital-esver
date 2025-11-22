import axios from 'axios';

// Configurar axios con la URL base del backend
const api = axios.create({
  baseURL: 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Analiza un mensaje y retorna su clasificación
 * @param {string} contenido - Texto del mensaje a analizar
 * @returns {Promise<Object>} Resultado del análisis
 */
export const analizarMensaje = async (contenido) => {
  try {
    const respuesta = await api.post('/api/analizar', { contenido });
    return respuesta.data;
  } catch (error) {
    console.error('Error al analizar mensaje:', error);
    throw new Error(
      error.response?.data?.detail || 'Error al analizar el mensaje'
    );
  }
};

/**
 * Obtiene el historial de análisis realizados
 * @param {number} limite - Número máximo de registros a obtener
 * @returns {Promise<Array>} Lista de análisis
 */
export const obtenerHistorial = async (limite = 100) => {
  try {
    const respuesta = await api.get('/api/historial', {
      params: { limite },
    });
    return respuesta.data;
  } catch (error) {
    console.error('Error al obtener historial:', error);
    throw new Error(
      error.response?.data?.detail || 'Error al obtener el historial'
    );
  }
};

/**
 * Obtiene un análisis específico por su ID
 * @param {number} id - ID del análisis
 * @returns {Promise<Object>} Detalles del análisis
 */
export const obtenerAnalisisPorId = async (id) => {
  try {
    const respuesta = await api.get(`/api/analisis/${id}`);
    return respuesta.data;
  } catch (error) {
    console.error('Error al obtener análisis:', error);
    throw new Error(
      error.response?.data?.detail || 'Error al obtener el análisis'
    );
  }
};




