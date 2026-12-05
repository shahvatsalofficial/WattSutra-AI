# Name and publishing

- Product: **WattSutra AI**. CLI and npm package: `wattsutra` (unscoped; the name returned 404 on the npm registry before first publish on 2026-11-11).
- Repository: <https://github.com/shahvatsalofficial/WattSutra-AI>.
- Creator: **Vatsal Shah**. Attribution must be preserved (Apache-2.0 NOTICE).
- **Not done:** formal trademark search or clearance. Registry availability is not trademark clearance. No claim of exclusive rights to the name is made.
- Release path: tag `vX.Y.Z` triggers `.github/workflows/release.yml` (npm Trusted Publishing, provenance). Local fallback: `npm publish --access public --otp=<code>`.
- Pre-release gates: `npm test`, `npm run check:docs`, `npm run check:skills`, `npm run audit`, `npm pack --dry-run`.

## If the release workflow fails with E404 at `npm publish`

npm answers 404 when it does not accept the workflow as a publisher. On npmjs.com, open the `wattsutra` package settings, Trusted Publisher, and check every field exactly:

- Organization or user: `shahvatsalofficial`
- Repository: `WattSutra-AI`
- Workflow filename: `release.yml`
- Environment name: empty
- Allowed actions: **Allow npm publish** ticked (without it only staged publishing is allowed)

The publish step logs at verbose level; search the run log for `oidc` to see why the token exchange was refused. A version published by hand has no npm provenance and cannot receive it later; the next version released by the workflow will.

