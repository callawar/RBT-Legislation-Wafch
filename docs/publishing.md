# Publishing and maintenance

## GitHub Pages

1. Open the repository **Settings → Pages**.
2. Choose deployment from a branch, select `main`, and select `/ (root)`.
3. Save, wait for the Pages deployment to finish, and open the published URL shown by GitHub. Confirm that the issue count, search, category filters, accordions, and JSON export work.
4. Use the Pages URL that appears in Settings rather than relying on a guessed URL.

The root contains `.nojekyll`, so the static files can be served without a site generator. All application URLs are relative to the repository root and work in a project-site subdirectory.

## Update research
Edit `data/research.json` and run `python3 scripts/validate.py`; preview by running `python3 -m http.server 8000`. Preserve stable issue IDs and update the research snapshot only when the underlying records change. The snapshot date updates from the dataset; update the draft source note and candidate-link label in `index.html` if their underlying source or verification status changes.

Add legislative events only after primary-source verification. Each event needs date, title, description, status and an HTTPS sourceUrl; add additional fields for change detail, affected taxpayers, practical consequences, effective dates and next steps as appropriate.

## Future automation (not enabled)
A separate scheduled GitHub Actions workflow can query the Congress.gov API, store normalized source snapshots and propose updates through reviewed pull requests. Use a repository secret named `CONGRESS_API_KEY`, never a credential in JSON, JavaScript, or source control. Keep human-reviewed analytical content separate from machine-collected legislative records. Add failure reporting, rate-limit handling, duplicate detection, and immutable dated snapshots before unattended publishing. See https://api.congress.gov/ for the official API entry point.
