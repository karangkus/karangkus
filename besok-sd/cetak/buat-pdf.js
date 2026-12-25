// node buat-pdf.js  ->  kartu-dapur-kode-rahasia.pdf (butuh Playwright dan internet untuk hurufnya)
const { chromium } = require("playwright"), path = require("path");
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); p.on("pageerror", e => { console.error(e.message); process.exitCode = 1; });
  await p.goto("file://" + path.join(__dirname, "kartu.html")); await p.evaluate(() => document.fonts.ready);
  console.log("huruf termuat:", await p.evaluate(() => [...document.fonts].filter(f => f.status === "loaded").length));
  const lebih = await p.evaluate(() => [...document.querySelectorAll(".hal,.resep,.kode")].filter(e => e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1).map(e => e.className + ": " + e.textContent.slice(0, 40)));
  if (lebih.length) { console.error("MELUBER", lebih); process.exitCode = 1; }
  await p.pdf({ path: path.join(__dirname, "kartu-dapur-kode-rahasia.pdf"), preferCSSPageSize: true, printBackground: true }); await b.close();
})();
