# Test ShutterShare

A small static test site for ShutterShare: a landing page linking to two test pages, built on the responsive "Projection" template by [TEMPLATED](https://templated.co/).

![CI](https://github.com/Milindpatel/Test-ShutterShare/actions/workflows/ci.yml/badge.svg)

## Running it

No build step. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

To publish it, enable **Settings → Pages → Deploy from a branch** (`master`, root).

## Structure

```
index.html            landing page
test1.html, test2.html
assets/css            template styles + Font Awesome 4
assets/js             jQuery 3.7.1, skel, template scripts
images/               banner image
assets/js/challenges.js   Test 1 / Test 2 logic (unit-tested in test/)
scripts/check-links.mjs   CI check that every local link/asset exists
```

## Credits

Template: "Projection" by TEMPLATED, released under [Creative Commons Attribution 3.0](https://templated.co/license); the footer credit is required by that license.
