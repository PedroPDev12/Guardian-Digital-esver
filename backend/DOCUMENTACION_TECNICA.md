# 📚 Documentación Técnica - Backend Guardian Digital

Documentación detallada sobre la implementación técnica del backend.

---

## 🔍 Análisis Detallado de Componentes

### 1. main.py - Punto de Entrada

**Responsabilidades:**
- Inicialización de la aplicación FastAPI
- Configuración de middleware (CORS)
- Registro de routers
- Eventos de inicio (startup)

**Código Clave:**

```python
# Configuración CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Evento de inicio
@app.on_event("startup")
async def iniciar_aplicacion():
    crear_tablas()
    print("✅ Base de datos inicializada correctamente")
```

**Flujo de Inicialización:**
1. FastAPI crea la aplicación
2. Se configura CORS
3. Se registran los routers
4. Al iniciar, se crean las tablas de la BD
5. Uvicorn inicia el servidor ASGI

---

### 2. database.py - Gestión de Base de Datos

**Responsabilidades:**
- Configuración del motor de base de datos SQLite
- Creación de tablas
- Gestión de sesiones

**Configuración del Motor:**

```python
DATABASE_URL = f"sqlite:///{BASE_DIR}/guardian_digital.db"
motor = create_engine(
    DATABASE_URL, 
    echo=False,  # No mostrar SQL en consola
    connect_args={"check_same_thread": False}  # Permite múltiples threads
)
```

**Gestión de Sesiones:**

El patrón utilizado es el Context Manager de Python:

```python
with obtener_sesion() as sesion:
    # Operaciones
    sesion.add(objeto)
    sesion.commit()
```

Esto asegura que:
- La sesión se cierre correctamente
- Las transacciones se manejen apropiadamente
- No haya fugas de recursos

---

### 3. models/mensaje.py - Modelo de Datos

**Estructura:**

```python
class MensajeAnalizado(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    contenido: str = Field(index=True)
    clasificacion: str = Field(index=True)
    fecha_analisis: datetime = Field(default_factory=datetime.now)
```

**Características:**
- `table=True`: Indica que es una tabla en la BD
- `primary_key=True`: ID es la clave primaria
- `index=True`: Índices para búsquedas rápidas
- `default_factory`: Genera fecha automáticamente

**Índices:**
- `contenido`: Para búsquedas por texto (futuro)
- `clasificacion`: Para filtrar por tipo

---

### 4. controllers/analisis_controller.py - Lógica de Negocio

**Funciones Principales:**

#### `procesar_analisis(contenido: str) -> dict`

**Flujo:**
1. Llama a `analizar_mensaje()` del clasificador
2. Crea instancia de `MensajeAnalizado`
3. Guarda en base de datos
4. Retorna resultado combinado

**Responsabilidades:**
- Orquestar el proceso de análisis
- Persistir resultados
- Formatear respuesta

#### `obtener_todos_los_analisis(limite: int) -> List[MensajeAnalizado]`

**Query SQL Generada:**
```sql
SELECT * FROM mensajeanalizado 
ORDER BY fecha_analisis DESC 
LIMIT ?
```

**Optimizaciones:**
- Ordenamiento por fecha descendente (más recientes primero)
- Límite para evitar cargar demasiados registros

#### `obtener_analisis_por_id(id_analisis: int) -> Optional[MensajeAnalizado]`

**Query SQL Generada:**
```sql
SELECT * FROM mensajeanalizado WHERE id = ?
```

**Manejo de Errores:**
- Retorna `None` si no existe (manejado en el view)

---

### 5. views/analisis_view.py - Endpoints API

**Estructura de Router:**

```python
router = APIRouter(prefix="/api", tags=["análisis"])
```

**Endpoints:**

#### POST /api/analizar

**Validación de Entrada:**
```python
class SolicitudAnalisis(BaseModel):
    contenido: str = Field(..., min_length=1, max_length=5000)
```

- `min_length=1`: No permite strings vacíos
- `max_length=5000`: Limita tamaño para evitar abusos

**Manejo de Errores:**
```python
try:
    resultado = procesar_analisis(solicitud.contenido)
    return RespuestaAnalisis(**resultado)
except Exception as e:
    raise HTTPException(status_code=500, detail=f"Error: {str(e)}")
```

#### GET /api/historial

**Query Parameter:**
```python
limite: int = 100  # Valor por defecto
```

**Validación:**
- FastAPI valida automáticamente que sea un entero
- Si no se proporciona, usa 100

#### GET /api/analisis/{id_analisis}

**Path Parameter:**
```python
id_analisis: int  # Validado automáticamente por FastAPI
```

**Manejo de 404:**
```python
if not analisis:
    raise HTTPException(status_code=404, detail=f"Análisis con ID {id_analisis} no encontrado")
```

