@echo off
chcp 65001 >nul
rem Prueft die Website vor dem Weitergeben: Inhalte, Bau und interne Links.
rem Siehe Wegleitung, Kapitel 5.2.
cd /d "%~dp0"

if not exist "node_modules\hugo-extended" (
  echo Zuerst einmal Vorschau-starten.cmd ausfuehren - das richtet alles ein.
  pause
  exit /b 1
)
call npm run pruefen
if errorlevel 1 (
  echo.
  echo Es gibt Fehler - Datei und Zeile stehen oben. Siehe Wegleitung, Kapitel 6.
) else (
  echo.
  echo Alles in Ordnung: keine Fehler gefunden.
)
pause
