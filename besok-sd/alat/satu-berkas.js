// Menggabungkan game dan semua suaranya jadi satu HTML. Pakai: node alat/satu-berkas.js hasil.html
const fs = require("fs"), path = require("path"), a = path.resolve(__dirname, ".."), baca = f => fs.readFileSync(path.join(a, f), "utf8");
const suara = Object.keys(require("../naskah.js")).map(k => `${JSON.stringify(k)}:"data:audio/mpeg;base64,${fs.readFileSync(path.join(a, "suara", k + ".mp3")).toString("base64")}"`).join(",\n");
const html = baca("index.html").replace(/<script src="([^"]+)"><\/script>/g, (_, f) => `<script>\n${baca(f)}</script>`)
  .replace("</main>", () => `</main>\n<script>window.SUARA={\n${suara}};</script>`);
fs.writeFileSync(process.argv[2], html);
