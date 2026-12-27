@echo off
rem Builds the Android app into android\dist, using only the Android SDK's own tools (no Gradle).
rem Needs a JDK (17 or newer), and SDK platform 36 with build-tools 36.1.0.
rem "build.cmd debug" makes a debuggable copy for testing.
setlocal
cd /d "%~dp0"
if not defined ANDROID_HOME set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
if not defined JAVA_HOME set "JAVA_HOME=%LOCALAPPDATA%\Android\jdk-21"
set "TOOLS=%ANDROID_HOME%\build-tools\36.1.0"
set "PLATFORM=%ANDROID_HOME%\platforms\android-36\android.jar"
set "KEY=%USERPROFILE%\.android\genealogy-of-ideas.keystore"
set "APK=dist\Genealogy-of-Ideas.apk"
set "DEBUG="
if /i "%~1"=="debug" (
  set "DEBUG=--debug-mode"
  set "APK=dist\Genealogy-of-Ideas-debug.apk"
)
if not exist "%JAVA_HOME%\bin\javac.exe" echo No JDK at "%JAVA_HOME%". Set JAVA_HOME.& exit /b 1
if not exist "%TOOLS%\aapt2.exe" echo No build-tools 36.1.0 in "%ANDROID_HOME%". Set ANDROID_HOME.& exit /b 1
if not exist "%PLATFORM%" echo No platform 36 in "%ANDROID_HOME%".& exit /b 1

if exist obj rmdir /s /q obj
if exist "%APK%" del /q "%APK%"
mkdir obj\web\assets\app obj\gen obj\classes obj\dex
if not exist dist mkdir dist

rem The web app itself, packed as assets/app.
copy /y ..\index.html obj\web\assets\app\ >nul || goto failed
copy /y ..\styles.css obj\web\assets\app\ >nul || goto failed
xcopy /e /i /q ..\src obj\web\assets\app\src >nul || goto failed
xcopy /e /i /q ..\fonts obj\web\assets\app\fonts >nul || goto failed

"%TOOLS%\aapt2.exe" compile --dir res -o obj\res.zip || goto failed
"%TOOLS%\aapt2.exe" link %DEBUG% -o obj\app.apk -I "%PLATFORM%" --manifest AndroidManifest.xml --java obj\gen obj\res.zip || goto failed
dir /s /b java\*.java obj\gen\*.java > obj\sources.txt
"%JAVA_HOME%\bin\javac.exe" -encoding UTF-8 --release 11 -Xlint:-options -classpath "%PLATFORM%" -d obj\classes @obj\sources.txt || goto failed
"%JAVA_HOME%\bin\jar.exe" cf obj\classes.jar -C obj\classes . || goto failed
call "%TOOLS%\d8.bat" --release --min-api 26 --lib "%PLATFORM%" --output obj\dex obj\classes.jar || goto failed
rem jar adds the web files, because aapt2 on Windows stores their paths with backslashes, which Android cannot open.
"%JAVA_HOME%\bin\jar.exe" ufM obj\app.apk -C obj\dex classes.dex -C obj\web assets || goto failed
"%JAVA_HOME%\bin\jar.exe" tf obj\app.apk | findstr /x /c:"assets/app/index.html" >nul || goto failed
"%TOOLS%\zipalign.exe" -f 4 obj\app.apk obj\aligned.apk || goto failed

rem Android only installs an update signed with the same key, so this key must be kept.
if not exist "%KEY%" (
  if not exist "%USERPROFILE%\.android" mkdir "%USERPROFILE%\.android"
  powershell -NoProfile -Command "[IO.File]::WriteAllText($env:KEY + '.pass', [guid]::NewGuid().ToString('N'))" || goto failed
  "%JAVA_HOME%\bin\keytool.exe" -genkeypair -keystore "%KEY%" -storepass:file "%KEY%.pass" -alias app -keyalg RSA -keysize 3072 -validity 20000 -dname "CN=Genealogy of Ideas" || goto failed
)
call "%TOOLS%\apksigner.bat" sign --ks "%KEY%" --ks-pass "file:%KEY%.pass" --out "%APK%" obj\aligned.apk || goto failed
del /q "%APK%.idsig" 2>nul
echo Done: "%~dp0%APK%"
exit /b 0

:failed
echo The build failed. Read the error above.
exit /b 1
