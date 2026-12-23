/**
 * Planșele demonstrative A2 (RO și EN): WebP întreg, detaliu 3:2 și un PDF vectorial per limbă.
 * Rulare: bun scripts/demo-sheets.mjs [cod ...] [--draft]
 * Mediu: CHROME_PATH, CWEBP_PATH, SHEETS_TMP. `--draft` lasă PNG-urile în SHEETS_TMP și nu atinge public/.
 */
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setAdvances } from "./demo-sheets-lib.mjs";
import { sheets } from "./demo-sheets-content.mjs";

const root = join(import.meta.dirname, "..");
const outDir = join(root, "public/resurse");
const tmp = process.env.SHEETS_TMP ?? mkdtempSync(join(tmpdir(), "sheets-"));
mkdirSync(tmp, { recursive: true });
const args = process.argv.slice(2);
const draft = args.includes("--draft");
const only = args.filter((a) => !a.startsWith("--"));

const font = (file, range, family, weight) =>
  `@font-face{font-family:"${family}";font-weight:${weight};src:url(data:font/woff2;base64,${readFileSync(
    join(root, "public/fonts", file),
  ).toString("base64")}) format("woff2");unicode-range:${range}}`;
const css =
  font("ibm-plex-sans-400-latin-ext.woff2", "U+0100-02BA,U+1E00-1E9F", "IBM Plex Sans", "400 600") +
  font(
    "ibm-plex-sans-400-latin.woff2",
    "U+0000-00FF,U+2000-206F,U+2212",
    "IBM Plex Sans",
    "400 600",
  ) +
  "*{margin:0;padding:0}svg{display:block}body{background:#fff}";

const profile = mkdtempSync(join(tmpdir(), "chrome-"));
const chrome = spawn(
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  [
    "--headless=new",
    "--remote-debugging-port=0",
    "--no-first-run",
    "--hide-scrollbars",
    `--user-data-dir=${profile}`,
    "about:blank",
  ],
  { stdio: ["ignore", "ignore", "pipe"] },
);
const endpoint = await new Promise((resolve, reject) => {
  let log = "";
  chrome.stderr.on("data", (chunk) => {
    log += chunk;
    const found = log.match(/ws:\/\/\S+/);
    if (found) resolve(found[0]);
  });
  chrome.on("error", reject);
  chrome.on("exit", () => reject(new Error(`Chrome s-a oprit: ${log}`)));
});
const targets = await (await fetch(`http://127.0.0.1:${new URL(endpoint).port}/json`)).json();
const socket = new WebSocket(targets.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((resolve) => (socket.onopen = resolve));
let id = 0;
const pending = new Map();
socket.onmessage = ({ data }) => {
  const message = JSON.parse(data);
  const handler = pending.get(message.id);
  if (!handler) return;
  pending.delete(message.id);
  if (message.error) handler.reject(new Error(message.error.message));
  else handler.resolve(message.result);
};
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    pending.set(++id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
const evaluate = async (expression) => {
  const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description);
  return r.result.value;
};
/** Încarcă HTML-ul și așteaptă fonturile. */
const load = async (html) => {
  const file = join(tmp, "page.html");
  writeFileSync(file, `<!doctype html><meta charset="utf-8"><style>${css}</style>${html}`);
  await send("Page.navigate", { url: `file://${file}` });
  for (let i = 0; i < 100; i++) {
    const ready = await evaluate(
      `location.href.endsWith("page.html") && document.readyState === "complete" && document.fonts.ready.then(() => document.querySelectorAll("svg,i").length)`,
    );
    if (ready) return;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("Pagina nu s-a încărcat.");
};
const shot = async (path, clip, scale) => {
  const r = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    clip: { ...clip, scale },
  });
  writeFileSync(path, Buffer.from(r.data, "base64"));
};
const webp = (from, to, quality) =>
  execFileSync(process.env.CWEBP_PATH ?? "/opt/homebrew/bin/cwebp", [
    "-quiet",
    "-m",
    "6",
    "-sharp_yuv",
    "-q",
    String(quality),
    from,
    "-o",
    to,
  ]);

try {
  await send("Page.enable");
  await send("Runtime.enable");
  await load(
    `<i style="font-family:'IBM Plex Sans'">aășțâî</i><b style="font:600 9px 'IBM Plex Sans'">aș</b>`,
  );
  setAdvances(
    await evaluate(`(() => {
      const ctx = document.createElement("canvas").getContext("2d");
      const chars = [...Array(224).keys()].map((i) => String.fromCharCode(i + 32)).join("") + "ăĂșȘțȚ–—−„”“’…";
      return Object.fromEntries([400, 600].map((w) => {
        ctx.font = w + " 1000px 'IBM Plex Sans'";
        return [w, Object.fromEntries([...chars].map((c) => [c, ctx.measureText(c).width / 1000]))];
      }));
    })()`),
  );
  for (const lang of ["ro", "en"]) {
    const pages = [];
    for (const { code, crop, build, raster } of sheets) {
      if (only.length && !only.includes(code)) continue;
      const S = build(lang);
      for (const problem of S.overlaps()) console.warn(`${code}-${lang}: ${problem}`);
      const { width = 594, height = 420 } = raster ?? {};
      const svg = S.svg(width, height, raster?.background);
      if (!raster) pages.push(svg);
      const px = 1200;
      await send("Emulation.setDeviceMetricsOverride", {
        width: px,
        height: Math.round((px * height) / width),
        deviceScaleFactor: 1,
        mobile: false,
      });
      await load(`<div style="width:${px}px">${svg}</div>`);
      const full = { x: 0, y: 0, width: px, height: Math.floor((px * height) / width) };
      const name = `${code}-${lang}`;
      const png = (kind) => join(tmp, `${kind}-${name}.png`);
      if (!raster) {
        await shot(png("full"), full, 2);
        await shot(png("small"), full, 0.8);
      }
      const k = px / width;
      const [cx, cy, cw] = crop;
      await shot(
        png("detail"),
        { x: cx * k, y: cy * k, width: cw * k, height: (cw * k * 2) / 3 },
        width / cw,
      );
      if (draft) {
        if (!raster) await shot(png("zoom"), full, 4);
        continue;
      }
      if (!raster) {
        webp(png("full"), join(outDir, `plansa-${name}-2400.webp`), 60);
        webp(png("small"), join(outDir, `plansa-${name}-960.webp`), 62);
      }
      webp(png("detail"), join(outDir, `detaliu-${name}-1200.webp`), 82);
    }
    if (!pages.length || (only.length && !draft)) continue;
    await load(
      `<style>@page{size:594mm 420mm;margin:0}svg{width:594mm;height:420mm;break-after:page}svg:last-child{break-after:auto}</style><title>NOD BIM</title>${pages.join("")}`,
    );
    const { data } = await send("Page.printToPDF", {
      paperWidth: 594 / 25.4,
      paperHeight: 420 / 25.4,
      preferCSSPageSize: true,
      printBackground: true,
      marginTop: 0,
      marginBottom: 0,
      marginLeft: 0,
      marginRight: 0,
    });
    const file = join(draft ? tmp : outDir, `nodbim-set-demonstrativ-${lang}.pdf`);
    writeFileSync(file, Buffer.from(data, "base64"));
    console.log(file, Math.round(statSync(file).size / 1024), "KB");
  }
} finally {
  socket.close();
  chrome.removeAllListeners("exit");
  chrome.kill();
  await new Promise((resolve) => setTimeout(resolve, 400));
  rmSync(profile, { recursive: true, force: true });
}
