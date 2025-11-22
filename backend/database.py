from sqlmodel import SQLModel, create_engine, Session
from pathlib import Path

# Ruta de la base de datos SQLite
BASE_DIR = Path(__file__).parent
DATABASE_URL = f"sqlite:///{BASE_DIR}/guardian_digital.db"

# Crear motor de base de datos
motor = create_engine(DATABASE_URL, echo=False, connect_args={"check_same_thread": False})


def crear_tablas():
    """Crea todas las tablas definidas en los modelos"""
    from .models.mensaje import MensajeAnalizado
    SQLModel.metadata.create_all(motor)


def obtener_sesion():
    """
    Genera una sesión de base de datos.
    Úsala con un contexto 'with' para asegurar el cierre correcto.
    
    Returns:
        Session: Sesión de SQLModel
    """
    return Session(motor)




