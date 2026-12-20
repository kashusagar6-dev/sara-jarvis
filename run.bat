@echo off
title SARA v14
cd /d %~dp0
echo SARA v14 shuru ho raha hai...
echo Purana SARA band kar raha hoon...
powershell -NoProfile -Command "Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -and $_.ProcessId -ne $PID -and ($_.CommandLine -match 'sara[\\/]app[\\/]main\.js' -or $_.CommandLine -match 'SARA[\\/]scripts[\\/]start\.js' -or ($_.Name -eq 'electron.exe' -and $_.CommandLine -match 'sara')) } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }" >nul 2>nul
timeout /t 1 /nobreak >nul
where node >nul 2>nul || (echo Node.js install karo: https://nodejs.org & pause & exit /b)
if not exist node_modules (echo Pehli baar setup ho raha hai... & call npm ci)
echo Voice setup check ho raha hai...
call node scripts\setup-voice.js
echo SARA v14 chal raha hai. Hey SARA bolo, purple HUD on hoga. SARA ka apna alag mouse chalega, tumhara mouse tumhare paas rahega.
call npm start
pause
