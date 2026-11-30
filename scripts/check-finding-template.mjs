import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const source = readFileSync("finding-template.html", "utf8");
const productionPath = "dist/finding-template.html";
assert.ok(existsSync(productionPath), "Finding template must be included in the production build");
const production = readFileSync(productionPath, "utf8");

for (const [label, html] of [["source", source], ["production", production]]) {
  assert.match(html, /<html lang="en">/i, `${label}: document language is required`);
  assert.match(html, /<h1>Write a finding a product team can act on\.<\/h1>/, `${label}: clear page heading is required`);
  for (const phrase of [
    "explicitly authorised",
    "written scope",
    "does not grant permission to test",
    "Do not enter sensitive details here",
    "credentials, tokens, customer or personal data",
    "private hostnames or URLs",
    "exploitable payloads",
    "raw requests",
    "unredacted logs or screenshots",
    "approved secure location",
    "SUMMARY",
    "SCOPE AND AUTHORISATION",
    "EVIDENCE (MINIMISED AND REDACTED)",
    "IMPACT",
    "REMEDIATION CONTEXT",
    "LIMITATIONS AND NEXT STEP",
    "Not assessed / out of scope",
    "Validation notes",
  ]) {
    assert.ok(html.includes(phrase), `${label}: missing reporting or safety guidance: ${phrase}`);
  }
  assert.match(html, /<textarea id="finding-template"[^>]*>[\s\S]*?<\/textarea>/, `${label}: selectable structure must work without JavaScript`);
  assert.match(html, /<button id="copy-template" type="button">Copy template<\/button>/, `${label}: copy control is required`);
  assert.match(html, /<button id="clear-template"[^>]*>Restore blank structure<\/button>/, `${label}: clear control is required`);
  assert.match(html, /getElementById\("copy-template"\)\.addEventListener\("click", async \(\) => \{[\s\S]*?await navigator\.clipboard\.writeText\(template\.value\);/, `${label}: copy must be a user-initiated clipboard action`);
  assert.match(html, /template\.value = originalTemplate/, `${label}: reset must clear draft edits`);
  assert.match(html, /role="status" aria-live="polite"/, `${label}: action status must be announced accessibly`);
  assert.match(html, /Your edits stay in this browser tab and this page does not send or save them\./, `${label}: client-side privacy boundary is required`);
  assert.doesNotMatch(html, /<form\b|<input\b/i, `${label}: template must not submit or collect data through a form`);
  assert.doesNotMatch(html, /\b(?:localStorage|sessionStorage|indexedDB|fetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket)\b/i, `${label}: page must not persist or transmit visitor edits`);
}

for (const file of ["index.html", "dist/index.html", "src/components/Contact.tsx"]) {
  assert.ok(readFileSync(file, "utf8").includes('href="/finding-template.html"'), `${file}: template must be discoverable from the portfolio`);
}

console.log("Source and production finding template, private editing, copy/reset, safety guidance and portfolio links: pass");
