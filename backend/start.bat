@echo off
echo Iniciando Guardian Digital Backend...
cd /d "%~dp0"
call venv\Scripts\activate.bat
python main.py
pause



