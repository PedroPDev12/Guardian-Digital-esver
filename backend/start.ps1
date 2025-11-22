Write-Host "Iniciando Guardian Digital Backend..." -ForegroundColor Green
Set-Location $PSScriptRoot
& .\venv\Scripts\Activate.ps1
python main.py




