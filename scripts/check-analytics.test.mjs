import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import test from "node:test";

const consentScript = readFileSync("public/analytics-consent.js", "utf8");

class FakeElement {
  constructor(tagName = "div", attributes = {}) {
    this.tagName = tagName.toUpperCase();
    this.attributes = new Map(Object.entries(attributes));
    this.listeners = new Map();
    this.dataset = {};
    this.controls = [];
    this.href = attributes.href ?? "";
    this.inContact = false;
    this.focused = false;
  }

  set innerHTML(value) {
    this.markup = value;
    this.controls = [];
    if (value.includes('data-analytics-choice="allowed"')) {
      this.controls.push(new FakeElement("button", { "data-analytics-choice": "allowed" }));
      this.controls.push(new FakeElement("button", { "data-analytics-choice": "denied" }));
    } else if (value.includes("portfolio-analytics__settings")) {
      this.controls.push(new FakeElement("button", { class: "portfolio-analytics__settings" }));
    }
  }

  get innerHTML() { return this.markup ?? ""; }
  getAttribute(name) { return this.attributes.get(name) ?? null; }
  setAttribute(name, value) { this.attributes.set(name, value); }
  addEventListener(type, handler) {
    const handlers = this.listeners.get(type) ?? [];
    handlers.push(handler);
    this.listeners.set(type, handlers);
  }
  dispatch(type, event = { target: this }) {
    for (const handler of this.listeners.get(type) ?? []) handler(event);
  }
  querySelector(selector) {
    if (selector === ".portfolio-analytics__settings") {
      return this.controls.find((control) => control.getAttribute("class") === selector.slice(1)) ?? null;
    }
    if (selector === '[data-analytics-choice="allowed"]') {
      return this.controls.find((control) => control.getAttribute("data-analytics-choice") === "allowed") ?? null;
    }
    return null;
  }
  querySelectorAll(selector) {
    if (selector !== "[data-analytics-choice]") return [];
    return this.controls.filter((control) => control.getAttribute("data-analytics-choice"));
  }
  closest(selector) {
    if (selector === 'a[href^="mailto:"]' && this.href.startsWith("mailto:")) return this;
    if (selector === "#contact, #fallback-contact" && this.inContact) return this;
    return null;
  }
  focus() { this.focused = true; }
}

function runConsent({ endpoint = "https://test-site.goatcounter.com/count", savedChoice = null } = {}) {
  const root = new FakeElement();
  const meta = { content: endpoint };
  const scripts = [];
  const documentListeners = new Map();
  const stored = new Map(savedChoice ? [["portfolio-analytics-choice-v1", savedChoice]] : []);
  const storageReads = { count: 0 };
  const document = {
    head: { appendChild: (script) => scripts.push(script) },
    querySelector: (selector) => selector === 'meta[name="goatcounter-endpoint"]' ? meta : null,
    getElementById: (id) => id === "portfolio-analytics-root" ? root : null,
    createElement: (tag) => new FakeElement(tag),
    addEventListener(type, handler) {
      const handlers = documentListeners.get(type) ?? [];
      handlers.push(handler);
      documentListeners.set(type, handlers);
    },
  };
  const window = {
    localStorage: {
      getItem(key) { storageReads.count += 1; return stored.get(key) ?? null; },
      setItem(key, value) { stored.set(key, value); },
    },
  };

  runInNewContext(consentScript, { document, window, URL, Element: FakeElement });
  return {
    document, window, root, scripts, stored, storageReads,
    dispatchDocument(type, event) {
      for (const handler of documentListeners.get(type) ?? []) handler(event);
    },
  };
}

function choose(root, value) {
  const button = root.querySelectorAll("[data-analytics-choice]")
    .find((control) => control.getAttribute("data-analytics-choice") === value);
  assert.ok(button, `expected the ${value} choice button`);
  button.dispatch("click");
}

test("analytics remains inactive with an unset or invalid owner endpoint", () => {
  const unset = runConsent({ endpoint: "%VITE_GOATCOUNTER_URL%" });
  assert.equal(unset.scripts.length, 0);
  assert.equal(unset.storageReads.count, 0);
  assert.equal(unset.root.innerHTML, "");

  for (const endpoint of [
    "http://test-site.goatcounter.com/count",
    "https://test-site.goatcounter.com/count?email=a%40b.test",
    "https://test-site.goatcounter.com:8443/count",
    "https://untrusted.example/count",
  ]) {
    const invalid = runConsent({ endpoint });
    assert.equal(invalid.scripts.length, 0, `invalid endpoint activated: ${endpoint}`);
    assert.equal(invalid.storageReads.count, 0);
    assert.equal(invalid.root.innerHTML, "");
  }
});

test("visitor opt-in loads GoatCounter and sends only fixed, privacy-limited data", () => {
  const app = runConsent();
  assert.equal(app.scripts.length, 0, "the analytics script must not load before opt-in");
  assert.match(app.root.innerHTML, /Optional analytics/);
  assert.match(app.root.innerHTML, /URL query strings/);

  choose(app.root, "allowed");
  assert.equal(app.stored.get("portfolio-analytics-choice-v1"), "allowed");
  assert.equal(app.scripts.length, 1);
  const script = app.scripts[0];
  assert.equal(script.src, "https://gc.zgo.at/count.js");
  assert.equal(script.referrerPolicy, "no-referrer");
  assert.equal(script.getAttribute("data-goatcounter"), "https://test-site.goatcounter.com/count");
  assert.equal(script.getAttribute("data-goatcounter-settings"), '{"no_onload":true}');

  const sent = [];
  app.window.goatcounter.count = (data) => sent.push(data);
  script.dispatch("load");
  assert.equal(JSON.stringify(sent), JSON.stringify([
    { path: "/", title: "", referrer: "", event: false },
  ]));

  const contactLink = new FakeElement("a", { href: "mailto:private.person@example.test?subject=secret" });
  contactLink.inContact = true;
  app.dispatchDocument("click", { target: contactLink });
  assert.equal(JSON.stringify(sent[1]), JSON.stringify({
    path: "contact-link", title: "", referrer: "", event: true, no_session: true,
  }));
  assert.equal(JSON.stringify(sent).includes("private.person@example.test"), false);
  assert.equal(JSON.stringify(sent).includes("secret"), false);

  app.root.querySelector(".portfolio-analytics__settings").dispatch("click");
  choose(app.root, "denied");
  assert.equal(app.stored.get("portfolio-analytics-choice-v1"), "denied");
  contactLink.dispatch("click");
  app.dispatchDocument("click", { target: contactLink });
  assert.equal(sent.length, 2, "withdrawal must prevent subsequent analytics events");
});

test("a saved rejection prevents loading the analytics script", () => {
  const app = runConsent({ savedChoice: "denied" });
  assert.equal(app.scripts.length, 0);
  assert.equal(app.stored.get("portfolio-analytics-choice-v1"), "denied");
  assert.match(app.root.innerHTML, /Analytics: off/);
});
