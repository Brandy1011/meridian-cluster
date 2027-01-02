// Repo-tree build: the app ships prebuilt; copy its committed package to MGU_OUT.
var fs = require('fs');
var path = require('path');
var id = process.argv[2];
var version = process.argv[3];
var name = id + '@' + version + '.tgz';
var src = path.join(process.cwd(), name);
var out = process.env.MGU_OUT;
if (!out) { console.error('MGU_OUT not set'); process.exit(1); }
fs.copyFileSync(src, path.join(out, name));
console.log('copied ' + name);
