from typing import Dict, Any
from utils.limpieza import limpiar_texto, extraer_palabras


# Palabras clave asociadas a diferentes niveles de riesgo
PALABRAS_PELIGROSAS = {
    "banco", "clave", "bloqueado", "urgente", "transferencia", "premio",
    "ganador", "cuenta", "suspender", "verificar", "confirmar", "cvv",
    "tarjeta", "vencimiento", "seguridad", "acceso", "contraseña",
    "phishing", "estafa", "fraude", "dinero", "millones", "gratis",
    "click", "enlace", "link", "sospechoso", "alerta", "inmediato"
}

PALABRAS_SPAM = {
    "oferta", "descuento", "promoción", "ahora", "limitado", "tiempo",
    "llamar", "contactar", "publicidad", "marketing", "comprar", "vender"
}


def analizar_mensaje(contenido: str) -> Dict[str, Any]:
    """
    Analiza un mensaje y determina su clasificación basándose
    en palabras clave sospechosas.
    
    Args:
        contenido: Texto del mensaje a analizar
        
    Returns:
        Diccionario con la clasificación y detalles del análisis
    """
    if not contenido or len(contenido.strip()) == 0:
        return {
            "clasificacion": "legitimo",
            "puntuacion_riesgo": 0,
            "palabras_detectadas": [],
            "razon": "Mensaje vacío"
        }
    
    # Limpiar y extraer palabras
    texto_limpio = limpiar_texto(contenido)
    palabras = extraer_palabras(texto_limpio)
    
    if not palabras:
        return {
            "clasificacion": "legitimo",
            "puntuacion_riesgo": 0,
            "palabras_detectadas": [],
            "razon": "No se encontraron palabras válidas"
        }
    
    # Contar palabras peligrosas y spam
    palabras_detectadas = []
    puntuacion_peligroso = 0
    puntuacion_spam = 0
    
    for palabra in palabras:
        if palabra in PALABRAS_PELIGROSAS:
            puntuacion_peligroso += 2
            palabras_detectadas.append({"palabra": palabra, "tipo": "peligroso"})
        elif palabra in PALABRAS_SPAM:
            puntuacion_spam += 1
            palabras_detectadas.append({"palabra": palabra, "tipo": "spam"})
    
    # Determinar clasificación final
    puntuacion_total = puntuacion_peligroso + puntuacion_spam
    
    if puntuacion_peligroso >= 4 or puntuacion_total >= 6:
        clasificacion = "peligroso"
        razon = f"Alto riesgo detectado. Puntuación: {puntuacion_total}"
    elif puntuacion_spam >= 3 or puntuacion_total >= 3:
        clasificacion = "spam"
        razon = f"Características de spam detectadas. Puntuación: {puntuacion_total}"
    else:
        clasificacion = "legitimo"
        razon = "Mensaje parece legítimo"
    
    return {
        "clasificacion": clasificacion,
        "puntuacion_riesgo": puntuacion_total,
        "puntuacion_peligroso": puntuacion_peligroso,
        "puntuacion_spam": puntuacion_spam,
        "palabras_detectadas": palabras_detectadas,
        "razon": razon,
        "total_palabras": len(palabras)
    }

