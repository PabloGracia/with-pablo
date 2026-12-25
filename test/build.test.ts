import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { PROJECTS, PROJECT_STATUS_LABEL } from "@/data/projects";

// Checks what is actually served, so run `bun run build` first.
const DIST = join(import.meta.dir, "..", "dist");

const PAGES = {
  "/": "index.html",
  "/about": "about.html",
  "/projects": "projects.html",
  "/projects/ajudadana": "projects/ajudadana.html",
};

const read = (file: string) => readFileSync(join(DIST, file), "utf8");
const all = (html: string, pattern: RegExp) =>
  [...html.matchAll(pattern)].map((match) => match[1]);

/** Whether the web server finds a file for a path: as it is, or plus .html. */
const isServed = (path: string) =>
  path in PAGES || existsSync(join(DIST, path));

describe.each(Object.entries(PAGES))("%s", (path, file) => {
  const html = read(file);

  test("has a title, a description and its public URL", () => {
    expect(all(html, /<title>([^<]+)<\/title>/g)).toHaveLength(1);
    expect(
      all(html, /<meta name="description" content="([^"]+)"/g)
    ).toHaveLength(1);
    expect(all(html, /<link rel="canonical" href="([^"]+)"/g)).toEqual([
      new URL(path, "https://www.with-pablo.com").href,
    ]);
  });

  test("links only to pages and files that exist", () => {
    const local = all(html, /(?:href|src)="(\/[^"]*)"/g);
    const responsive = all(html, /srcset="([^"]+)"/g).flatMap((set) =>
      set.split(",").map((entry) => entry.trim().split(" ")[0])
    );
    const missing = [...local, ...responsive].filter((url) => !isServed(url));
    expect(local.length).toBeGreaterThan(0);
    expect(missing).toEqual([]);
  });

  test("marks only itself as the current page in the menu", () => {
    const current = all(html, /<a href="([^"]+)" aria-current="page"/g);
    const inMenu = ["/", "/about", "/projects"].includes(path);
    expect(current).toEqual(inMenu ? [path] : []);
  });
});

describe.each(["/", "/projects"] as const)("projects on %s", (path) => {
  const cards = all(read(PAGES[path]), /<li>(.*?)<\/li>/gs).filter((item) =>
    item.includes("<h3")
  );

  test("are all listed, each with its status", () => {
    expect(cards).toHaveLength(PROJECTS.length);
    PROJECTS.forEach(({ title, status }, index) => {
      expect(cards[index]).toContain(title);
      expect(cards[index]).toContain(PROJECT_STATUS_LABEL[status]);
    });
  });

  test("link only to the ones with a page of their own", () => {
    const links = cards.map((card) => all(card, /<a href="([^"]+)"/g));
    expect(links).toEqual(PROJECTS.map(({ href }) => (href ? [href] : [])));
  });
});

test("the placeholder pages are gone", () => {
  expect(existsSync(join(DIST, "projects/pynqle.html"))).toBe(false);
  expect(existsSync(join(DIST, "projects/with-pablo.html"))).toBe(false);
});

test("there is a page for addresses that do not exist", () => {
  expect(read("404.html")).toContain("This page could not be found.");
});
