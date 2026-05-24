const http = require('http');
http.get('http://api.ipify.org', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    require('fs').writeFileSync('final_ip.txt', data);
    console.log('IP: ' + data);
  });
});
