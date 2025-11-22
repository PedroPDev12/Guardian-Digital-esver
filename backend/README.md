# 🛡️ Guardian Digital - Backend API

API REST desarrollada con FastAPI para el análisis de mensajes sospechosos (spam, phishing, fraude). El backend proporciona endpoints para analizar mensajes de texto y almacenar el historial de análisis en una base de datos SQLite.

---

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías](#-tecnologías)
- [Arquitectura](#-arquitectura)
- [Instalación](#-instalación)
- [Configuración](#-configuración)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [API Endpoints](#-api-endpoints)
- [Modelos de Datos](#-modelos-de-datos)
- [Lógica de Negocio](#-lógica-de-negocio)
- [Base de Datos](#-base-de-datos)
- [Ejemplos de Uso](#-ejemplos-de-uso)
- [Desarrollo](#-desarrollo)

---

## ✨ Características

- ✅ **Análisis de Mensajes**: Clasificación automática de mensajes como legítimos, spam o peligrosos
- ✅ **Detección de Palabras Clave**: Sistema de puntuación basado en palabras sospechosas
- ✅ **Historial de Análisis**: Almacenamiento persistente de todos los análisis realizados
- ✅ **API RESTful**: Endpoints bien documentados con FastAPI
- ✅ **Documentación Interactiva**: Swagger UI automático en `/docs`
- ✅ **CORS Configurado**: Permite peticiones desde el frontend
- ✅ **Base de Datos SQLite**: Almacenamiento local sin configuración adicional

---

## 🛠️ Tecnologías

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **Python** | 3.8+ | Lenguaje de programación |
| **FastAPI** | 0.115.0 | Framework web moderno y rápido |
| **Uvicorn** | 0.32.0 | Servidor ASGI de alto rendimiento |
| **SQLModel** | 0.0.22 | ORM basado en SQLAlchemy y Pydantic |
| **Pydantic** | 2.10.0 | Validación de datos y modelos |
| **SQLite** | - | Base de datos embebida |

---

## 🏗️ Arquitectura

El backend sigue una arquitectura en capas (Layered Architecture):

```
┌─────────────────────────────────────┐
│         FastAPI Application         │
│         (main.py)                   │
└──────────────┬──────────────────────┘
               │
       ┌───────┴────────┐
       │                │
┌──────▼──────┐  ┌──────▼──────┐
│   Views     │  │  Middleware │
│ (Endpoints) │  │   (CORS)    │
└──────┬──────┘  └─────────────┘
       │
┌──────▼──────────────┐
│   Controllers       │
│ (Lógica Negocio)    │
└──────┬──────────────┘
       │
┌──────▼──────────────┐
│   Utils             │
│ (Clasificador,      │
│  Limpieza)          │
└──────┬──────────────┘
       │
┌──────▼──────────────┐
│   Models            │
│ (SQLModel)          │
└──────┬──────────────┘
       │
┌──────▼──────────────┐
│   Database          │
│   (SQLite)          │
└─────────────────────┘
```

### Flujo de Datos

1. **Cliente** → Envía petición HTTP al endpoint
2. **View** → Valida la petición con Pydantic
3. **Controller** → Ejecuta la lógica de negocio
4. **Utils** → Procesa y analiza el mensaje
5. **Model** → Interactúa con la base de datos
6. **Response** → Retorna resultado al cliente

---

## 📦 Instalación

### Requisitos Previos

- Python 3.8 o superior
- pip (gestor de paquetes de Python)

### Pasos de Instalación

1. **Clonar el repositorio** (si aún no lo has hecho):
   ```bash
   git clone <url-del-repositorio>
   cd Guardian-Digital-esver/backend
   ```

2. **Crear entorno virtual**:
   ```bash
   python -m venv venv
   ```

3. **Activar entorno virtual**:
   
   **Windows (PowerShell):**
   ```powershell
   .\venv\Scripts\Activate.ps1
   ```
   
   **Windows (CMD):**
   ```cmd
   venv\Scripts\activate.bat
   ```
   
   **Linux/Mac:**
   ```bash
   source venv/bin/activate
   ```

4. **Instalar dependencias**:
   ```bash
   pip install -r requirements.txt
   ```

---

## ⚙️ Configuración

### Variables de Entorno

Actualmente no se requieren variables de entorno. La base de datos se crea automáticamente en `guardian_digital.db` en el directorio del backend.

### Configuración de CORS

El CORS está configurado en `main.py` para permitir peticiones desde:
- `http://localhost:5173` (Vite - desarrollo)
- `http://localhost:3000` (React - desarrollo alternativo)

Para agregar más orígenes, edita `main.py`:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "tu-dominio.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Puerto del Servidor

Por defecto, el servidor corre en el puerto **8000**. Para cambiarlo, edita `main.py`:

```python
uvicorn.run(app, host="0.0.0.0", port=8000)  # Cambia 8000 por el puerto deseado
```

---

## 📁 Estructura del Proyecto

```
backend/
├── __init__.py                 # Inicialización del paquete
├── main.py                     # Punto de entrada de la aplicación FastAPI
├── database.py                 # Configuración de la base de datos
├── requirements.txt            # Dependencias del proyecto
├── guardian_digital.db         # Base de datos SQLite (se crea automáticamente)
├── start.bat                   # Script de inicio para Windows CMD
├── start.ps1                   # Script de inicio para PowerShell
│
├── models/                     # Modelos de datos (SQLModel)
│   ├── __init__.py
│   └── mensaje.py              # Modelo MensajeAnalizado
│
├── controllers/                # Lógica de negocio
│   ├── __init__.py
│   └── analisis_controller.py  # Controlador de análisis
│
├── views/                      # Endpoints de la API
│   ├── __init__.py
│   └── analisis_view.py        # Rutas de análisis
│
└── utils/                      # Utilidades y helpers
    ├── __init__.py
    ├── clasificador.py         # Lógica de clasificación
    └── limpieza.py             # Utilidades de limpieza de texto
```

---

## 🔌 API Endpoints

### Base URL

```
http://localhost:8000
```

### Endpoints Disponibles

#### 1. **GET /** - Información de la API

Endpoint raíz que retorna información básica de la API.

**Respuesta:**
```json
{
  "mensaje": "Guardian Digital API",
  "version": "1.0.0",
  "documentacion": "/docs"
}
```

---

#### 2. **GET /health** - Health Check

Verifica que la API esté funcionando correctamente.

**Respuesta:**
```json
{
  "estado": "saludable"
}
```

---

#### 3. **POST /api/analizar** - Analizar Mensaje

Analiza un mensaje y determina si es legítimo, spam o peligroso.

**Request Body:**
```json
{
  "contenido": "Tu cuenta bancaria ha sido bloqueada. Haz clic aquí para verificar."
}
```

**Respuesta Exitosa (200):**
```json
{
  "id": 1,
  "contenido": "Tu cuenta bancaria ha sido bloqueada. Haz clic aquí para verificar.",
  "clasificacion": "peligroso",
  "puntuacion_riesgo": 6,
  "puntuacion_peligroso": 4,
  "puntuacion_spam": 2,
  "palabras_detectadas": [
    {"palabra": "banco", "tipo": "peligroso"},
    {"palabra": "bloqueado", "tipo": "peligroso"},
    {"palabra": "verificar", "tipo": "peligroso"}
  ],
  "razon": "Alto riesgo detectado. Puntuación: 6",
  "total_palabras": 10,
  "fecha_analisis": "2024-01-15T10:30:00"
}
```

**Errores:**
- `400`: Contenido vacío o inválido
- `500`: Error interno del servidor

---

#### 4. **GET /api/historial** - Obtener Historial

Obtiene el historial de análisis realizados.

**Query Parameters:**
- `limite` (opcional, default: 100): Número máximo de registros a retornar

**Ejemplo:**
```
GET /api/historial?limite=50
```

**Respuesta Exitosa (200):**
```json
[
  {
    "id": 1,
    "contenido": "Mensaje analizado...",
    "clasificacion": "peligroso",
    "fecha_analisis": "2024-01-15T10:30:00"
  },
  {
    "id": 2,
    "contenido": "Otro mensaje...",
    "clasificacion": "spam",
    "fecha_analisis": "2024-01-15T09:15:00"
  }
]
```

---

#### 5. **GET /api/analisis/{id_analisis}** - Obtener Análisis por ID

Obtiene un análisis específico por su ID.

**Path Parameters:**
- `id_analisis` (requerido): ID del análisis

**Ejemplo:**
```
GET /api/analisis/1
```

**Respuesta Exitosa (200):**
```json
{
  "id": 1,
  "contenido": "Mensaje analizado...",
  "clasificacion": "peligroso",
  "fecha_analisis": "2024-01-15T10:30:00"
}
```

**Errores:**
- `404`: Análisis no encontrado

---

### Documentación Interactiva

FastAPI genera automáticamente documentación interactiva:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

---

## 📊 Modelos de Datos

### MensajeAnalizado (SQLModel)

Modelo principal para almacenar mensajes analizados en la base de datos.

```python
class MensajeAnalizado(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    contenido: str = Field(index=True)
    clasificacion: str = Field(index=True)  # "spam", "legitimo", "peligroso"
    fecha_analisis: datetime = Field(default_factory=datetime.now)
```

**Campos:**
- `id`: Identificador único (auto-incremental)
- `contenido`: Texto del mensaje analizado (indexado)
- `clasificacion`: Clasificación del mensaje (indexado)
- `fecha_analisis`: Fecha y hora del análisis (auto-generada)

---

### Modelos Pydantic (Validación)

#### SolicitudAnalisis

```python
class SolicitudAnalisis(BaseModel):
    contenido: str = Field(..., min_length=1, max_length=5000)
```

#### RespuestaAnalisis

```python
class RespuestaAnalisis(BaseModel):
    id: int
    contenido: str
    clasificacion: str
    puntuacion_riesgo: int
    puntuacion_peligroso: int
    puntuacion_spam: int
    palabras_detectadas: List[dict]
    razon: str
    total_palabras: int
    fecha_analisis: str
```

---

## 🧠 Lógica de Negocio

### Sistema de Clasificación

El sistema utiliza un algoritmo basado en palabras clave para clasificar mensajes:

#### Palabras Peligrosas (Puntuación: +2 cada una)
- `banco`, `clave`, `bloqueado`, `urgente`, `transferencia`, `premio`
- `ganador`, `cuenta`, `suspender`, `verificar`, `confirmar`, `cvv`
- `tarjeta`, `vencimiento`, `seguridad`, `acceso`, `contraseña`
- `phishing`, `estafa`, `fraude`, `dinero`, `millones`, `gratis`
- `click`, `enlace`, `link`, `sospechoso`, `alerta`, `inmediato`

#### Palabras Spam (Puntuación: +1 cada una)
- `oferta`, `descuento`, `promoción`, `ahora`, `limitado`, `tiempo`
- `llamar`, `contactar`, `publicidad`, `marketing`, `comprar`, `vender`

#### Reglas de Clasificación

1. **PELIGROSO**: 
   - Puntuación peligroso ≥ 4, O
   - Puntuación total ≥ 6

2. **SPAM**:
   - Puntuación spam ≥ 3, O
   - Puntuación total ≥ 3

3. **LEGÍTIMO**:
   - No cumple ninguna de las condiciones anteriores

### Proceso de Análisis

1. **Limpieza de Texto**: 
   - Conversión a minúsculas
   - Eliminación de caracteres especiales
   - Normalización de espacios

2. **Extracción de Palabras**: 
   - División del texto en palabras individuales

3. **Detección de Palabras Clave**: 
   - Búsqueda de palabras peligrosas y spam
   - Cálculo de puntuaciones

4. **Clasificación**: 
   - Aplicación de reglas de clasificación
   - Generación de razón del análisis

5. **Almacenamiento**: 
   - Guardado en base de datos SQLite

---

## 💾 Base de Datos

### SQLite

El proyecto utiliza SQLite como base de datos embebida. La base de datos se crea automáticamente al iniciar la aplicación.

**Ubicación**: `backend/guardian_digital.db`

### Esquema de Base de Datos

**Tabla: `mensajeanalizado`**

| Columna | Tipo | Descripción |
|---------|------|-------------|
| `id` | INTEGER | Primary Key, Auto-incremental |
| `contenido` | TEXT | Texto del mensaje (indexado) |
| `clasificacion` | TEXT | Clasificación: "spam", "legitimo", "peligroso" (indexado) |
| `fecha_analisis` | DATETIME | Fecha y hora del análisis |

### Gestión de Sesiones

El proyecto utiliza SQLModel con sesiones de base de datos:

```python
from database import obtener_sesion

with obtener_sesion() as sesion:
    # Operaciones con la base de datos
    sesion.add(objeto)
    sesion.commit()
```

---

## 💡 Ejemplos de Uso

### Ejemplo 1: Analizar un Mensaje con cURL

```bash
curl -X POST "http://localhost:8000/api/analizar" \
  -H "Content-Type: application/json" \
  -d '{
    "contenido": "Tu cuenta bancaria ha sido bloqueada por seguridad. Haz clic aquí para verificar tu identidad."
  }'
```

### Ejemplo 2: Obtener Historial con Python

```python
import requests

response = requests.get("http://localhost:8000/api/historial?limite=10")
historial = response.json()

for analisis in historial:
    print(f"ID: {analisis['id']}")
    print(f"Clasificación: {analisis['clasificacion']}")
    print(f"Fecha: {analisis['fecha_analisis']}")
    print("-" * 40)
```

### Ejemplo 3: Analizar Mensaje con JavaScript (Fetch)

```javascript
const analizarMensaje = async (contenido) => {
  const response = await fetch('http://localhost:8000/api/analizar', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ contenido })
  });
  
  const resultado = await response.json();
  console.log('Clasificación:', resultado.clasificacion);
  console.log('Puntuación de riesgo:', resultado.puntuacion_riesgo);
  return resultado;
};

// Uso
analizarMensaje("Ganaste un premio de $1,000,000. Haz clic aquí para reclamar.");
```

### Ejemplo 4: Obtener Análisis Específico

```python
import requests

id_analisis = 1
response = requests.get(f"http://localhost:8000/api/analisis/{id_analisis}")

if response.status_code == 200:
    analisis = response.json()
    print(f"Contenido: {analisis['contenido']}")
    print(f"Clasificación: {analisis['clasificacion']}")
else:
    print(f"Error: {response.status_code}")
```

---

## 🚀 Desarrollo

### Iniciar el Servidor

**Opción 1: Directamente con Python**
```bash
python main.py
```

**Opción 2: Con Uvicorn**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Opción 3: Scripts de Inicio**
- Windows CMD: `start.bat`
- PowerShell: `.\start.ps1`

### Modo Desarrollo

Para habilitar el recarga automática (hot-reload) con Uvicorn:

```bash
uvicorn main:app --reload
```

### Estructura de Código

- **Views**: Contienen los endpoints y validación de entrada
- **Controllers**: Contienen la lógica de negocio
- **Utils**: Funciones auxiliares (clasificación, limpieza)
- **Models**: Modelos de datos (SQLModel)
- **Database**: Configuración de la base de datos

### Agregar Nuevos Endpoints

1. Crear el endpoint en `views/`:
```python
@router.get("/nuevo-endpoint")
async def nuevo_endpoint():
    return {"mensaje": "Hola"}
```

2. Importar y registrar en `main.py`:
```python
from views.nueva_view import router as nueva_router
app.include_router(nueva_router)
```

### Modificar el Clasificador

Para agregar nuevas palabras clave, edita `utils/clasificador.py`:

```python
PALABRAS_PELIGROSAS = {
    "banco", "clave", ...,
    "nueva_palabra"  # Agregar aquí
}
```

---

## 📝 Notas Adicionales

### Seguridad

- ⚠️ El sistema actual es básico y utiliza palabras clave simples
- ⚠️ Para producción, considera implementar:
  - Autenticación y autorización
  - Rate limiting
  - Validación más robusta
  - Machine Learning para mejor clasificación

### Rendimiento

- SQLite es adecuado para desarrollo y pequeñas aplicaciones
- Para producción con alto tráfico, considera PostgreSQL o MySQL
- El sistema actual procesa mensajes de forma síncrona

### Mejoras Futuras

- [ ] Implementar autenticación JWT
- [ ] Agregar rate limiting
- [ ] Mejorar el algoritmo de clasificación con ML
- [ ] Agregar tests unitarios e integración
- [ ] Implementar logging estructurado
- [ ] Agregar métricas y monitoreo

---

## 📄 Licencia

Este proyecto es parte de Guardian Digital.

---

## 👥 Contribución

Para contribuir al proyecto, por favor:
1. Fork el repositorio
2. Crea una rama para tu feature
3. Realiza tus cambios
4. Envía un Pull Request

---

## 📞 Soporte

Para reportar problemas o sugerencias, abre un issue en el repositorio.

---

**Versión**: 1.0.0  
**Última actualización**: 2024

