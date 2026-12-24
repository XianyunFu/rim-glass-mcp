import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { NAME, TITLE, VERSION } from "./meta.js";
import { registerGlassComponent } from "./tools/glass-component.js";
import { registerGlassCss } from "./tools/glass-css.js";
import { registerGlassPreset } from "./tools/glass-preset.js";

export function createServer(): McpServer {
  const server = new McpServer({
    name: NAME,
    title: TITLE,
    version: VERSION,
  });

  registerGlassCss(server);
  registerGlassComponent(server);
  registerGlassPreset(server);
  return server;
}
