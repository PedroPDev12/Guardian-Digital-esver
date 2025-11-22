from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

from controllers.analisis_controller import (
    procesar_analisis,
    obtener_todos_los_analisis,
    obtener_analisis_por_id
)
from models.mensaje import MensajeAnalizado

router = APIRouter(prefix="/api", tags=["análisis"])


# Modelos Pydantic para validación
class SolicitudAnalisis(BaseModel):
    """Modelo para la solicitud de análisis de mensaje"""
    contenido: str = Field(..., min_length=1, max_length=5000, description="Contenido del mensaje a analizar")


class RespuestaAnalisis(BaseModel):
    """Modelo para la respuesta del análisis"""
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


class MensajeAnalizadoResponse(BaseModel):
    """Modelo para respuesta de mensaje analizado"""
    id: int
    contenido: str
    clasificacion: str
    fecha_analisis: datetime
    
    class Config:
        from_attributes = True


@router.post("/analizar", response_model=RespuestaAnalisis, summary="Analizar mensaje")
async def analizar_mensaje_endpoint(solicitud: SolicitudAnalisis):
    """
    Analiza un mensaje y determina si es spam, peligroso o legítimo.
    
    - **contenido**: El texto del mensaje a analizar (máximo 5000 caracteres)
    
    Retorna la clasificación y detalles del análisis.
    """
    try:
        resultado = procesar_analisis(solicitud.contenido)
        return RespuestaAnalisis(**resultado)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al analizar mensaje: {str(e)}")


@router.get("/historial", response_model=List[MensajeAnalizadoResponse], summary="Obtener historial")
async def obtener_historial(limite: int = 100):
    """
    Obtiene el historial de análisis realizados.
    
    - **limite**: Número máximo de registros a retornar (por defecto 100)
    
    Retorna una lista de mensajes analizados ordenados por fecha descendente.
    """
    try:
        analisis = obtener_todos_los_analisis(limite=limite)
        return [MensajeAnalizadoResponse.model_validate(item) for item in analisis]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al obtener historial: {str(e)}")


@router.get("/analisis/{id_analisis}", response_model=MensajeAnalizadoResponse, summary="Obtener análisis por ID")
async def obtener_analisis(id_analisis: int):
    """
    Obtiene un análisis específico por su ID.
    
    - **id_analisis**: ID del análisis a buscar
    
    Retorna los detalles del análisis si existe.
    """
    analisis = obtener_analisis_por_id(id_analisis)
    if not analisis:
        raise HTTPException(status_code=404, detail=f"Análisis con ID {id_analisis} no encontrado")
    return MensajeAnalizadoResponse.model_validate(analisis)

