const fs = require('fs');
const files = ['cf_err.txt', 'cf_log.txt', 'tunnel_link.txt', 'tunnel_link_new.txt', 'cf_link.txt'];
files.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`--- ${file} ---`);
    const content = fs.readFileSync(file);
    // Try utf16le first, then utf8
    let text = content.toString('utf16le');
    if (!text || text.trim() === '') {
      text = content.toString('utf8');
    }
    console.log(text);
  }
});
