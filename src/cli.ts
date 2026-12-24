import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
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
  return target;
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
  const server = createServer((req, res) => {
    if (req.url === "/" || req.url === "/preview.html") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(html);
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