---

### 6. utils/clasificador.py - Algoritmo de Clasificación

**Estructura de Datos:**

```python
PALABRAS_PELIGROSAS = {
    "banco", "clave", "bloqueado", ...
}  # Set para búsqueda O(1)

PALABRAS_SPAM = {
    "oferta", "descuento", ...
}
```

**Ventajas de usar Set:**
- Búsqueda O(1) en lugar de O(n)
- No permite duplicados
- Más eficiente para verificación de membresía

**Algoritmo de Clasificación:**

```python
# 1. Limpieza
texto_limpio = limpiar_texto(contenido)
palabras = extraer_palabras(texto_limpio)

# 2. Detección
for palabra in palabras:
    if palabra in PALABRAS_PELIGROSAS:
        puntuacion_peligroso += 2
    elif palabra in PALABRAS_SPAM:
        puntuacion_spam += 1

# 3. Clasificación
if puntuacion_peligroso >= 4 or puntuacion_total >= 6:
    clasificacion = "peligroso"
elif puntuacion_spam >= 3 or puntuacion_total >= 3:
    clasificacion = "spam"
else:
    clasificacion = "legitimo"
```

**Complejidad Temporal:**
- O(n) donde n = número de palabras
- Eficiente para mensajes de hasta 5000 caracteres

---

### 7. utils/limpieza.py - Procesamiento de Texto

**Función `limpiar_texto()`:**

**Pasos:**
1. Conversión a minúsculas: `texto.lower()`
2. Eliminación de caracteres especiales: `re.sub(r'[^a-záéíóúñ0-9\s]', '', texto)`
3. Normalización de espacios: `re.sub(r'\s+', ' ', texto)`
4. Trim: `texto.strip()`

**Regex Explicado:**
- `[^a-záéíóúñ0-9\s]`: Cualquier carácter que NO sea:
  - Letras minúsculas (a-z)
  - Vocales acentuadas (áéíóú)
  - Ñ
  - Números (0-9)
  - Espacios (\s)

**Función `extraer_palabras()`:**

```python
palabras = texto_limpio.split()
return [palabra for palabra in palabras if len(palabra) > 0]
```

- Divide por espacios
- Filtra palabras vacías

---

## 🔄 Flujo Completo de una Petición

### Ejemplo: Analizar Mensaje

```
1. Cliente → POST /api/analizar
   {
     "contenido": "Tu cuenta ha sido bloqueada"
   }

2. FastAPI → Valida con SolicitudAnalisis (Pydantic)
   ✓ contenido no vacío
   ✓ contenido < 5000 caracteres

3. View → Llama a procesar_analisis()

4. Controller → Llama a analizar_mensaje()

5. Utils/Clasificador:
   - Limpia texto: "tu cuenta ha sido bloqueada"
   - Extrae palabras: ["tu", "cuenta", "ha", "sido", "bloqueada"]
   - Detecta: "cuenta" (peligroso +2), "bloqueada" (peligroso +2)
   - Puntuación total: 4
   - Clasificación: "peligroso"

6. Controller → Crea MensajeAnalizado
   - contenido: "Tu cuenta ha sido bloqueada"
   - clasificacion: "peligroso"
   - fecha_analisis: datetime.now()

7. Database → INSERT INTO mensajeanalizado
   - Guarda en SQLite
   - Retorna ID generado

8. Controller → Combina resultado
   - Agrega ID y fecha al resultado del análisis

9. View → Valida con RespuestaAnalisis (Pydantic)

10. FastAPI → Serializa a JSON

11. Cliente ← Respuesta HTTP 200
    {
      "id": 1,
      "clasificacion": "peligroso",
      ...
    }
```

---

## 🗄️ Esquema de Base de Datos

### Tabla: mensajeanalizado

```sql
CREATE TABLE mensajeanalizado (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    contenido TEXT NOT NULL,
    clasificacion TEXT NOT NULL,
    fecha_analisis DATETIME NOT NULL
);

CREATE INDEX ix_mensajeanalizado_contenido ON mensajeanalizado(contenido);
CREATE INDEX ix_mensajeanalizado_clasificacion ON mensajeanalizado(clasificacion);
```

**Índices:**
- `contenido`: Para búsquedas futuras de texto completo
- `clasificacion`: Para filtrar por tipo (spam, peligroso, legítimo)

**Consideraciones:**
- SQLite no tiene tipo DATETIME nativo, almacena como TEXT
- SQLModel maneja la conversión automáticamente

---

## 🔐 Seguridad

### Validación de Entrada

**Pydantic Models:**
- Validación automática de tipos
- Validación de longitud (min/max)
- Sanitización básica

