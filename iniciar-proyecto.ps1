# Script para iniciar Guardian Digital
# Uso: .\iniciar-proyecto.ps1

Write-Host "🚀 Iniciando Guardian Digital..." -ForegroundColor Cyan
Write-Host ""

# Obtener el directorio del script
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendDir = Join-Path $scriptDir "backend"
$frontendDir = Join-Path $scriptDir "frontend"

# Verificar que existan los directorios
if (-not (Test-Path $backendDir)) {
    Write-Host "❌ Error: No se encuentra el directorio backend" -ForegroundColor Red
    exit 1
}

if (-not (Test-Path $frontendDir)) {
    Write-Host "❌ Error: No se encuentra el directorio frontend" -ForegroundColor Red
    exit 1
}

# Iniciar Backend
Write-Host "📦 Iniciando Backend (FastAPI)..." -ForegroundColor Yellow
$backendProcess = Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "cd '$backendDir'; Write-Host '🛡️ Guardian Digital Backend' -ForegroundColor Green; Write-Host 'Puerto: http://localhost:8000' -ForegroundColor Cyan; Write-Host ''; .\venv\Scripts\python.exe main.py"
) -PassThru -WindowStyle Normal

Start-Sleep -Seconds 2

# Iniciar Frontend
Write-Host "🎨 Iniciando Frontend (React + Vite)..." -ForegroundColor Yellow
$frontendProcess = Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "cd '$frontendDir'; Write-Host '🎨 Guardian Digital Frontend' -ForegroundColor Green; Write-Host 'Puerto: http://localhost:5173' -ForegroundColor Cyan; Write-Host ''; npm.cmd run dev"
) -PassThru -WindowStyle Normal

Write-Host ""
Write-Host "✅ Servicios iniciados en ventanas separadas" -ForegroundColor Green
Write-Host ""
Write-Host "📍 URLs del proyecto:" -ForegroundColor Cyan
Write-Host "   Frontend: http://localhost:5173" -ForegroundColor White
Write-Host "   Backend API: http://localhost:8000" -ForegroundColor White
Write-Host "   Swagger Docs: http://localhost:8000/docs" -ForegroundColor White
Write-Host ""
Write-Host "⏳ Esperando a que los servicios estén listos..." -ForegroundColor Yellow

# Esperar y verificar que los servicios estén corriendo
$maxAttempts = 30
$attempt = 0
$backendReady = $false
$frontendReady = $false

while ($attempt -lt $maxAttempts -and (-not $backendReady -or -not $frontendReady)) {
    Start-Sleep -Seconds 2
    $attempt++
    
    # Verificar backend
    if (-not $backendReady) {
        try {
            $response = Invoke-WebRequest -Uri "http://localhost:8000/health" -UseBasicParsing -TimeoutSec 1 -ErrorAction Stop
            if ($response.StatusCode -eq 200) {
                $backendReady = $true
                Write-Host "✅ Backend listo en http://localhost:8000" -ForegroundColor Green
            }
        } catch {
            # Backend aún no está listo
        }
    }
    
    # Verificar frontend
    if (-not $frontendReady) {
        try {
            $response = Invoke-WebRequest -Uri "http://localhost:5173" -UseBasicParsing -TimeoutSec 1 -ErrorAction Stop
            if ($response.StatusCode -eq 200) {
                $frontendReady = $true
                Write-Host "✅ Frontend listo en http://localhost:5173" -ForegroundColor Green
            }
        } catch {
            # Frontend aún no está listo
        }
    }
    
    if ($attempt % 5 -eq 0) {
        Write-Host "   Esperando... ($attempt/$maxAttempts)" -ForegroundColor Gray
    }
}

Write-Host ""
if ($backendReady -and $frontendReady) {
    Write-Host "🎉 ¡Todo listo! Abre http://localhost:5173 en tu navegador" -ForegroundColor Green
} else {
    Write-Host "⚠️  Algunos servicios pueden tardar un poco más en iniciar" -ForegroundColor Yellow
    Write-Host "   Verifica las ventanas de PowerShell para ver el estado" -ForegroundColor Yellow
}
Write-Host ""
Write-Host "Para detener los servicios, cierra las ventanas de PowerShell" -ForegroundColor Gray

