# 🚀 Instrucciones de Ejecución Rápida

## Backend (FastAPI)

1. **Abrir terminal en la carpeta `backend`**:
   ```bash
   cd backend
   ```

2. **Crear y activar entorno virtual** (recomendado):
   ```bash
   python -m venv venv
   ```
   
   **Windows:**
   ```bash
   venv\Scripts\activate
   ```
   
   **Linux/Mac:**
   ```bash
   source venv/bin/activate
   ```

3. **Instalar dependencias**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Ejecutar el servidor**:
   ```bash
   python main.py
   ```

   El backend estará disponible en: **http://localhost:8000**
   - Documentación Swagger: **http://localhost:8000/docs**

---

## Frontend (React + Vite)

1. **Abrir una NUEVA terminal en la carpeta `frontend`**:
   ```bash
   cd frontend
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Ejecutar el servidor de desarrollo**:
   ```bash
   npm run dev
   ```

   El frontend estará disponible en: **http://localhost:5173**

---

## ⚠️ Importante

- **Ejecutar primero el backend** antes de iniciar el frontend
- Mantener ambas terminales abiertas mientras uses la aplicación
- La base de datos SQLite se crea automáticamente al iniciar el backend

---

## 🧪 Probar la Aplicación

1. Abre el navegador en `http://localhost:5173`
2. Ingresa un mensaje sospechoso en el campo de texto
3. Haz clic en "Analizar Mensaje"
4. Revisa el resultado y el historial

**Ejemplo de mensaje sospechoso:**
```
Tu cuenta bancaria ha sido bloqueada por seguridad. 
Haz clic aquí para verificar tu identidad y desbloquear tu cuenta.
Es urgente, tienes 24 horas.
```




