from sqlmodel import Session, select
from typing import List, Optional
from datetime import datetime

from models.mensaje import MensajeAnalizado
from utils.clasificador import analizar_mensaje
from database import obtener_sesion


def procesar_analisis(contenido: str) -> dict:
    """
    Procesa el análisis de un mensaje: limpia, analiza y guarda en BD.
    
    Args:
        contenido: Texto del mensaje a analizar
        
    Returns:
        Diccionario con el resultado del análisis y el ID guardado
    """
    # Analizar el mensaje
    resultado_analisis = analizar_mensaje(contenido)
    
    # Crear registro en la base de datos
    mensaje_analizado = MensajeAnalizado(
        contenido=contenido,
        clasificacion=resultado_analisis["clasificacion"],
        fecha_analisis=datetime.now()
    )
    
    # Guardar en la base de datos
    with obtener_sesion() as sesion:
        sesion.add(mensaje_analizado)
        sesion.commit()
        sesion.refresh(mensaje_analizado)
    
    # Combinar resultado del análisis con el ID guardado
    resultado_analisis["id"] = mensaje_analizado.id
    resultado_analisis["fecha_analisis"] = mensaje_analizado.fecha_analisis.isoformat()
    resultado_analisis["contenido"] = contenido
    
    return resultado_analisis


def obtener_todos_los_analisis(limite: int = 100) -> List[MensajeAnalizado]:
    """
    Obtiene todos los análisis guardados, ordenados por fecha descendente.
    
    Args:
        limite: Número máximo de registros a retornar
        
    Returns:
        Lista de mensajes analizados
    """
    with obtener_sesion() as sesion:
        declaracion = select(MensajeAnalizado).order_by(
            MensajeAnalizado.fecha_analisis.desc()
        ).limit(limite)
        resultados = sesion.exec(declaracion).all()
        return list(resultados)


def obtener_analisis_por_id(id_analisis: int) -> Optional[MensajeAnalizado]:
    """
    Obtiene un análisis específico por su ID.
    
    Args:
        id_analisis: ID del análisis a buscar
        
    Returns:
        Mensaje analizado o None si no existe
    """
    with obtener_sesion() as sesion:
        return sesion.get(MensajeAnalizado, id_analisis)

