// Copies the web app into www/ and bundles the Excel library so the app works fully offline.
const fs = require("fs"), path = require("path");
const out = path.join(__dirname, "www");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const f of fs.readdirSync(from)) {
    const a = path.join(from, f), b = path.join(to, f);
    fs.statSync(a).isDirectory() ? copyDir(a, b) : fs.copyFileSync(a, b);
  }
}
copyDir(path.join(__dirname, "src"), out);
const ex = path.join(__dirname, "node_modules", "exceljs", "dist", "exceljs.min.js");
if (!fs.existsSync(ex)) { console.error("exceljs not found. Run: npm install exceljs"); process.exit(1); }
fs.copyFileSync(ex, path.join(out, "exceljs.min.js"));
console.log("www/ is ready");
