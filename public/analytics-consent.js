(() => {
  "use strict";

  const endpointTag = document.querySelector('meta[name="goatcounter-endpoint"]');
  if (!endpointTag) return;

  let endpoint;
  try {
    endpoint = new URL(endpointTag.content);
  } catch {
    return;
  }

  // Accept only the hosted GoatCounter endpoint shape. An unset Vite placeholder,
  // insecure URL, custom path, or query string must never activate tracking.
  if (
    endpoint.protocol !== "https:" ||
    !/^[a-z0-9-]+\.goatcounter\.com$/i.test(endpoint.hostname) ||
    endpoint.port ||
    endpoint.pathname !== "/count" ||
    endpoint.username ||
    endpoint.password ||
    endpoint.search ||
    endpoint.hash
  ) {
    return;
  }

  const root = document.getElementById("portfolio-analytics-root");
  if (!root) return;

  const consentKey = "portfolio-analytics-choice-v1";
  let choice = readChoice();
  let scriptState = "not-loaded";
  let queuedEvents = 0;

  function readChoice() {
    try {
      const stored = window.localStorage.getItem(consentKey);
      return stored === "allowed" || stored === "denied" ? stored : null;
    } catch {
      return null;
    }
  }

  function saveChoice(value) {
    choice = value;
    try {
      window.localStorage.setItem(consentKey, value);
    } catch {
      // The choice still applies to this page if browser storage is unavailable.
    }
  }

  function pageName() {
    // This is the only page this script measures; never read query or hash values.
    return "/";
  }

  function sendPageview() {
    if (choice !== "allowed" || !window.goatcounter?.count) return;
    window.goatcounter.count({
      path: pageName(),
      title: "",
      referrer: "",
      event: false,
    });
  }

  function sendContactEvent() {
    if (choice !== "allowed") return;
    if (scriptState !== "ready" || !window.goatcounter?.count) {
      if (scriptState === "loading") queuedEvents += 1;
      return;
    }
    window.goatcounter.count({
      path: "contact-link",
      title: "",
      referrer: "",
      event: true,
      no_session: true,
    });
  }

  function loadCounter() {
    if (choice !== "allowed" || scriptState !== "not-loaded") return;

    scriptState = "loading";
    // These defaults prevent automatic page tracking and keep URL metadata out.
    window.goatcounter = {
      no_onload: true,
      path: pageName,
      title: "",
      referrer: "",
    };

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://gc.zgo.at/count.js";
    script.referrerPolicy = "no-referrer";
    script.setAttribute("data-goatcounter", endpoint.href);
    script.setAttribute("data-goatcounter-settings", '{"no_onload":true}');
    script.addEventListener("load", () => {
      scriptState = "ready";
      sendPageview();
      while (queuedEvents > 0 && choice === "allowed") {
        queuedEvents -= 1;
        sendContactEvent();
      }
    }, { once: true });
    script.addEventListener("error", () => {
      scriptState = "failed";
      queuedEvents = 0;
    }, { once: true });
    document.head.appendChild(script);
  }

  function saveAndRender(value) {
    saveChoice(value);
    if (value === "allowed") loadCounter();
    render();
    root.querySelector(".portfolio-analytics__settings")?.focus();
  }

  function render() {
    const settingsOpen = root.dataset.open === "true";
    const promptOpen = choice === null || settingsOpen;
    root.innerHTML = `
      <section class="portfolio-analytics" aria-label="Optional analytics settings">
        ${promptOpen ? `
          <div class="portfolio-analytics__panel" id="portfolio-analytics-panel">
            <h2>Optional analytics</h2>
            <p>With your permission, this site sends a fixed page name and a generic contact-link event to GoatCounter. Analytics payloads do not include email addresses, message contents, page text, referrer details, or URL query strings. The service may process connection data needed to provide its analytics; see its privacy information. No analytics request is made unless you opt in. Your choice is saved in this browser and can be changed here at any time.</p>
            <p><a href="https://www.goatcounter.com/help/privacy" target="_blank" rel="noopener noreferrer">Read GoatCounter’s privacy information</a></p>
            <div class="portfolio-analytics__actions">
              <button type="button" data-analytics-choice="allowed">Allow optional analytics</button>
              <button type="button" data-analytics-choice="denied">Keep analytics off</button>
            </div>
          </div>
        ` : `
          <button class="portfolio-analytics__settings" type="button" aria-expanded="false" aria-controls="portfolio-analytics-panel">Analytics: ${choice === "allowed" ? "on" : "off"} · Change</button>
        `}
      </section>
    `;

    const settingsButton = root.querySelector(".portfolio-analytics__settings");
    settingsButton?.addEventListener("click", () => {
      root.dataset.open = "true";
      render();
      root.querySelector('[data-analytics-choice="allowed"]')?.focus();
    });

    root.querySelectorAll("[data-analytics-choice]").forEach((button) => {
      button.addEventListener("click", () => {
        const nextChoice = button.getAttribute("data-analytics-choice");
        if (nextChoice !== "allowed" && nextChoice !== "denied") return;
        root.dataset.open = "false";
        saveAndRender(nextChoice);
      });
    });
  }

  document.addEventListener("click", (event) => {
    if (choice !== "allowed") return;
    const link = event.target instanceof Element ? event.target.closest('a[href^="mailto:"]') : null;
    if (link && link.closest("#contact, #fallback-contact")) sendContactEvent();
  });

  if (choice === "allowed") loadCounter();
  render();
})();
