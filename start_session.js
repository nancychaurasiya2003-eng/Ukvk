const { spawn } = require('child_process');
const fs = require('fs');

console.log('Starting Next.js on port 3000...');
const next = spawn('npm', ['run', 'dev', '--', '-p', '3000'], { shell: true });
next.stdout.on('data', data => console.log(`[Next] ${data}`));

console.log('Starting Tunnel (Cloudflare)...');
const tunnel = spawn('.\\cloudflared.exe', ['tunnel', '--url', 'http://localhost:3000'], { shell: true });

tunnel.stderr.on('data', (data) => {
    const output = data.toString();
    console.log(`[Tunnel] ${output}`);
    if (output.includes('trycloudflare.com')) {
        const match = output.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);
        if (match) {
            const link = match[0];
            fs.writeFileSync('current_live_link.txt', link);
            console.log(`LINK_FOUND: ${link}`);
        }
    }
});

tunnel.stderr.on('data', (data) => {
    console.error(`[Tunnel Error] ${data}`);
});
