@echo off
rem Compile once, then run the demo:  run.cmd S002 [--trace] [--chat] [--class] [--search "words"] [--live]
cd /d "%~dp0"
call mvnw.cmd -q -B compile dependency:build-classpath -Dmdep.outputFile=target\classpath.txt >nul || exit /b 1
set /p CP=<target\classpath.txt
java -cp "target\classes;%CP%" edu.example.gradebook.ai.Main %*
