# Automated congressional monitoring

## Schedule and sources

The GitHub Actions workflow **Legislative monitoring and Pages** runs every three hours at minute 17 (UTC), and can also run manually. Scheduled runs query the official Congress.gov API v3 using the repository Actions secret `CONGRESS_API_KEY`. The same api.data.gov credential also accesses the GovInfo API. Key values are never included in site assets, JSON, links, commits, or diagnostic output.

Official API documentation:
- [Congress.gov API](https://api.congress.gov/) and [bill endpoints](https://github.com/LibraryOfCongress/api.congress.gov/blob/main/Documentation/BillEndpoint.md).
- [Congress.gov amendment endpoints](https://github.com/LibraryOfCongress/api.congress.gov/blob/main/Documentation/AmendmentEndpoint.md).
- [GovInfo API](https://api.govinfo.gov/docs/) and [collection update documentation](https://github.com/usgpo/api).
- [api.data.gov key authentication](https://api.data.gov/docs/developer-manual/).
- [Custom Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Discovery and coverage

The monitor scans official date-filtered bill and amendment collections separately for the current and preceding Congress (transition at noon EST, 17:00 UTC, on January 3 of each odd-numbered year), checks their detailed official records, and screens available machine-readable text versions even if their titles omit tax terms. GovInfo's independent BILLS package modification feed supplements Congress.gov discovery, including changes to published bill text. Previously matched records in the monitored Congresses are checked again. Historical records remain archived.

The first check begins seven days before the current time and advances in windows of up to 36 hours. Later runs resume from the last successful cursor, with two hours of overlap. The dashboard discloses the discovery window and separately labels screening-pass totals, which include date-window discoveries, pinned or tracked records, and text retries. It reports unavailable-text records, the last successful check, and whether catch-up remains outstanding. Transient server errors (including HTTP 520) and temporary connection failures are retried with a bounded backoff. Individual public text documents still unavailable after retries are recorded for manual review; An API query failure prevents complete-coverage cursor advancement but does not discard independently verified records. Workflow logs report controlled progress labels and exception classes without printing request URLs, payloads, or credentials. An incomplete check preserves the complete-coverage cursor, publishes independently verified observations (or retains existing records), and prominently reports the source failures on the dashboard. The workflow emits a warning. Authentication, request-budget and other handled fatal collection failures preserve the last completed coverage and record a separate incomplete attempt; the workflow reports failure after saving validated checkpoints. Successful fallback deployments still undergo live verification against the exact staged monitor.json SHA-256. If the process falls behind, run the monitor again manually; do not advance the cursor by hand without recording the gap.

Congress.gov's bill update timestamps distinguish metadata updates from text updates; the GovInfo feed helps address this gap. Neither API guarantees immediate or complete legislative coverage. Missing text (including some House amendments), unavailable formats, restricted source access, late indexing and older untracked items outside the coverage window remain limitations. Context-aware statutory searches require explicit IRC or Title 26 context for section-number matches, and Social Security Act references alone no longer establish relevance. Archive retains earlier observations; substantive issues are separately reviewed. Section fingerprints are inconclusive unless the official House reference self-check succeeds; differences require manual review. False positives and missed phrasing remain possible. The monitoring pass does not claim exhaustive government-wide monitoring or automatically interpret domestic law, foreign tax credits, or the legal effect of a proposal. The configured request budget bounds API use; if exhausted during a window, the workflow fails without advancing that window's cursor. Prior completed windows remain checkpointed. If needed, reduce the configured window or increase scheduling frequency within rate limits.

### Emerging legislative trends (screening version 3)

The expanded scanner covers eight policy areas: CBT/RBT eligibility and FEIE, FATCA/FBAR and information penalties, NIIT and investment surtaxes, Social Security and payroll, treaties and foreign pensions, capital gains and asset transfers, foreign-business/PFIC/CFC/trust rules, and household/estate/gift taxes. It identifies explicit IRC provisions and relevant terms in available full text even when bills have generic titles. Prior records are revisited within the current and preceding Congress; historic records outside the scan window are not guaranteed to be re-screened. The public trend profiles compare financial consequences for citizens remaining on CBT and potential RBT electors. Filtered counts show distinct screening candidates (not unique proposals or verified changes), and old versions and unavailable text are disclosed. Editorial review must establish exact change, whether relief or cost applies to one or both groups, treaty differences, legal status, effective dates, and the financial implications before describing a substantive trend. 
   
## Verification and records

- H.R. 11496 is the independently verified GPO introduced-text baseline. Pin the reported Senate companion S. 5999 separately and keep the historical H.R. 10468 record. A commit message containing `[scan]` requests collection before deployment. A title or keyword match does not prove text equivalence.
- The data file stores dated official action descriptions, bill/amendment identifiers, official links, available text version metadata and SHA-256 document fingerprints.
- Keyword matches are review signals. Keep automated observations distinct from editorial/legal analysis; assess affected taxpayers, precise legal effect, foreign tax consequences, effective dates and remaining steps before promoting an item to the manually reviewed research data.
- Repeated observations of identical action and text fingerprints are suppressed. New observations identify the time detected, and where available the date of the underlying official record. The first observation of an older measure is not a new congressional event.
- This workflow does not submit public comments, contact Congress, or issue personal investment or tax advice.
- Treasury, IRS, Federal Register, treaty, courts, original scholarship, and other non-congressional sources remain manual or future integrations.

## Enable and test

1. Repository Settings → Secrets and variables → Actions → New repository secret. Enter `CONGRESS_API_KEY` and the key value directly into GitHub. Never add it to an issue, commit, public file, or chat. If necessary, obtain a key from [Congress.gov](https://api.congress.gov/sign-up/).
2. Settings → Pages → Build and deployment → Source → **GitHub Actions**. This is necessary because a workflow commit made with the built-in token does not itself trigger a branch-based Pages build.
3. Actions → Legislative monitoring and Pages → Run workflow → main. Check **Collect Congress.gov/GovInfo updates before deployment** for a live scan. Uncheck it to publish existing data without a key.
4. Inspect the monitor, build, deploy and verify-publication jobs. Verify the HTTPS Pages URL and the dashboard's last successful check and coverage. The workflow uses GitHub's built-in token to commit only `data/monitor.json`, stages only the public static website files, then deploys the same commit in the same workflow.
5. Check that the `github-pages` environment permits deployment from main. Keep no other branch eligible for production deployment.

## Maintenance

```sh
python3 scripts/validate.py
python3 -m unittest discover -s tests -p 'test_*.py'
node tests/app-smoke.mjs
```

For local API testing with a key already set securely in the environment, `python3 scripts/monitor.py --dry-run` queries sources without changing files. Do not store the key in shell history or source control. Test changes locally before committing. The workflow serializes monitor and deploy operations; push conflicts fail rather than overwrite other edits. Archive history remains in Git, and the full source observations dataset is downloadable from the website. Do not manually overwrite generated data except for a documented repair.
