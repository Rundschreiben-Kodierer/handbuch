@echo off
chcp 65001 >nul
rem Startet die lokale Vorschau der Website und oeffnet sie im Browser.
rem Beenden: dieses Fenster schliessen oder Ctrl + C druecken.
rem Siehe Wegleitung, Kapitel 2.4.
cd /d "%~dp0"

where npm >nul 2>nul
if errorlevel 1 (
  echo Node.js ist nicht installiert oder wird nicht gefunden. Siehe Wegleitung, Kapitel 2.1.
  pause
  exit /b 1
)
where sass >nul 2>nul
if errorlevel 1 (
  echo Dart Sass ist nicht installiert oder nicht im Path. Siehe Wegleitung, Kapitel 2.1.
  pause
  exit /b 1
)
if not exist "node_modules\hugo-extended" (
  echo Erste Einrichtung: Hugo und Gestaltungspaket werden installiert. Das dauert einige Minuten.
  call npm ci
  if errorlevel 1 (
    echo Die Einrichtung ist fehlgeschlagen. Siehe Wegleitung, Kapitel 6.
    pause
    exit /b 1
  )
)

echo Die Vorschau startet. Der Browser oeffnet sich, sobald sie bereit ist.
echo Beenden: dieses Fenster schliessen.
call npm run vorschau
pause