**Límites:**
- `max_length=5000`: Previene mensajes excesivamente largos
- `min_length=1`: Previene strings vacíos

### CORS

**Configuración Actual:**
```python
allow_origins=["http://localhost:5173", "http://localhost:3000"]
```

**Para Producción:**
- Especificar dominios exactos
- No usar `["*"]`
- Considerar credenciales solo si es necesario

### SQL Injection

**Protección:**
- SQLModel usa parámetros preparados automáticamente
- No se construyen queries con string formatting
- Ejemplo seguro:
  ```python
  sesion.get(MensajeAnalizado, id)  # ✅ Seguro
  ```

### Rate Limiting

**No implementado actualmente:**
- Considerar implementar para producción
- Opciones: `slowapi`, `fastapi-limiter`

---

## ⚡ Rendimiento

### Optimizaciones Actuales

1. **Índices en BD:**
   - Búsquedas por clasificación: O(log n)
   - Búsquedas por ID: O(1)

2. **Sets para Palabras Clave:**
   - Verificación de membresía: O(1)
   - En lugar de listas: O(n)

3. **Límite en Historial:**
   - Previene cargar demasiados registros
   - Reduce uso de memoria

### Posibles Mejoras

1. **Caché:**
   - Cachear resultados de análisis frecuentes
   - Redis o memoria local

2. **Paginación:**
   - Implementar paginación real en historial
   - Offset/limit o cursor-based

3. **Procesamiento Asíncrono:**
   - Para análisis complejos futuros
   - Usar Celery o Background Tasks de FastAPI

4. **Base de Datos:**
   - Migrar a PostgreSQL para producción
   - Mejor rendimiento y características

---

## 🧪 Testing (Futuro)

### Estructura Sugerida

```
tests/
├── __init__.py
├── test_main.py          # Tests de endpoints
├── test_controllers.py   # Tests de lógica
├── test_clasificador.py  # Tests de algoritmo
└── conftest.py          # Fixtures
```

### Ejemplo de Test

```python
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_analizar_mensaje_peligroso():
    response = client.post(
        "/api/analizar",
        json={"contenido": "Tu cuenta bancaria ha sido bloqueada"}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["clasificacion"] == "peligroso"
    assert data["puntuacion_riesgo"] > 0
```

---

## 📊 Métricas y Monitoreo (Futuro)

### Métricas Sugeridas

1. **Rendimiento:**
   - Tiempo de respuesta por endpoint
   - Throughput (requests/segundo)

2. **Negocio:**
   - Número de análisis por día
   - Distribución de clasificaciones
   - Mensajes más comunes

3. **Sistema:**
   - Uso de memoria
   - Tamaño de base de datos
   - Errores por tipo

### Herramientas Sugeridas

- **Prometheus**: Métricas
- **Grafana**: Visualización
- **Sentry**: Monitoreo de errores
- **Logging estructurado**: JSON logs

---

## 🔧 Configuración Avanzada

### Variables de Entorno

**Estructura sugerida (.env):**

```env
# Base de datos
DATABASE_URL=sqlite:///./guardian_digital.db

# Servidor
HOST=0.0.0.0
PORT=8000
DEBUG=False

# CORS
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000

# Seguridad
SECRET_KEY=tu-secret-key-aqui
```

**Uso con pydantic-settings:**

```python
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    database_url: str
    host: str = "0.0.0.0"
    port: int = 8000
    
    class Config:
        env_file = ".env"

settings = Settings()
```

---

## 📝 Logging

### Configuración Sugerida

```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('guardian_digital.log'),
        logging.StreamHandler()
    ]
)

logger = logging.getLogger(__name__)
```

### Uso en Código

```python
logger.info(f"Analizando mensaje: {contenido[:50]}...")
logger.error(f"Error al procesar análisis: {str(e)}")
```

---

## 🚀 Deployment

### Opciones de Deployment

1. **Docker:**
   ```dockerfile
   FROM python:3.11-slim
   WORKDIR /app
   COPY requirements.txt .
   RUN pip install -r requirements.txt
   COPY . .
   CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
   ```

2. **Servidor VPS:**
   - Usar Gunicorn con Uvicorn workers
   - Nginx como reverse proxy
   - Supervisor para gestión de procesos

3. **Plataformas Cloud:**
   - **Heroku**: Fácil deployment
   - **Railway**: Similar a Heroku
   - **AWS/GCP/Azure**: Más control, más configuración

---

## 📚 Referencias

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [SQLModel Documentation](https://sqlmodel.tiangolo.com/)
- [Pydantic Documentation](https://docs.pydantic.dev/)
- [Uvicorn Documentation](https://www.uvicorn.org/)

---

**Última actualización**: 2024

