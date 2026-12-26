# RBT Legislation Watch

Independent legislative research on U.S. citizenship-based taxation, residence-based taxation, FATCA, retirement taxation, and related tax proposals affecting Americans abroad.

This repository contains a static, responsive website and a version-controlled research dataset. It is a research edition, not an official congressional tracker or a continuously running monitoring service.

## Start here

- [Website entry point](index.html)
- [Research records and source register](data/research.json)
- [Editorial and source-verification policy](docs/editorial-policy.md)
- [Publishing and maintenance](docs/publishing.md)

## Local preview

Requires Python 3 and a modern browser; no installation of third-party packages is needed.

```sh
python3 -m http.server 8000
```

Visit http://localhost:8000. Serve the files over HTTP, rather than opening the HTML file directly; the application loads its data from a separate JSON file.

Before committing, run `python3 scripts/validate.py`.

## Initial research scope

The initial dataset is based on the prior RBT Watch research prototype and the 39-page legislative draft dated December 15, 2026 (119th Congress, 2d Session). The draft is unnumbered on its face. H.R. 11496 is a candidate identifier carried forward from the prototype; the official record, introduction date, actions, and current bill version remain unverified. The candidate link is deliberately labeled accordingly. The source PDF itself is not included.

Each research item has a stable ID and identifies a proposed provision, possible consequence, and recommended revision. Research milestones are separate from official legislative actions. No current-law claims are inferred merely from a draft provision.

## Status

GitHub Pages is configured to deploy from the `main` branch and repository root. Check the [Pages deployment settings](https://github.com/callawar/RBT-Legislation-Wafch/settings/pages) for the published HTTPS URL and build status. This starter contains no API credentials, scheduled monitoring jobs, or live congressional feed. See the publishing guide for maintenance and monitoring setup.

Research content is informational; it is not individualized legal or tax advice.
