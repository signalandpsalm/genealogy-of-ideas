@echo off
rem Builds the app and installs it on the phone connected by USB (with USB debugging on).
setlocal
cd /d "%~dp0"
call "%~dp0build.cmd" || exit /b 1
set "ADB=adb"
where adb >nul 2>nul || set "ADB=%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe"
"%ADB%" install -r dist\Genealogy-of-Ideas.apk
if errorlevel 1 (
  echo Could not install. Connect one phone, turn on USB debugging and accept its prompt, then run this again.
  exit /b 1
)
echo Installed. Look for "Genealogy of Ideas" in the phone's app list.
