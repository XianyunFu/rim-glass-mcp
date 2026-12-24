import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { describe, it } from "node:test";
import { root } from "./helpers.ts";

describe("preview", () => {
  it("offers switchable backgrounds without tying them to glass parameters", async () => {
    const html = await readFile(join(root, "preview.html"), "utf8");
    for (const label of ["深色", "浅色", "深海蓝", "森林绿", "晚霞", "彩虹", "网格纸", "代码编辑器", "照片"]) {
      assert.match(html, new RegExp(label));
    }
    assert.match(html, /玻璃近乎透明，颜色来自背景/);
    assert.match(html, /预设只带轻微着色倾向/);
    assert.match(html, /id="solid"/);
    assert.match(html, /id="upload"/);
    assert.match(html, /assets\/preview-landscape\.jpg/);
    assert.match(html, /setBackground\(item\.id, item\.tone\)/);
    assert.doesNotMatch(html, /setBackground[\s\S]{0,80}usePreset/);
  });
});
