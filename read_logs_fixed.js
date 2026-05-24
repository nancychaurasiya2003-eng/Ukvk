const fs = require('fs');
const files = ['fresh_tunnel_log.txt', 'fresh_tunnel_err.txt', 'dev_log_new.txt', 'dev_err_restart.txt'];
files.forEach(file => {
  if (fs.existsSync(file)) {
    const buf = fs.readFileSync(file);
    let text = '';
    if (buf[0] === 0xff && buf[1] === 0xfe) {
      text = buf.toString('utf16le');
    } else {
      text = buf.toString('utf8');
    }
    console.log(`--- ${file} ---`);
    console.log(text);
  } else {
    console.log(`--- ${file} not found ---`);
  }
});
