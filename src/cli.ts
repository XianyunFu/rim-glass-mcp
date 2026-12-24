import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { renderPreviewHtml } from "./glass/preview-html.js";
import { NAME, TITLE, VERSION } from "./meta.js";

const PREVIEW_PORT = 43187;

export function printHelp(): void {
  const text = `${TITLE} ${VERSION}

Liquid glass for AI agents.

Usage:
  ${NAME}                      Start the MCP server on stdio
  ${NAME} preview              Write preview.html, serve it, and open a browser
  ${NAME} preview --write-only Write preview.html and exit
  ${NAME} --help               Show this help
  ${NAME} --version            Show version
`;
  process.stdout.write(text);
}

function packageRoot(): string {
  return join(dirname(fileURLToPath(import.meta.url)), "..");
}

export async function writePreview(target = join(process.cwd(), "preview.html")): Promise<string> {
  const html = renderPreviewHtml();
  await writeFile(target, html, "utf8");
  if (target.endsWith("preview.html")) {
    await writeFile(target.replace(/preview\.html$/, "index.html"), html, "utf8");
  }
  const packaged = join(packageRoot(), "preview.html");
  if (packaged !== target) {
    try {
      await writeFile(packaged, html, "utf8");
    } catch {
      // The published package directory may be read-only. The cwd copy is enough.
    }
  }
  await copyLandscape(dirname(target));
  return target;
}

async function copyLandscape(folder: string): Promise<void> {
  const source = join(packageRoot(), "assets", "preview-landscape.jpg");
  const destDir = join(folder, "assets");
  const dest = join(destDir, "preview-landscape.jpg");
  if (source === dest) return;
  try {
    await mkdir(destDir, { recursive: true });
    await copyFile(source, dest);
  } catch {
    // Preview still works without the photo; the photo button simply shows a blank field.
  }
}

async function readLandscape(): Promise<Buffer | undefined> {
  const candidates = [
    join(process.cwd(), "assets", "preview-landscape.jpg"),
    join(packageRoot(), "assets", "preview-landscape.jpg"),
  ];
  for (const path of candidates) {
    try {
      return await readFile(path);
    } catch {
      // Try the next location.
    }
  }
  return undefined;
}

function openBrowser(url: string): void {
  const platform = process.platform;
  const command = platform === "darwin" ? "open" : platform === "win32" ? "cmd" : "xdg-open";
  const args = platform === "win32" ? ["/c", "start", "", url] : [url];
  const child = spawn(command, args, { detached: true, stdio: "ignore" });
  child.unref();
}

export async function runPreview(writeOnly: boolean): Promise<number> {
  const target = await writePreview();
  process.stderr.write(`Wrote ${target}\n`);
  if (writeOnly) return 0;

  const html = await readFile(target);
  const photo = await readLandscape();
  const server = createServer((req, res) => {
    if (req.url === "/" || req.url === "/preview.html" || req.url === "/index.html") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(html);
      return;
    }
    if (req.url === "/assets/preview-landscape.jpg" && photo) {
      res.writeHead(200, { "Content-Type": "image/jpeg" });
      res.end(photo);
      return;
    }
    res.writeHead(404);
    res.end("Not found");
  });

  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(PREVIEW_PORT, "127.0.0.1", () => resolve());
  });

  const url = `http://127.0.0.1:${PREVIEW_PORT}/preview.html`;
  process.stderr.write(`Preview: ${url}\n`);
  openBrowser(url);
  return 0;
}
