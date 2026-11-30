import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { resolve, sep } from "node:path";

const routes = [
  { url: "/", file: "index.html" },
  { url: "/readiness.html", file: "readiness.html" },
  { url: "/finding-template.html", file: "finding-template.html" },
  { url: "/projects/cybersecurity-portfolio.html", file: "projects/cybersecurity-portfolio.html" },
];
const email = "theanupamsingh01@gmail.com";
const siteOrigin = "https://portfolio-check.invalid";

function idsIn(html) {
  return new Set([...html.matchAll(/\bid=["']([^"']+)["']/gi)].map((match) => match[1]));
}

function readPage(root, file) {
  const path = resolve(root, file);
  assert.ok(existsSync(path), `${root}: expected page or resource is missing: ${file}`);
  return readFileSync(path, "utf8");
}

function localFile(root, pathname, label) {
  const decoded = decodeURIComponent(pathname);
  const relative = decoded === "/" ? "index.html" : decoded.replace(/^\/+/, "");
  const withIndex = decoded === "/" ? "index.html" : decoded.endsWith("/") ? `${relative}index.html` : relative;
  const rootPath = resolve(root);
  const path = resolve(rootPath, withIndex);
  assert.ok(path === rootPath || path.startsWith(`${rootPath}${sep}`), `${label}: local link escapes the site root`);
  assert.ok(existsSync(path), `${label}: local destination does not exist: ${pathname}`);
  return path;
}

function checkMailto(href, label) {
  const address = new URL(href);
  assert.equal(address.protocol, "mailto:", `${label}: email link must use mailto`);
  assert.equal(address.pathname, email, `${label}: email must reach the published contact address`);
  if (address.search) {
    const subject = address.searchParams.get("subject");
    const body = address.searchParams.get("body");
    assert.ok(subject, `${label}: prepared email needs a subject`);
    assert.ok(body, `${label}: prepared email needs a readable body`);
    assert.match(body, /written authorisation from the system owner and an agreed scope/i, `${label}: prepared email must retain the authorisation boundary`);
    assert.match(body, /does not authorise testing|not a security assessment or permission to test/i, `${label}: prepared email must not imply permission to test`);
  }
}

function checkHtmlLinks(root, label) {
  for (const { url: route, file } of routes) {
    const html = readPage(root, file);
    const pageIds = idsIn(html);
    const base = new URL(route, siteOrigin);
    const links = [...html.matchAll(/\bhref\s*=\s*(["'])(.*?)\1/gi)].map((match) => match[2]
      .replaceAll("&amp;", "&")
      .replaceAll("&quot;", '"')
      .replaceAll("&#39;", "'"));

    for (const href of links) {
      const linkLabel = `${label} ${route} href=${href}`;
      assert.notEqual(href, "#", `${linkLabel}: empty fragment is not a useful destination`);
      if (/^mailto:/i.test(href)) {
        checkMailto(href, linkLabel);
        continue;
      }
      if (/^(?:tel:|javascript:|data:)/i.test(href)) continue;

      const target = new URL(href, base);
      if (target.origin !== siteOrigin) continue;
      const targetPath = localFile(root, target.pathname, linkLabel);
      if (target.hash && targetPath.toLowerCase().endsWith(".html")) {
        const targetIds = targetPath === resolve(root, file) ? pageIds : idsIn(readFileSync(targetPath, "utf8"));
        assert.ok(targetIds.has(decodeURIComponent(target.hash.slice(1))), `${linkLabel}: fragment target is missing`);
      }
    }
  }
}

for (const [root, label] of [[".", "static source"], ["dist", "production build"]]) {
  checkHtmlLinks(root, label);
  const home = readPage(root, "index.html");
  assert.ok(home.includes('id="fallback-contact"'), `${label}: no-script contact target must remain present`);
  assert.ok(home.includes('href="/public/resume.pdf"'), `${label}: static résumé route must remain available`);
  assert.ok(home.includes('href="/projects/cybersecurity-portfolio.html"'), `${label}: project evidence must be discoverable`);
  assert.ok(home.includes('href="/readiness.html"'), `${label}: readiness resource must be discoverable`);
  assert.ok(home.includes('href="/finding-template.html"'), `${label}: finding resource must be discoverable`);

  for (const file of ["readiness.html", "finding-template.html"]) {
    const html = readPage(root, file);
    assert.ok(html.includes('href="/#fallback-contact"'), `${label} ${file}: back-to-contact must resolve in the no-script fallback and remap after startup`);
  }

  const project = readPage(root, "projects/cybersecurity-portfolio.html");
  assert.ok(project.includes(`href="mailto:${email}"`), `${label}: project detail must keep its direct email route`);
}

const sourceBoundary = readPage(".", "src/components/StartupBoundary.tsx");
const sourceContact = readPage(".", "src/components/Contact.tsx");
const sourceProjects = readPage(".", "src/components/Projects.tsx");
assert.ok(sourceBoundary.includes('"fallback-contact": "contact"'), "startup must map the fallback contact hash to the application contact section");
assert.ok(sourceContact.includes('id="contact"'), "the running application must keep its contact target");
assert.ok(sourceProjects.includes('href="/resume.pdf"'), "the React project card must link to the production résumé route");
assert.ok(existsSync("dist/resume.pdf") && statSync("dist/resume.pdf").size > 0, "the production résumé route must exist and contain a PDF");
assert.ok(existsSync("dist/public/resume.pdf") && statSync("dist/public/resume.pdf").size > 0, "the fallback résumé route must exist and contain a PDF");

const appBundle = readdirSync("dist/assets")
  .filter((file) => /^main-.*\.js$/.test(file))
  .map((file) => readFileSync(resolve("dist/assets", file), "utf8"))
  .join("\n");
for (const destination of [
  "/resume.pdf",
  "/projects/cybersecurity-portfolio.html",
  "/readiness.html",
  "/finding-template.html",
  `mailto:${email}`,
]) {
  assert.ok(appBundle.includes(destination), `production application bundle must retain the visitor route ${destination}`);
}

console.log("Static and production visitor routes, fragments, résumé PDFs, resources, project evidence and email handoffs: pass");
