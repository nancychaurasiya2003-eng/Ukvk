@echo off
start /b cmd /c "npm run dev > dev_new_log.txt 2>&1"
timeout /t 15
.\cloudflared.exe tunnel --url http://localhost:3000 > cf_new_link.log 2>&1
