// A tiny stand-in for a linter: no tabs, no trailing spaces, no console.log.
const fs = require("node:fs");
const path = require("node:path");
let bad = 0;
for (const dir of ["src", "test"]) {
  for (const f of fs.readdirSync(dir)) {
    const lines = fs.readFileSync(path.join(dir, f), "utf8").split("\n");
    lines.forEach((l, i) => {
      if (/\t|\s+$/.test(l) || /console\.log/.test(l)) {
        console.error(`${dir}/${f}:${i + 1}: style problem`);
        bad++;
      }
    });
  }
}
process.exit(bad ? 1 : 0);
