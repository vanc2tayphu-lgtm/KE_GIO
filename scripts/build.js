const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const source = path.join(root, "public");
const output = path.join(root, "dist");

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const sourcePath = path.join(from, entry.name);
    const outputPath = path.join(to, entry.name);
    if (entry.isDirectory()) {
      copyDir(sourcePath, outputPath);
    } else {
      fs.copyFileSync(sourcePath, outputPath);
    }
  }
}

try {
  fs.rmSync(output, { recursive: true, force: true });
  copyDir(source, output);
  for (const file of ["pdfmake.min.js", "vfs_fonts.js"]) {
    fs.copyFileSync(path.join(root, "node_modules", "pdfmake", "build", file), path.join(output, file));
  }
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (url || key) {
    if (url !== "https://uttqgyywczlxplcukayr.supabase.co" || !key?.startsWith("sb_publishable_")) {
      throw new Error("Expected SUPABASE_URL and a public sb_publishable_ key");
    }
    fs.writeFileSync(path.join(output, "config.js"), "window.KG_CONFIG = " + JSON.stringify({url,key}) + ";");
  }
  console.log("Static app built to dist/");
} catch (error) {
  console.error(error);
  process.exit(1);
}
