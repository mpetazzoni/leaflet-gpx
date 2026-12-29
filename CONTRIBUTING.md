# Contributing

## Setup

Install dependencies with `npm ci`.

## Tests

- `npm test` runs the runtime tests (`node --test test/*.test.mjs`), the TypeScript declaration audit and compile checks, and the option/type runtime tests.
- `npm run test:types:package` packs the tarball, installs it into a temporary consumer project, and compiles the type fixtures against the installed package. It needs network access for the install.

## Browser checks

`tests/popup.cjs` and `tests/hover.cjs` run real-browser checks with Playwright against a local Leaflet dist. They are not part of `npm test` or CI. Install `playwright-core` and the matching Leaflet release outside the repository, then point the scripts at them:

```bash
PLAYWRIGHT_MODULE=/path/to/node_modules/playwright-core \
LEAFLET_DIST=/path/to/node_modules/leaflet/dist \
node tests/popup.cjs
```

Optional environment variables: `BROWSER=firefox|webkit` (defaults to system Chrome), `CHROME_EXECUTABLE`, and `SCREENSHOT_DIR` for `tests/hover.cjs`.

## Branches and releases

- `main` is the Leaflet 2.x line, released as 3.x (currently under npm's `beta` tag).
- `leaflet-gpx-2.x` is the Leaflet 1.x maintenance line, released as 2.x (npm's `latest` tag).

To release: bump the version in `package.json` and `package-lock.json`, update the README compatibility notes, tag `v<version>`, and publish a GitHub release. The `Publish` workflow checks that the tag matches `package.json`, runs the tests, and publishes with npm trusted publishing. Prerelease versions go to the `beta` dist-tag; stable versions go to `latest`.
