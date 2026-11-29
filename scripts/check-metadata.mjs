import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

// Inspect static source and built HTML: crawlers must not need React for metadata.
const origin = "https://anupamas02.github.io";
const pages = [
  {
    path: "/",
    file: "index.html",
    title: "Anupam Singh | Cybersecurity Portfolio",
    description: "Explore Anupam Singh’s web application and API security focus, experience, projects, and contact details. Testing requires written authorisation and an agreed scope.",
    preview: "Explore my web application and API security focus, experience, projects, and contact details. Testing requires written authorisation and an agreed scope.",
  },
  {
    path: "/projects/cybersecurity-portfolio.html",
    file: "projects/cybersecurity-portfolio.html",
    title: "Cybersecurity portfolio — Project record | Anupam Singh",
    description: "Review the purpose, implementation, documented contributions and limitations of Anupam Singh’s personal cybersecurity portfolio, with links to its public source.",
    preview: "A source-backed look at this personal portfolio: implementation, contribution record and limits.",
  },
  {
    path: "/readiness.html",
    file: "readiness.html",
    title: "Assessment preparation | Anupam Singh",
    description: "Privately prepare for a web or API assessment conversation. Clarify ownership, scope, environment, access and timing without entering sensitive details.",
    preview: "Privately prepare for a web or API assessment conversation. Clarify ownership, scope, environment, access and timing without entering sensitive details.",
  },
  {
    path: "/finding-template.html",
    file: "finding-template.html",
    title: "Security finding template | Anupam Singh",
    description: "Use a concise security finding structure for scope, evidence, impact and remediation. Keep sensitive details out of this page.",
    preview: "Use a concise security finding structure for scope, evidence, impact and remediation. Keep sensitive details out of this page.",
  },
];
assert.equal(new Set(pages.map((page) => page.title)).size, pages.length);
assert.equal(new Set(pages.map((page) => page.description)).size, pages.length);

for (const page of pages) {
  for (const file of [page.file, `dist/${page.file}`]) {
    const html = readFileSync(file, "utf8");
    const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1];
    assert(head, `${file}: static head is required`);
    function attribute(tag, name) {
      return tag.match(new RegExp(`\\b${name}="([^"]+)"`))?.[1];
    }
    function meta(kind, key) {
      const matches = [...head.matchAll(/<meta\b[^>]*>/g)]
        .map((match) => match[0]).filter((tag) => attribute(tag, kind) === key);
      assert.equal(matches.length, 1, `${file}: expected exactly one ${key}`);
      return attribute(matches[0], "content");
    }
    assert.match(html, /<html lang="en">/);
    const titles = [...head.matchAll(/<title>([^<]+)<\/title>/g)];
    assert.equal(titles.length, 1, `${file}: one title`);
    assert.equal(titles[0][1], page.title);
    const canonicals = [...head.matchAll(/<link\b[^>]*>/g)]
      .map((match) => match[0]).filter((tag) => attribute(tag, "rel") === "canonical");
    assert.equal(canonicals.length, 1, `${file}: one canonical`);
    assert.equal(attribute(canonicals[0], "href"), `${origin}${page.path}`);
    assert.equal(meta("name", "description"), page.description);
    assert.equal(meta("property", "og:type"), "website");
    assert.equal(meta("property", "og:site_name"), "Anupam Singh");
    assert.equal(meta("property", "og:url"), `${origin}${page.path}`);
    assert.equal(meta("property", "og:title"), page.title);
    assert.equal(meta("property", "og:description"), page.preview);
    assert.equal(meta("name", "twitter:card"), "summary_large_image");
    for (const key of ["title", "description", "image", "image:alt"]) {
      assert.equal(meta("property", `og:${key}`), meta("name", `twitter:${key}`));
    }
    assert.equal(meta("property", "og:image"), `${origin}/social-preview.png`);
    assert.match(meta("property", "og:image:alt"), /Anupam Singh.*cybersecurity portfolio.*original portfolio logo/);
    assert.equal(meta("property", "og:image:type"), "image/png");
    assert.equal(meta("property", "og:image:width"), "1200");
    assert.equal(meta("property", "og:image:height"), "630");
    const icons = [...head.matchAll(/<link\b[^>]*>/g)].map((match) => match[0])
      .filter((tag) => attribute(tag, "rel") === "icon");
    assert.equal(icons.length, 1, `${file}: exactly one original favicon`);
    const iconHref = attribute(icons[0], "href");
    if (file.startsWith("dist/")) {
      const iconUrl = new URL(iconHref, origin);
      assert.equal(iconUrl.origin, origin, `${file}: favicon must stay on the portfolio site`);
      assert.ok(existsSync(`dist/${iconUrl.pathname.slice(1)}`), `${file}: built favicon route must exist`);
    } else {
      assert.equal(iconHref, "/public/logo.svg", `${file}: source-root favicon must resolve in static mode`);
      assert.ok(existsSync("public/logo.svg"), `${file}: original favicon source must exist`);
    }
    assert.ok(!head.includes('name="twitter:site"') && !head.includes('name="twitter:creator"'), "No unverified social handles");
    assert.ok(!/<meta\b[^>]*content="[^"]*noindex/i.test(head), `${file}: public pages must remain indexable`);
  }
}

assert.ok(existsSync("dist/logo.svg"));
assert.deepEqual(readFileSync("dist/logo.svg"), readFileSync("public/logo.svg"));
const png = readFileSync("dist/social-preview.png");
assert.deepEqual(png, readFileSync("public/social-preview.png"), "Reuse the approved preview unchanged");
assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
assert.equal(png.readUInt32BE(16), 1200);
assert.equal(png.readUInt32BE(20), 630);

// Vite must copy discovery files to the published root, not /public/.
for (const asset of ["sitemap.xml", "robots.txt"]) {
  assert.equal(readFileSync(`dist/${asset}`, "utf8"), readFileSync(`public/${asset}`, "utf8"));
}
const sitemap = readFileSync("dist/sitemap.xml", "utf8");
assert.match(sitemap, /^<\?xml version="1.0" encoding="UTF-8"\?>\s*<urlset xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">[\s\S]*<\/urlset>\s*$/);
const locations = [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<\/url>/g)].map((match) => match[1]);
assert.equal((sitemap.match(/<url>/g) || []).length, pages.length);
assert.deepEqual(locations.sort(), pages.map((page) => `${origin}${page.path}`).sort(), "Only the canonical public pages belong in the sitemap");
for (const location of locations) {
  const url = new URL(location);
  assert.equal(url.origin, origin);
  assert.equal(url.search + url.hash, "");
  assert.ok(existsSync(`dist/${url.pathname === "/" ? "index.html" : url.pathname.slice(1)}`), `${location}: missing built page`);
}
assert.equal(readFileSync("dist/robots.txt", "utf8"), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);

// Keep existing contextual entry points in both the app and its static fallback.
for (const [path, component] of [
  ["/projects/cybersecurity-portfolio.html", "src/components/Projects.tsx"],
  ["/readiness.html", "src/components/Contact.tsx"],
  ["/finding-template.html", "src/components/Contact.tsx"],
]) {
  for (const file of ["index.html", "dist/index.html", component]) {
    assert.ok(readFileSync(file, "utf8").includes(`href="${path}"`), `${file}: missing discovery link ${path}`);
  }
}
console.log("Four-page source/built identity, canonical/social previews, approved assets, sitemap, crawler access and entry links: pass");
