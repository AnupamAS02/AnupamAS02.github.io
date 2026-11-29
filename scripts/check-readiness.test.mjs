import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";

// Run the same pure TypeScript rules used by the UI, without a second implementation.
const source = readFileSync("src/utils/readiness.ts", "utf8");
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
const { readinessTopics, prepareSteps, preparationText, preparationBoundary, enquiryBody, enquiryLink, enquiryText, enquiryRecipient, enquirySubject } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);

for (const topic of readinessTopics) {
  for (const answer of [undefined, "understood", "clarify", "unsure"]) {
    test(`${topic.id}: ${answer ?? "unanswered"}`, () => {
      const answers = answer ? { [topic.id]: answer } : {};
      const before = JSON.stringify(answers);
      const step = prepareSteps(answers).find((item) => item.title === topic.title);
      assert.equal(step.action, answer === "understood" ? topic.understood : topic.clarify);
      assert.equal(step.status, answer === "understood" ? "Confirm before testing" : answer === "clarify" ? "Clarify with your team" : answer === "unsure" ? "Find the right contact" : "Not answered — start here");
      assert(preparationText(answers).includes(step.action));
      assert.equal(JSON.stringify(answers), before, "rules must not mutate choices");
    });
  }
}

test("all 1,024 answer combinations retain five actions and testing boundaries", () => {
  for (let combination = 0; combination < 4 ** readinessTopics.length; combination++) {
    let remainder = combination;
    const answers = {};
    for (const topic of readinessTopics) {
      const answer = [undefined, "understood", "clarify", "unsure"][remainder % 4];
      if (answer) answers[topic.id] = answer;
      remainder = Math.floor(remainder / 4);
    }
    const steps = prepareSteps(answers);
    const text = preparationText(answers);
    assert.equal(steps.length, 5);
    assert.equal(new Set(steps.map((step) => step.title)).size, 5);
    assert(text.includes(preparationBoundary));
    assert(text.includes("Do not include actual targets, credentials, customer data, findings or authorisation documents"));
    assert(!/ready to test|approved to test|security score:|\d+%/i.test(text));
  }
});

test("helper has no persistence, transmission, tracking or URL-answer APIs", () => {
  const implementation = source + readFileSync("src/components/ReadinessHelper.tsx", "utf8") + readFileSync("src/components/ReadinessEmail.tsx", "utf8");
  assert(!/localStorage|sessionStorage|indexedDB|document\.cookie|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|URLSearchParams|history\.|location\.|serviceWorker/.test(implementation));
  assert(!/<input[^>]+type=["'](?:text|password|url|email)/.test(implementation));
  assert(implementation.includes('window.addEventListener("pagehide", clear)'));
  assert(implementation.includes('window.addEventListener("pageshow", clear)'));
  assert(implementation.includes("event.preventDefault()"));
});

test("source and built page keep no-JS preparation, privacy and existing contact", () => {
  for (const path of ["readiness.html", "dist/readiness.html"]) {
    const html = readFileSync(path, "utf8");
    for (const text of ["readiness-fallback", "Ownership and authorisation", "Intended scope", "Environment", "Access", "Timing and coordination", "mailto:theanupamsingh01@gmail.com", 'href="/#fallback-contact"', "not a security score, legal advice or permission to test", "page’s memory"]) {
      assert(html.includes(text), `${path}: missing ${text}`);
    }
    assert(!/<(?:iframe|input|form)\b/.test(html), "no fallback answer collection");
    assert(!/<script[^>]+src=["']https?:/.test(html), "no third-party scripts");
    assert(!/<link[^>]+rel=["']stylesheet["'][^>]+href=["']https?:/.test(html), "no third-party styles");
  }
  for (const path of ["index.html", "dist/index.html", "src/components/Contact.tsx"]) {
    assert(readFileSync(path, "utf8").includes('href="/readiness.html"'), `${path}: helper discoverable`);
  }
});


test("all 1,024 enquiry drafts reflect only selected statuses without asserting permission", () => {
  for (let combination = 0; combination < 4 ** readinessTopics.length; combination++) {
    let remainder = combination;
    const answers = {};
    for (const topic of readinessTopics) {
      const answer = [undefined, "understood", "clarify", "unsure"][remainder % 4];
      if (answer) answers[topic.id] = answer;
      remainder = Math.floor(remainder / 4);
    }
    const before = JSON.stringify(answers);
    const body = enquiryBody(answers);
    for (const topic of readinessTopics) {
      const answer = answers[topic.id];
      const status = answer === "understood" ? "Understood — still to confirm before testing" : answer === "clarify" ? "Needs clarification" : answer === "unsure" ? "Not sure" : "Not answered — to discuss";
      assert(body.includes(`${topic.title}: ${status}`));
    }
    assert(body.includes("self-reported, not verified"));
    assert(body.includes("not a security assessment or permission to test"));
    assert(body.includes("Testing requires written authorisation from the system owner and an agreed scope"));
    assert(body.includes("Unanswered or unclear areas still need discussion"));
    assert(body.includes("Could we discuss fit, scope, and availability?"));
    assert(!/ready to test|approved to test|security score:|\d+%/i.test(body));
    assert.equal(JSON.stringify(answers), before);
    assert(body.length < 1400, "default draft should stay concise");
    const link = new URL(enquiryLink(body));
    assert.equal(link.pathname, enquiryRecipient);
    assert.equal(link.searchParams.get("body"), body);
    assert.equal(link.searchParams.get("subject"), enquirySubject);
  }
});

test("unrecognised properties never enter the generated enquiry", () => {
  assert.equal(enquiryBody({ target: "sensitive.example", credentials: "SECRET", permission: "SECRET" }), enquiryBody({}));
});

test("edited messages encode safely and copy the same body with the confirmed headers", () => {
  const body = "Hi Anupam,\nGeneral context: web & API + access? #release 50%\nUnicode: café — team\r\nBcc: not-an-email";
  const link = new URL(enquiryLink(body));
  assert.equal(link.protocol, "mailto:");
  assert.equal(link.pathname, "theanupamsingh01@gmail.com");
  assert.deepEqual([...link.searchParams.keys()], ["subject", "body"]);
  assert.equal(link.searchParams.get("body"), body);
  assert.equal(enquiryText(body), `To: ${enquiryRecipient}\nSubject: ${enquirySubject}\n\n${body}`);
});

test("source and built no-script outline contain the same unanswered draft and working mailto", () => {
  for (const path of ["readiness.html", "dist/readiness.html"]) {
    const html = readFileSync(path, "utf8");
    const link = html.match(/href="(mailto:[^"]+)"[^>]*>Open enquiry outline in email app/)[1].replaceAll("&amp;", "&");
    assert.equal(link, enquiryLink(enquiryBody({})));
    const text = html.match(/<pre[^>]*aria-label="Selectable enquiry outline"[^>]*>([\s\S]*?)<\/pre>/)[1].replaceAll("&quot;", '"').replaceAll("&gt;", ">").replaceAll("&lt;", "<").replaceAll("&amp;", "&");
    assert.equal(text, enquiryText(enquiryBody({})));
    assert.equal((text.match(/Not answered — to discuss/g) || []).length, 5);
    assert(html.includes("This outline does not contain checklist answers"));
  }
});
