@echo off
rem Builds the app, copies it to your apps folder and adds it to the Start menu.
rem Run it again to update. Progress and notes are stored elsewhere and are not touched.
setlocal
set "TARGET=%LOCALAPPDATA%\Programs\Genealogy of Ideas"
if not exist "%TARGET%\Genealogy of Ideas.exe" goto build
tasklist /fi "imagename eq Genealogy of Ideas.exe" | find /i "Genealogy" >nul
if not errorlevel 1 (
  echo Close Genealogy of Ideas first, then run this again.
  exit /b 1
)
:build
call "%~dp0build.cmd"
if errorlevel 1 exit /b 1
robocopy "%~dp0dist" "%TARGET%" /mir /njh /njs /ndl /nfl /np >nul
if errorlevel 8 (
  echo Copying to "%TARGET%" failed.
  exit /b 1
)
powershell -NoProfile -Command "$s=(New-Object -ComObject WScript.Shell).CreateShortcut([Environment]::GetFolderPath('Programs')+'\Genealogy of Ideas.lnk'); $s.TargetPath=$env:TARGET+'\Genealogy of Ideas.exe'; $s.WorkingDirectory=$env:TARGET; $s.Description='How thinkers and books reply to each other'; $s.Save()"
if errorlevel 1 exit /b 1
echo Installed. Open it from the Start menu: Genealogy of Ideas
exit /b 0
