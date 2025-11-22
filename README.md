# 🛡️ Guardian Digital

Sistema de análisis de mensajes sospechosos (spam, phishing, fraude) construido con FastAPI y React.

## 📋 Descripción

Guardian Digital es un MVP simple y portable que permite:
- Analizar mensajes en tiempo real para detectar spam, phishing o fraude
- Almacenar el historial de análisis en SQLite
- Consultar y visualizar resultados mediante una interfaz web moderna

## 🏗️ Arquitectura

### Backend
- **Framework**: FastAPI
- **Arquitectura**: MVC (Modelos, Vistas, Controladores)
- **ORM**: SQLModel
- **Base de datos**: SQLite
- **Documentación**: Swagger automático en `/docs`

### Frontend
- **Framework**: React con Vite
- **Estilos**: TailwindCSS
- **HTTP Client**: Axios
- **Componentes**: Funcionales con Hooks

## 📁 Estructura del Proyecto

```
guardian-digital/
├── backend/
│   ├── main.py                 # Punto de entrada FastAPI
│   ├── requirements.txt        # Dependencias Python
│   ├── database.py             # Configuración SQLite
│   ├── models/
│   │   └── mensaje.py          # Modelo MensajeAnalizado
│   ├── controllers/
│   │   └── analisis_controller.py  # Lógica de negocio
│   ├── views/
│   │   └── analisis_view.py    # Endpoints REST
│   └── utils/
│       ├── clasificador.py     # Lógica de clasificación
│       └── limpieza.py         # Utilidades de limpieza de texto
│
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── services/
        │   └── api.js           # Cliente Axios
        ├── components/
        │   ├── Analizador.jsx
        │   ├── Resultado.jsx
        │   └── Historial.jsx
        └── styles/
            └── index.css
```

## 🚀 Instalación y Ejecución

### Prerrequisitos
- Python 3.8 o superior
- Node.js 16 o superior
- npm o yarn

### Backend

1. Navegar a la carpeta backend:
```bash
cd backend
```

2. Crear entorno virtual (recomendado):
```bash
python -m venv venv
```

3. Activar entorno virtual:
   - Windows:
   ```bash
   venv\Scripts\activate
   ```
   - Linux/Mac:
   ```bash
   source venv/bin/activate
   ```

4. Instalar dependencias:
```bash
pip install -r requirements.txt
```

5. Ejecutar el servidor:
```bash
python main.py
```

El backend estará disponible en: `http://localhost:8000`
- API: `http://localhost:8000/api`
- Documentación Swagger: `http://localhost:8000/docs`

### Frontend

1. Abrir una nueva terminal y navegar a la carpeta frontend:
```bash
cd frontend
```

2. Instalar dependencias:
```bash
npm install
```

3. Ejecutar el servidor de desarrollo:
```bash
npm run dev
```

El frontend estará disponible en: `http://localhost:5173`

## 📡 Endpoints de la API

### POST `/api/analizar`
Analiza un mensaje y retorna su clasificación.

**Body:**
```json
{
  "contenido": "Tu cuenta bancaria ha sido bloqueada..."
}
```

**Respuesta:**
```json
{
  "id": 1,
  "contenido": "...",
  "clasificacion": "peligroso",
  "puntuacion_riesgo": 8,
  "puntuacion_peligroso": 6,
  "puntuacion_spam": 2,
  "palabras_detectadas": [...],
  "razon": "...",
  "total_palabras": 15,
  "fecha_analisis": "2024-01-01T12:00:00"
}
```

### GET `/api/historial?limite=100`
Obtiene el historial de análisis realizados.

### GET `/api/analisis/{id}`
Obtiene un análisis específico por su ID.

## 🧠 Lógica de Clasificación

El sistema utiliza un clasificador basado en palabras clave:

- **Palabras Peligrosas**: banco, clave, bloqueado, urgente, transferencia, premio, etc.
- **Palabras Spam**: oferta, descuento, promoción, ahora, limitado, etc.

**Clasificación:**
- **Peligroso**: Puntuación de riesgo peligroso ≥ 4 o puntuación total ≥ 6
- **Spam**: Puntuación spam ≥ 3 o puntuación total ≥ 3
- **Legítimo**: En caso contrario

## 🛠️ Tecnologías Utilizadas

### Backend
- FastAPI 0.104.1
- SQLModel 0.0.14
- Pydantic 2.5.0
- Uvicorn 0.24.0

### Frontend
- React 18.2.0
- Vite 5.0.8
- Axios 1.6.2
- TailwindCSS 3.3.6

## 📝 Notas

- Todo el código está escrito en español
- La base de datos SQLite se crea automáticamente al iniciar el backend
- El sistema es portable y no requiere configuración adicional
- Diseño minimalista y responsive

## 📄 Licencia

Este proyecto es un MVP educativo.

