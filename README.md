# RBT Legislation Watch

Independent legislative research on U.S. citizenship-based taxation, residence-based taxation, FATCA, retirement taxation, and related tax proposals affecting Americans abroad.

This repository contains a static, responsive website and a version-controlled research dataset. It is a research edition, not an official congressional publication. Automated primary-source observations are separate from reviewed legal analysis.

## Start here

- [Website entry point](index.html)
- [Legislation](legislation.html), [guided personal assessment with a conditional preferred option, optional annual/first-year/five-year cost comparison, double-taxation comparisons and expandable legal detail](assessment.html), [retirees with country picker](retirees.html), [issues](issues.html), [monitor](monitor.html), and [sources](sources.html)
- [Pension type reference](assets/pension-types.js) — 127 jurisdictions, 381 comparisons of government/public, private/personal and occupational pension payouts; dated country-specific sources and explicitly unresolved rules.
- [Treaty and withholding reference](assets/jurisdiction-treaties.js) — IRS pension and portfolio-dividend rates, treaty article pinpoints, country treaty documents, Social Security provisions, exceptions, and individually reviewed residence-country foreign-income notes. These are not exact local tax-return calculations.
- [Research records and source register](data/research.json)
- [Editorial and source-verification policy](docs/editorial-policy.md)
- [Publishing and maintenance](docs/publishing.md)
- [Automated monitoring setup and coverage](docs/automation.md)

## Local preview

Requires Python 3 and a modern browser; no installation of third-party packages is needed.

```sh
python3 -m http.server 8000
```

Visit http://localhost:8000. Serve the files over HTTP, rather than opening the HTML file directly; the application loads its data from a separate JSON file.

Before committing, run `python3 scripts/validate.py`.

## Initial research scope

The research baseline is H.R. 11496, 119th Cong. (as introduced Dec. 16, 2026), official GPO text: https://www.govinfo.gov/content/pkg/BILLS-119hr11496ih/xhtml/BILLS-119hr11496ih.html. Normalized statutory text (letters and digits, sections 1–5) matches the supplied December 15 research copy. The January 1, 2027 [comparison](legislation.html#bill-records) uses the [official introduced Senate text](https://www.govinfo.gov/content/pkg/BILLS-119s5999is/html/BILLS-119s5999is.htm). The 119th Congress ends at noon EST (17:00 UTC) on January 3, 2027. Unfinished legislation ordinarily expires at that transition and must be reintroduced in the 120th Congress. Bills passed by both chambers and presented to the President before final adjournment can still become law if signed within ten days of presentment, excluding Sundays. If adjournment prevents return and the President does not sign within that period, the bill does not become law. See U.S. Const. amend. XX, § 1; art. I, § 7, cl. 2; [Edwards v. United States, 286 U.S. 482 (1932)](https://www.govinfo.gov/content/pkg/USREPORTS-286/pdf/USREPORTS-286-482.pdf).

Each research item has a stable ID and identifies a proposed provision, possible consequence, and recommended revision. Research milestones are separate from official legislative actions. No current-law claims are inferred merely from a draft provision.

## Status

The public website is published on [GitHub Pages](https://callawar.github.io/RBT-Legislation-Wafch/). The automation workflow collects official records, archives deduplicated source changes, and deploys updated static files. Set the repository secret and select GitHub Actions as the Pages publishing source before running the live monitor; see the [automation guide](docs/automation.md).

Research content is informational; it is not individualized legal or tax advice. The assessment applies eligibility-first branching to identify potential advantages without arbitrary scoring. Uncertain or competing tax outcomes require additional information. Financial illustrations use only explicitly supplied estimates, with no assumed zero inputs. The monitoring scope preserves fourteen detailed bill-impact profiles and adds eight emerging legislative-trend profiles, contrasting CBT and proposed RBT, potential financial consequences, illustrative scenarios, primary sources and matching records. The scanner checks full available congressional bill and amendment texts for all eight trend areas, even when titles omit international taxes. Counts and first observations are screening signals, not verified trends; the live monitor distinguishes reviewed developments and discloses gaps and older classifications. Agency, judicial, treaty and scholarly sources remain separate research sources.

### Web compliance readiness

See the [public privacy and accessibility notice](privacy.html) and [technical compliance readiness and outstanding owner obligations](docs/compliance.md). Run `python3 scripts/audit_web.py` before publishing. Automated security/accessibility checks do not establish formal certification.

### Monitoring coverage and recovery

The scanner checkpoints each contiguous completed discovery window, using the same request budget and bounded collection time across successive windows. Failed windows do not advance coverage; the following run retries them. Records missing official text remain in a separate retry inventory even when no topic matches. On migration from the earlier snapshot format, the last completed window is replayed once to inventory its missing texts. The coverage cutoff describes discovery, not a guarantee that every official text has been published or retrieved.
