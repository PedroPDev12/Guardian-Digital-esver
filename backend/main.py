from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import sys
from pathlib import Path

# Agregar el directorio actual al path para imports
sys.path.insert(0, str(Path(__file__).parent))

from database import crear_tablas
from views.analisis_view import router as analisis_router

# Crear aplicación FastAPI
app = FastAPI(
    title="Guardian Digital API",
    description="API para análisis de mensajes sospechosos (spam, phishing, fraude)",
    version="1.0.0"
)

# Configurar CORS para permitir peticiones desde el frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # Vite usa puerto 5173 por defecto
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Incluir rutas
app.include_router(analisis_router)


@app.on_event("startup")
async def iniciar_aplicacion():
    """Crea las tablas al iniciar la aplicación"""
    crear_tablas()
    print("✅ Base de datos inicializada correctamente")


@app.get("/", tags=["raíz"])
async def raiz():
    """Endpoint raíz de la API"""
    return {
        "mensaje": "Guardian Digital API",
        "version": "1.0.0",
        "documentacion": "/docs"
    }


@app.get("/health", tags=["salud"])
async def salud():
    """Endpoint de salud para verificar que la API está funcionando"""
    return {"estado": "saludable"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

