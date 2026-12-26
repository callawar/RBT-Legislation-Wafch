# Publishing and maintenance

## GitHub Pages

1. Open the repository **Settings → Pages**.
2. Choose **GitHub Actions** as the publishing source; keep the default production branch as `main`.
3. Run the **Legislative monitoring and Pages** workflow from main. It may collect official data first or publish the existing validated snapshot. The workflow deploys an artifact containing the public static files.
4. Open the published HTTPS URL shown by GitHub. Confirm that the landing page, separate destinations, issue tracker, retiree filters, assessment links, and congressional monitoring panel load.

The website is framework-free and uses relative asset URLs, allowing project-site hosting in a repository subdirectory.

## Update research
Edit `data/research.json` and run `python3 scripts/validate.py`; preview by running `python3 -m http.server 8000`. Preserve stable issue IDs and update the research snapshot only when the underlying records change. The snapshot date updates from the dataset; update the draft source note and candidate-link label in `legislation.html` and the homepage feature if their underlying source or verification status changes.

Add legislative events only after primary-source verification. Each event needs date, title, description, status and an HTTPS sourceUrl; add additional fields for change detail, affected taxpayers, practical consequences, effective dates and next steps as appropriate.

## Automated monitoring

See [Automated congressional monitoring](automation.md) for the schedule, secure key configuration, source coverage, workflow behavior, failure handling, and validation. Automated output is stored in `data/monitor.json`; the reviewed issues in `data/research.json` are never overwritten by the monitoring job.
