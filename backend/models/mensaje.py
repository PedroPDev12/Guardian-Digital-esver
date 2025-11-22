from sqlmodel import SQLModel, Field
from datetime import datetime
from typing import Optional


class MensajeAnalizado(SQLModel, table=True):
    """Modelo para almacenar mensajes analizados en la base de datos"""
    
    id: Optional[int] = Field(default=None, primary_key=True)
    contenido: str = Field(index=True)
    clasificacion: str = Field(index=True)  # spam, legitimo, peligroso
    fecha_analisis: datetime = Field(default_factory=datetime.now)




