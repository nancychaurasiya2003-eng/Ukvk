const fs = require('fs');
const buf = fs.readFileSync('cf_err_current.txt');
let text = '';
if (buf[0] === 0xff && buf[1] === 0xfe) {
  text = buf.toString('utf16le');
} else {
  text = buf.toString('utf8');
}
fs.writeFileSync('cf_err_utf8.txt', text);
console.log('Done.');
