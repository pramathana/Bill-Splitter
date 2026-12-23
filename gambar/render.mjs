// Merender adegan 3D lewat Chrome headless, lalu menyimpan PNG yang dikirim halaman.
// Pakai: node render.mjs [file keluaran] [skala] [sampel] [story|feed]
//   draf:  node render.mjs out/cek/draf.png 1 48
//   final: node render.mjs out/cek/story.png 2 256 story
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { dirname, extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const [out = "out/cek/draf.png", scale = "1", samples = "48", format = "story"] = process.argv.slice(2);
const CHROME =
  process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const TYPES = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".png": "image/png",
  ".woff2": "font/woff2",
};

const profile = mkdtempSync(join(tmpdir(), "gambar-iklan-"));
let chrome;
const finish = (code) => {
  clearTimeout(timer);
  chrome.once("exit", () => {
    try {
      rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    } catch {}
    process.exit(code);
  });
  chrome.kill();
};

const server = createServer((req, res) => {
  const path = new URL(req.url, "http://x").pathname;
  if (req.method === "POST") {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      res.end();
      const body = Buffer.concat(chunks);
      if (path === "/log") return console.log(body.toString());
      if (path === "/error") {
        console.error(body.toString());
        return finish(1);
      }
      const file = resolve(ROOT, out);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, body);
      console.log("tersimpan:", file);
      finish(0);
    });
    return;
  }
  const file = resolve(ROOT, "." + (path === "/" ? "/index.html" : decodeURIComponent(path)));
  if (!file.startsWith(ROOT + sep)) return res.writeHead(403).end();
  try {
    const data = readFileSync(file);
    res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404).end();
  }
});

const timer = setTimeout(() => {
  console.error("Render melewati batas waktu");
  finish(1);
}, 170_000);

server.listen(0, "127.0.0.1", () => {
  const url = `http://127.0.0.1:${server.address().port}/?skala=${scale}&sampel=${samples}&format=${format}`;
  chrome = spawn(
    CHROME,
    [
      "--headless=new",
      `--user-data-dir=${profile}`,
      "--no-first-run",
      "--use-angle=d3d11",
      "--ignore-gpu-blocklist",
      "--window-size=1080,1920",
      url,
    ],
    { stdio: "ignore" },
  );
});
