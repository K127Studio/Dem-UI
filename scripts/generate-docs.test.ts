import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { docsDir, renderDocs } from "./generate-docs.mjs";

const read = (file: string) => readFileSync(join(docsDir, file), "utf8").replace(/\r\n/g, "\n");

it("keeps packages/core/docs in sync with the sources (run: npm run generate:docs)", () => {
  const docs: Map<string, string> = renderDocs();
  expect(readdirSync(docsDir).sort()).toEqual([...docs.keys(), "guide.md"].sort());
  for (const [file, content] of docs) expect(read(file), file).toBe(content);
}, 60_000);

it("links only to files that exist", () => {
  for (const file of readdirSync(docsDir)) {
    for (const [, target] of read(file).matchAll(/\]\(([^)#]+\.md)\)/g)) expect(existsSync(join(docsDir, target)), `${file}: ${target}`).toBe(true);
  }
});
