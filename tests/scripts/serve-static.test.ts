// @vitest-environment node
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { load } from "../support/load";

type Resolve = (root: string, urlPath: string) => { file: string | null; status: number };

let resolveRequest: Resolve;

let root: string;

beforeAll(async () => {
  ({ resolveRequest } = await load<{ resolveRequest: Resolve }>("/scripts/serve-static.mjs"));
  root = mkdtempSync(join(tmpdir(), "serve-static-"));
  for (const name of ["index.html", "join.html", "health.html", "404.html"]) {
    writeFileSync(join(root, name), name);
  }
  mkdirSync(join(root, "_next"));
  writeFileSync(join(root, "_next", "app.js"), "js");
});

afterAll(() => {
  rmSync(root, { recursive: true, force: true });
});

describe("serve-static resolveRequest", () => {
  it("WF3-3 serves the join page for every /join/* path", () => {
    for (const path of ["/join/ABC123", "/join/ABC123/", "/join/a/b", "/join/ABC123?x=1"]) {
      expect(resolveRequest(root, path)).toEqual({ file: join(root, "join.html"), status: 200 });
    }
  });

  it("serves a page by its path and a file by its name", () => {
    expect(resolveRequest(root, "/")).toEqual({ file: join(root, "index.html"), status: 200 });
    expect(resolveRequest(root, "/health")).toEqual({ file: join(root, "health.html"), status: 200 });
    expect(resolveRequest(root, "/_next/app.js")).toEqual({
      file: join(root, "_next", "app.js"),
      status: 200,
    });
  });

  it("answers 404.html with 404 for an unknown path and never leaves the folder", () => {
    for (const path of ["/nothing", "/../package.json", "/%2e%2e/package.json"]) {
      expect(resolveRequest(root, path)).toEqual({ file: join(root, "404.html"), status: 404 });
    }
  });
});
