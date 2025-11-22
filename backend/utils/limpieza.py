import re
from typing import List


def limpiar_texto(texto: str) -> str:
    """
    Limpia el texto eliminando caracteres especiales,
    convirtiendo a minúsculas y normalizando espacios.
    
    Args:
        texto: Texto original a limpiar
        
    Returns:
        Texto limpio y normalizado
    """
    if not texto:
        return ""
    
    # Convertir a minúsculas
    texto = texto.lower()
    
    # Eliminar caracteres especiales excepto letras, números y espacios
    texto = re.sub(r'[^a-záéíóúñ0-9\s]', '', texto)
    
    # Normalizar espacios múltiples a uno solo
    texto = re.sub(r'\s+', ' ', texto)
    
    # Eliminar espacios al inicio y final
    texto = texto.strip()
    
    return texto


def extraer_palabras(texto: str) -> List[str]:
    """
    Extrae palabras individuales del texto limpio.
    
    Args:
        texto: Texto del cual extraer palabras
        
    Returns:
        Lista de palabras extraídas
    """
    texto_limpio = limpiar_texto(texto)
    palabras = texto_limpio.split()
    return [palabra for palabra in palabras if len(palabra) > 0]

