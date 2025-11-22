# 🔍 Debug: Problemas Encontrados y Soluciones

## Problemas Identificados

### 1. ❌ Error: Ejecutar `.bat` en Bash
**Problema:**
```
bash: @echo: command not found
bash: cd: too many arguments
bash: call: command not found
```

**Causa:** Los archivos `.bat` son scripts de Windows CMD, no funcionan en Bash/Linux.

**Solución:** 
- Usar PowerShell en Windows: `.\start.ps1`
- O usar CMD: `start.bat`
- O ejecutar comandos directamente en PowerShell

---

### 2. ❌ Error: ModuleNotFoundError: No module named 'fastapi'
**Problema:**
```
ModuleNotFoundError: No module named 'fastapi'
```

**Causa:** Las dependencias de Python no estaban instaladas en el entorno virtual.

**Solución Aplicada:**
```powershell
cd backend
.\venv\Scripts\python.exe -m pip install -r requirements.txt
```

---

### 3. ❌ Error: Política de Ejecución de PowerShell
**Problema:**
```
No se puede cargar el archivo ... porque la ejecución de scripts está deshabilitada
```

**Causa:** La política de ejecución de PowerShell bloquea la ejecución de scripts.

**Soluciones:**
1. **Usar `npm.cmd` en lugar de `npm`** (evita el problema):
   ```powershell
   npm.cmd install
   npm.cmd run dev
   ```

2. **O cambiar la política de ejecución** (requiere permisos de administrador):
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

3. **O usar el ejecutable de Python directamente**:
   ```powershell
   .\venv\Scripts\python.exe main.py
   ```

---

### 4. ⚠️ Dependencias del Frontend No Instaladas
**Problema:** El directorio `node_modules` no existía.

**Solución Aplicada:**
```powershell
cd frontend
npm.cmd install
```

---

## ✅ Soluciones Implementadas

### 1. Instalación de Dependencias
- ✅ Backend: Dependencias de Python instaladas en el entorno virtual
- ✅ Frontend: Dependencias de Node.js instaladas con `npm.cmd install`

### 2. Script de Inicio Mejorado
Se creó `iniciar-proyecto.ps1` que:
- Inicia ambos servicios en ventanas separadas
- Verifica que los servicios estén corriendo
- Muestra las URLs del proyecto
- Maneja errores de política de ejecución

### 3. Comandos Directos para Iniciar

**Backend:**
```powershell
cd backend
.\venv\Scripts\python.exe main.py
```

**Frontend:**
```powershell
cd frontend
npm.cmd run dev
```

---

## 🚀 Cómo Ejecutar el Proyecto

### Opción 1: Script Automático (Recomendado)
```powershell
.\iniciar-proyecto.ps1
```

### Opción 2: Manual - Dos Terminales

**Terminal 1 - Backend:**
```powershell
cd backend
.\venv\Scripts\python.exe main.py
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm.cmd run dev
```

### Opción 3: Scripts Originales (si la política lo permite)
```powershell
# Backend
cd backend
.\start.ps1

# Frontend (en otra terminal)
cd frontend
.\start.ps1
```

---

## 📋 Verificación de Estado

### Verificar que los servicios estén corriendo:

**Backend:**
```powershell
Invoke-WebRequest -Uri http://localhost:8000/health -UseBasicParsing
```

**Frontend:**
```powershell
Invoke-WebRequest -Uri http://localhost:5173 -UseBasicParsing
```

**Ver puertos en uso:**
```powershell
netstat -ano | findstr ":8000 :5173"
```

---

## 🔗 URLs del Proyecto

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8000
- **Swagger Docs:** http://localhost:8000/docs
- **Health Check:** http://localhost:8000/health

---

## 📝 Notas Importantes

1. **Política de Ejecución:** Si sigues teniendo problemas, usa `npm.cmd` y `.\venv\Scripts\python.exe` directamente.

2. **Puertos:** Si los puertos 8000 o 5173 están en uso, cierra otros programas que los usen.

3. **Entorno Virtual:** Asegúrate de que el entorno virtual del backend esté activado o usa el ejecutable directamente.

4. **Dependencias:** Si cambias las dependencias, reinstala:
   - Backend: `.\venv\Scripts\python.exe -m pip install -r requirements.txt`
   - Frontend: `npm.cmd install`

---

## ✅ Estado Actual

- ✅ Dependencias del backend instaladas
- ✅ Dependencias del frontend instaladas
- ✅ Script de inicio mejorado creado
- ✅ Servicios listos para ejecutar

