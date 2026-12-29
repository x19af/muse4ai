import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

// Arabic (public PR #42) reads right to left: screens use logical classes (ms-/pe-/start-/text-start…), so one layout
// serves both directions. A physical left/right class would stay on the wrong side in Arabic.
const ROOT = path.join(__dirname, "..", "src", "renderer");
const files = (dir: string): string[] =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(path.join(dir, e.name)) : e.name.endsWith(".tsx") ? [path.join(dir, e.name)] : []));
const PHYSICAL = /(?<![\w-])-?(?:(?:ml|mr|pl|pr)-(?:\d|\[|auto|px)|(?:left|right)-(?:\d|\[|full|px)|text-(?:left|right)(?![\w-])|border-[lr](?![\w])|rounded-[lr]-)/;
// Names a search-and-replace of "-l" to "-s" once produced; neither is a class of this app.
const MANGLED = /rounded-sg|border-sine/;

describe("right-to-left layout", () => {
  it("renderer screens use logical direction classes only", () => {
    const bad: string[] = [];
    for (const f of files(ROOT))
      fs.readFileSync(f, "utf8").split("\n").forEach((line, i) => {
        if (/^\s*(\/\/|\*)/.test(line)) return;
        if (PHYSICAL.test(line) || MANGLED.test(line)) bad.push(`${path.relative(ROOT, f)}:${i + 1}`);
      });
    expect(bad).toEqual([]);
  });
  it("the pattern catches a physical class and leaves logical ones alone", () => {
    for (const c of ["ml-2", "-mr-2", "pl-[52px]", "right-1.5", "text-left", "border-l-4", "rounded-r-[12px]"]) expect(PHYSICAL.test(`a ${c} b`)).toBe(true);
    for (const c of ["ms-2", "pe-3", "start-1/2", "text-start", "border-line", "rounded-lg", "max-w-md", "top-left corner"]) expect(PHYSICAL.test(`a ${c} b`)).toBe(false);
  });

  it("queue rows isolate Latin/digit runs so they do not reorder inside Arabic rows", () => {
    // Owner's post-merge notes on PR #42: elapsed "23 s" showed as "s 23", a Latin prompt's
    // truncation ellipsis landed on the wrong side, and the setup title showed beta.5-2.1.1.
    const row = fs.readFileSync(path.join(ROOT, "screens", "QueueRow.tsx"), "utf8");
    // Elapsed time is a Latin/digit run: pinned LTR wherever it renders.
    expect(row).toMatch(/<span className=\{className\} dir="ltr">\s*\{formatElapsed/);
    // User prompt/answer text follows its own direction (title wide + narrow, preview, chat tile).
    expect(row.match(/dir="auto"/g)).toHaveLength(4);
    // The Arabic setup title isolates the version with LRI/PDI.
    const iss = fs.readFileSync(path.join(__dirname, "..", "installer", "setup.iss"), "utf8");
    expect(iss).toContain("AppVerName={cm:VerName}");
    expect(iss).toContain("ar.VerName=Muse4AI \u0627\u0644\u0625\u0635\u062f\u0627\u0631 \u2066{#AppVersion}\u2069");
    for (const lang of ["en", "vi", "zh", "ja"]) expect(iss).toContain(`${lang}.VerName=Muse4AI `);
  });
});
