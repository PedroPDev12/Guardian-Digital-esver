# 🔧 Guía: Activar Entorno Virtual

Esta guía te ayudará a activar el entorno virtual dependiendo del shell que estés usando.

---

## 🪟 Windows

### Opción 1: PowerShell (Recomendado)

**Si estás en PowerShell:**
```powershell
cd backend
.\venv\Scripts\Activate.ps1
```

**Si obtienes un error de política de ejecución:**
```powershell
# Opción A: Cambiar política temporalmente (solo para esta sesión)
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
.\venv\Scripts\Activate.ps1

# Opción B: Usar el ejecutable de Python directamente (sin activar)
.\venv\Scripts\python.exe main.py
```

---

### Opción 2: CMD (Símbolo del sistema)

**Si estás en CMD:**
```cmd
cd backend
venv\Scripts\activate.bat
```

---

### Opción 3: Git Bash / WSL

**Si estás en Git Bash o WSL:**
```bash
cd backend
source venv/Scripts/activate
```

**Nota:** En Git Bash, también puedes usar:
```bash
source venv/Scripts/activate.sh  # Si existe
```

---

## 🐧 Linux / Mac

```bash
cd backend
source venv/bin/activate
```

---

## ✅ Verificar que está Activado

Después de activar, deberías ver `(venv)` al inicio de tu prompt:

```
(venv) PS D:\...\backend>
```

O en bash:
```
(venv) user@machine:~/backend$
```

---

## 🚀 Ejecutar sin Activar (Alternativa)

Si tienes problemas con la activación, puedes ejecutar Python directamente:

**Windows PowerShell:**
```powershell
cd backend
.\venv\Scripts\python.exe main.py
```

**Windows CMD:**
```cmd
cd backend
venv\Scripts\python.exe main.py
```

**Linux/Mac:**
```bash
cd backend
venv/bin/python main.py
```

---

## 🔍 Solución de Problemas

### Error: "No se puede cargar el archivo porque la ejecución de scripts está deshabilitada"

**Solución 1: Cambiar política de ejecución (PowerShell como Administrador)**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

**Solución 2: Ejecutar sin activar**
```powershell
.\venv\Scripts\python.exe main.py
```

**Solución 3: Usar CMD en lugar de PowerShell**
```cmd
venv\Scripts\activate.bat
```

---

### Error: "bash: .venvScriptsActivate.ps1: command not found"

**Problema:** Estás en bash pero intentando ejecutar un script de PowerShell.

**Solución:**
- Si estás en **Git Bash**: `source venv/Scripts/activate`
- Si estás en **WSL**: `source venv/bin/activate`
- O cambia a **PowerShell** y usa: `.\venv\Scripts\Activate.ps1`

---

### Error: "No such file or directory"

**Verifica que:**
1. Estás en el directorio correcto: `cd backend`
2. El entorno virtual existe: `ls venv` (o `dir venv` en Windows)
3. Si no existe, créalo: `python -m venv venv`

---

## 📝 Scripts de Inicio Incluidos

El proyecto incluye scripts que activan el entorno automáticamente:

**Windows CMD:**
```cmd
cd backend
start.bat
```

**Windows PowerShell:**
```powershell
cd backend
.\start.ps1
```

Estos scripts activan el entorno y ejecutan el servidor automáticamente.

---

## 💡 Recomendación

Para desarrollo en Windows, usa **PowerShell** con:
```powershell
cd backend
.\venv\Scripts\Activate.ps1
python main.py
```

Si tienes problemas, usa el ejecutable directamente:
```powershell
.\venv\Scripts\python.exe main.py
```

