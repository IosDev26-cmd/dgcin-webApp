# DgCin Angular score explorer

Angular 22 standalone application with the original DgCin logo, blue splash, responsive Home, score/badge carousel, and a monthly social-media/e-commerce score form.

## Run

Use Node 24.15+ (tested on 24.22.3). Install pnpm 10.30.3, then:

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm start
```

Open the local URL printed by Angular. Production build and checks:

```sh
pnpm test
pnpm build
```

The static output is `dist/dgcin/browser`. It can be served by any static HTTP server. Angular uses hash routing and relative asset URLs so refreshing `/#/score` works on GitHub Pages, including repository subpaths. Opening index.html directly with file:// is not supported by the module loader; use an HTTP preview.

## Scoring

The seven parameter weights and all 18 platform mappings follow the supplied *DGCIN Digital Trust Score Algorithm v1.2*, sections 3.2–4.5. Each parameter starts at 50, has minimum = its weight in points and maximum = 10× its weight. A platform's behaviour is reused in every parameter it informs. Unknown platform weights are never redistributed.

The document leaves event-to-point conversion to future data-partner agreement. This demo explicitly introduces these **illustrative assumptions**:

- Clean published posts = published − (bad-content − restricted/bad-content overlap).
- Unique flagged posts = restricted + bad-content − overlap.
- Social Media B = clamp(50 × (clean published − unique flagged) / posts, −50, 50).
- Total e-commerce orders = COD + online. Completed = total − rejected/returned.
- Commerce B = clamp(50 × (completed − rejected) / total, −50, 50).
- With no activity, that platform contributes B = 0. Payment channel itself is neutral.
- Optional assumed platform values are Financial +20, Employee Verification +25, Education +25, Cybercrime +20 and Communication +15. These feed the other dimensions using the same document matrix; they are not verified evidence. All other platforms contribute zero.

For each platform contribution, n = B/50. Positive room = parameter maximum − 50; negative room = 50 − parameter minimum. Parameter S = 50 + sum(weight within parameter × n × room). Keep intermediate values at two decimals and round the final sum half up.

The form validates nonnegative whole-number counts, published + restricted totals, overlap and order rejections. It shows all seven parameter results and an expandable per-platform breakdown. Changed inputs mark the previous result as stale. All data remains in memory in the browser; no backend, authentication, persistence or analytics is added.

## GitHub hosting

Target specified by the user: `DGCIN/dgcin-app`, branch `webApp`. This source package includes `.github/workflows/deploy-pages.yml`, configured to build/test that branch and publish the static artifact with GitHub Pages Actions. The repository owner must enable Pages with **Source: GitHub Actions** and allow workflow deployment permissions. Existing repository layout must be checked before copying; if the Angular app lives in a subdirectory, adjust the workflow working-directory and artifact path accordingly.

Source was pushed with the authorized local Git login IosDev26-cmd to DGCIN/dgcin-app branch webApp, commit 5e9ae8f. GitHub Actions passed the scoring tests and production build. Hosting is pending a repository owner/admin enabling Pages with Source: GitHub Actions; configure-pages currently returns Not Found. No live URL has been verified.

## Verification

Production compilation and all 11 calculation/input tests passed. Tests include the document's 576.06 → 576 worked example, confirmed Commerce fraud → 527, neutral 350, range endpoints, band boundaries, payment-channel neutrality and invalid-count rejection. Headless browser launch was blocked by the host environment, so desktop/mobile visual QA was not completed here. The local preview is available for review.
