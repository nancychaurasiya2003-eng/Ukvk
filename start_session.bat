@echo off
start /b cmd /c "npm run dev > dev_out_new.log 2>&1"
timeout /t 10
.\cloudflared.exe tunnel --url http://localhost:3000 > cf_final_link_out.txt 2>&1
