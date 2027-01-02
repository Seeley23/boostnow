import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const projectRoot = path.resolve(import.meta.dirname, "..");

function readProjectFile(relativePath: string) {
  return fs.readFileSync(path.join(projectRoot, relativePath), "utf8");
}

describe("Smarthost static deployment contract", () => {
  it("ships an Apache SPA fallback without Manus-specific routing", () => {
    const htaccessPath = path.join(projectRoot, "client/public/.htaccess");
    expect(fs.existsSync(htaccessPath)).toBe(true);

    const htaccess = readProjectFile("client/public/.htaccess");
    // Prerendered pages (<route>/index.html) first, then the bare SPA shell.
    // index.html is the prerendered homepage, so it must not be the fallback.
    expect(htaccess).toContain("RewriteRule ^(.+?)/?$ /$1/index.html [L]");
    expect(htaccess).toContain("RewriteRule ^ /spa.html [L]");
    // Unknown URLs are a real 404; only the login-only CRM route gets the bare shell.
    expect(htaccess).toContain("RewriteCond %{REQUEST_URI} ^/admin/crm/?$");
    const rules = htaccess.split("\n").filter((l) => l.startsWith("RewriteRule "));
    expect(rules[rules.length - 1]).toBe("RewriteRule ^ - [R=404,L]");
    expect(htaccess).toContain("RewriteRule ^$ /index.html [L]");
    expect(htaccess).not.toContain("manus");
  });

  it("redirects old blog URLs only to pages that exist", () => {
    const htaccess = readProjectFile("client/public/.htaccess");
    const articles = JSON.parse(readProjectFile("client/src/data/blog/articles.json"));
    const live = new Set<string>([
      "/blog",
      "/olsztyn",
      "/agencja-seo-barczewo",
      ...articles.map((a: { slug: string }) => `/blog/${a.slug}`),
    ]);
    const targets = Array.from(htaccess.matchAll(/^RewriteRule \^blog\/\S+ (\/\S*) \[R=301,L\]$/gm), (m) => m[1]);
    expect(targets.length).toBeGreaterThan(10);
    for (const t of targets) expect(live, `missing redirect target ${t}`).toContain(t);
  });

  it("keeps the production Vite build independent from the Manus runtime plugin", () => {
    const viteConfig = readProjectFile("vite.config.ts");
    expect(viteConfig).not.toContain("vite-plugin-manus-runtime");
    expect(viteConfig).not.toContain("vitePluginManusRuntime");
  });

  it("publishes only the canonical sitemap in robots.txt", () => {
    const robots = readProjectFile("client/public/robots.txt");
    expect(robots).toContain("Sitemap: https://boostnow.pl/sitemap.xml");
    expect(robots).not.toContain("manus.space");
    expect(robots).not.toContain("manus.computer");
  });
});
