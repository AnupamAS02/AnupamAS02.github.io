# Anupam Singh — Cybersecurity Portfolio

My cybersecurity focus is web application and API security. This portfolio brings together my background and project record for product teams considering a conversation about their security needs.

Visit the [portfolio](https://anupamas02.github.io/) and [contact me through its contact section](https://anupamas02.github.io/#contact), or email [Anupam](mailto:theanupamsingh01@gmail.com).

Any testing requires written authorisation from the system owner and an agreed scope. An enquiry is not permission to test; fit, scope, and availability need to be discussed.

## Local checks

Use Node 22 or newer and the committed npm lockfile:

```sh
npm ci
npm run check:publishing
npm run lint
npm run build
npm run check:production
npm run preview
```

Preview serves the production `dist` output. Do not publish the repository root:
its `index.html` references `/src/main.tsx`, which static GitHub Pages cannot run.
The built HTML references compiled `/assets/*.js` and includes public assets.
The startup fallback links to `/public/resume.pdf`: that is the tracked source path
when Pages serves the repository root. Vite normally flattens `public/` into
`dist/`, so the build also copies the résumé to `dist/public/resume.pdf` for this
same fallback URL. The full portfolio's existing `/resume.pdf` link remains intact.

## Publish on the existing GitHub Pages host (owner only)

Both options below publish **only the checked production `dist`**, including the
full portfolio and static fallback. Merging alone does not publish the site.
The team does not merge, change settings or deploy.

### In GitHub, without a local build

One-time owner setup after reviewing and merging the `brainer/work` PR:

1. Open [`scripts/publish-pages.yml`](scripts/publish-pages.yml) on `main` and copy
   its entire contents. In GitHub choose **Add file → Create new file**, name it
   **`.github/workflows/publish-pages.yml`**, paste, and commit to `main` (or use
   your normal reviewed PR process). The template is stored outside the workflow
   directory because Brainer's connected app cannot write active workflows.
   Your GitHub web editor can install it without changing Brainer's permissions;
   a token-based commit instead needs workflow-write permission.
2. In **Settings → Actions → General**, allow the official `actions/*` actions
   used in that file. In **Settings → Pages → Build and deployment → Source**,
   select **GitHub Actions**. If the `github-pages` environment restricts deployment
   branches, allow `main` in **Settings → Environments → github-pages**.
   The workflow requests `contents: read` for building and `pages: write` plus
   `id-token: write` only for publishing; no PAT, new secret or broader default
   token permission is needed. Existing environment approvals still apply.
3. While signed in as **AnupamAS02**, open **Actions → Publish portfolio (owner
   only) → Run workflow**, select **main**, then **Run workflow**. Approve the
   environment if GitHub requests it. Repeat this step after future merges.

Only this explicit manual run publishes: no push, PR, merge or schedule trigger
is configured. Other actors and branches are refused by the job guards. The
workflow uses Node 22, `npm ci`, publishing-safeguard tests, lint, production build
and production/metadata checks before uploading only `dist` to GitHub Pages.
A failed build/check prevents publishing. This uses the same GitHub Pages site
and URL, not a new host. It deploys a Pages artifact directly: merely pushing
`gh-pages` with an Actions `GITHUB_TOKEN` would not trigger branch-based Pages.

### Existing local option

The unchanged `npm run deploy` command builds, checks, then pushes `dist` to
`gh-pages`. In your authenticated local clone, check out and pull reviewed `main`:

```sh
npm ci
npm run lint
npm run deploy
```

You need your normal GitHub push access. For this option, set **Settings → Pages
→ Build and deployment → Deploy from a branch → gh-pages → / (root)** after
publishing (`gh-pages` appears after the first publish). Switching from the
Actions option requires this source change; switch back to **GitHub Actions**
before the next workflow publish. Never select `main / (root)`: it serves
uncompiled source instead of the full portfolio.

### Confirm the published result

After GitHub Pages finishes, check `https://anupamas02.github.io/`: identity,
projects, résumé and contact must render. The served HTML should reference
`/assets/*.js`, never `/src/main.tsx`; `/resume.pdf` and `/public/resume.pdf`
should both open. Caches may briefly retain the previous version. No migration
or environment keys are needed.

## Independently readable portfolio

`index.html` is a complete core portfolio before any script runs: a responsive
header and section navigation, identity and background links, two project records,
source-linked contributions and limitations, responsible enquiry guidance, and
the existing contact routes. Its layout and styling are inline; no application
bundle, font download or build is needed to read it from a plain repository-root
HTTP server. A skip link, semantic landmarks and keyboard-operable email outline
are included. The standalone project record and readiness checklist remain linked.

The existing scoping email opens an outline to edit in the visitor's email app,
with a selectable copy and unchanged plain email alternative. No new enquiry tool
or input collection is introduced. Source and built output retain the same content.

The React root starts hidden. After a successful commit, the startup boundary
swaps the independent page for the full application before paint; it restores the
independent page if a component fails. If someone is already focused in the core
page during a slow startup, the swap waits until focus leaves it. Static section
hashes map to their application equivalents on a successful swap. Only one view
is visible or available to keyboard navigation at a time. The full application
and its interactive helpers still require the owner to publish the production build.

## Project record

The full portfolio and its static fallback both link to
[`projects/cybersecurity-portfolio.html`](projects/cybersecurity-portfolio.html).
This standalone, no-JavaScript record explains the personal project's purpose,
implementation, evidenced contributions and limits, linking to fixed public
source revisions. Vite's additional HTML entry preserves the same URL in `dist`;
it is also readable when serving the repository root. `npm run check:production`
checks both versions and the evidence-entry links. No publishing steps change.

## Private assessment preparation

[`readiness.html`](readiness.html) is a small web/API assessment-preparation helper,
linked from the full portfolio’s contact section and static fallback. Five fixed-choice
questions produce tailored, copyable next steps; no targets, credentials or findings
are requested. Choices remain in React memory only, with no storage, tracking,
network submission or answers in the page URL. Clear answers, reload and page navigation
(including back/forward restoration) reset them. Clipboard transfer is explicit and
has a selectable plain-text fallback.

After reviewing preparation steps, visitors can optionally open an editable email draft
with the five self-reported statuses, including explicit unanswered areas. Only fixed-choice
statuses inform the generated draft; it does not infer ownership, approval or readiness.
General product context can be added in the message (up to 3,000 characters), with guidance
not to enter targets, credentials or sensitive details. Edits remain in memory. Changing
or clearing answers removes the draft and edits; copy first to keep them. Opening the
reviewed `mailto:` transfers the message to the visitor's email app, not to this site.
Copy includes the same message plus the confirmed recipient and existing scoping subject.
If clipboard access fails, the message is selected for manual copying; the address and
subject remain visible. Sending is the visitor's own action. Empty messages keep the
plain-address alternative without offering an empty prepared draft.

The independent no-script checklist also includes an unanswered enquiry outline: a
selectable plain-text copy and a prepared email link to edit in an email app. It never
pretends to carry answers from an interactive session. Source/built checks keep this
outline and its link consistent with the interactive template. The existing portfolio
enquiry helper and contact route are unchanged. Neither preparation nor an enquiry
authorises testing, assesses security or confirms service availability.

The same page includes an independent, selectable five-area checklist when JavaScript
is disabled or fails to load. Vite builds it as an additional HTML entry, so the existing
owner-controlled publishing process includes it automatically. No new dependencies,
environment keys, backend or hosting settings are needed. Its pure rule tests cover all
1,024 answer combinations and run as part of `npm run check:production` after the build.

## Search and shared links

The homepage, project record and readiness helper each include static page-specific
metadata and a canonical public URL. Social previews reuse the existing portfolio
image and logo; crawlers do not need JavaScript to read the tags. Existing project
and contact links expose the standalone pages in both the app and its fallback.

Vite copies `public/sitemap.xml` and `public/robots.txt` to the root of `dist`.
The sitemap lists only these three canonical pages, with no inferred modification
dates or ranking promises. `npm run check:production` checks source and built
metadata, preview assets, sitemap destinations, crawler access and entry links.
After owner publishing, confirm `/sitemap.xml`, `/robots.txt`, `/readiness.html` and
`/projects/cybersecurity-portfolio.html` at the public domain. Search indexing and
refreshing cached social previews remain up to the external platforms. No new
hosting settings or search-service account is required.

## Optional privacy-conscious analytics

The homepage can measure visits to `/` and clicks on its email links in either the
independent HTML fallback or the React portfolio. The same consent control and
privacy-limited script serves both. It is **off unless the owner configures it**:
with no valid endpoint, no GoatCounter request is made and the consent choice is
not read or saved. Visitors must opt in before the analytics request; they can turn it off
again from **Analytics: on · Change**. Their choice is stored in that browser.

When enabled, the analytics payload uses the fixed `/` page name and a generic
`contact-link` event. It does not include the email address, email draft, page title,
referrer details, or URL query/hash. GoatCounter receives requests only after
consent; its privacy information describes any connection data it processes. The
hosted GoatCounter service is currently described as free for reasonable public
usage, including personal sites. Do not activate it if its terms or pricing change
or if the owner does not approve an external analytics provider.

To activate after reviewing local privacy requirements and any required privacy
notice:

1. Create a GoatCounter hosted site and copy its endpoint in the form
   `https://YOUR-SITE.goatcounter.com/count`.
2. Set `VITE_GOATCOUNTER_URL` in the environment used to build the production site.
   For a local production build, for example:
   `VITE_GOATCOUNTER_URL=https://YOUR-SITE.goatcounter.com/count npm run build`.
3. For the optional GitHub Actions publishing workflow, set a repository Actions
   variable named `VITE_GOATCOUNTER_URL` and map it on the production build step:
   `VITE_GOATCOUNTER_URL: ${{ vars.VITE_GOATCOUNTER_URL }}`.
   Leave the variable unset to keep analytics disabled. The variable is a public
   endpoint, not a secret; no key, backend, paid plan, or hosting change is needed.

The source and built fallback share the same opt-in loader. A configured build only
loads GoatCounter after a visitor allows analytics; a denied choice sends no
analytics requests. The owner controls activation at build time and must rebuild and
publish to remove the feature again.

See `TESTING.md` for verification and known external-link limitations.
