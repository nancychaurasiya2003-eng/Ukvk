const fs = require('fs');
const files = ['cf_log_new.txt', 'cf_log.txt', 'tunnel_link.txt'];
files.forEach(file => {
  if (fs.existsSync(file)) {
    const buf = fs.readFileSync(file);
    // Check for byte order mark (BOM) for UTF-16LE: ff fe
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
