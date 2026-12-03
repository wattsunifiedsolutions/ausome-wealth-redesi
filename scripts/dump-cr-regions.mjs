import fs from 'fs';
const d = fs.readFileSync('/tmp/cr_decoded_bottom.txt', 'utf8');
// #closing reference area
console.log('=== #closing ref (36120-36480) ===');
console.log(d.slice(36120, 36480));
console.log('\n=== resource+closing section (52100-58200) ===');
console.log(d.slice(52100, 58200));
