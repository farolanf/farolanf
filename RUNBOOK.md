# farolanf-profile runbook

## fix-issues

@agenda fix-issues

### This repo

The issue tracker is `farolanf/farolanf`. Commands run from this repository root.
For a fix in another repository, use that repository and its own verification.

- **Test floor:** `npm run verify`.

- **Deploy:** The profile README is served from the default branch. Fixes to tests, config and scripts may land without asking the owner, once the test floor passes. Changes to the README or other profile content, including how the stats card looks or what it says, still need the owner's approval first. The stats generator is `npm run stats`; its `npm run stats:dry` mode writes preview SVGs under `stats-dryrun/` without publishing them.

- **Smoke:** Run `npm run stats:dry`, inspect the preview SVGs under `stats-dryrun/`, and check README image links.

- **Rollback:** Revert the offending public-content commit and verify the profile README and image URLs again.

- **Live version:** Compare the default-branch commit and the raw README/SVG responses. GitHub image caches may lag a source update; distinguish cached rendering from an unpublished change.

- **Migration gate:** No database migrations. Do not overwrite unrelated profile text or generated history when updating the stats card.
