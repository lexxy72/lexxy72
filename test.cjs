const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const logic = html.split('<script id="logic">')[1].split('</script>')[0];
const results = vm.runInNewContext(logic + '\nchecks()', {}, { timeout: 1000 });
for (const [name, ok] of results) {
  console.log(ok ? 'PASS' : 'FAIL', name);
  if (!ok) process.exitCode = 1;
}
