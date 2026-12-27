@echo off
rem Builds the Windows app into desktop\dist. Needs the .NET 8 SDK.
setlocal
cd /d "%~dp0"
rem Start clean: a build that was interrupted can leave an exe that does not start.
if exist "dist\Genealogy of Ideas.exe" del /q "dist\Genealogy of Ideas.exe"
if exist "dist\Genealogy of Ideas.exe" (
  echo Close Genealogy of Ideas first, then run this again.
  exit /b 1
)
if exist dist rmdir /s /q dist
if exist obj rmdir /s /q obj
if exist bin rmdir /s /q bin
dotnet publish GenealogyOfIdeas.csproj -c Release -o dist -nologo
if errorlevel 1 (
  echo The build failed. Run this again; if it keeps failing, read the error above.
  exit /b 1
)
echo Done: "%~dp0dist\Genealogy of Ideas.exe"
