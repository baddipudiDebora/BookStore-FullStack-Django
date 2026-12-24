# Contributing

## Branching strategy

This repo uses a simplified Git Flow:

| Branch | Purpose |
| :--- | :--- |
| `master` | Protected, always-deployable branch. No direct commits — only receives merges via reviewed pull requests from `develop`, `release/*`, or `hotfix/*`. |
| `develop` | Integration branch and default base for new work. Always branch from (and open feature/bugfix PRs into) `develop`. |
| `feature/<short-description>` | New functionality, branched from `develop`, merged back into `develop` via PR. |
| `bugfix/<short-description>` | Non-urgent fixes, branched from `develop`, merged back into `develop` via PR. |
| `hotfix/<short-description>` | Urgent production fixes, branched from `master`, merged into both `master` and `develop`. |
| `release/<version>` | Release stabilization, branched from `develop`, merged into `master` (and tagged) and back into `develop`. |

### Everyday workflow

```bash
git checkout develop
git pull origin develop
git checkout -b feature/my-change
# ... commit work ...
git push -u origin feature/my-change
# open a PR: feature/my-change -> develop
```

Never branch directly from `master` for routine work, and never push directly to `master` or `develop`.

## Branch protection

[.github/workflows/branch-policy.yml](.github/workflows/branch-policy.yml) automatically fails any pull request into `master` whose source branch isn't `develop`, `release/*`, or `hotfix/*`.

That workflow only blocks a PR from merging once it's wired up as a **required status check**. This is now configured via a GitHub ruleset (repo-admin action, done manually in the GitHub UI):

### `master` — ruleset `protect-master` (Settings → Rules → Rulesets)

- Enforcement status: **Active**
- Target branches: default branch (`master`)
- [x] Restrict deletions
- [x] Block force pushes
- [x] Require a pull request before merging
- [x] Require status checks to pass — required checks: `enforce-master-source`, `django-tests`, `e2e-tests`, `qa`

If you add more CI jobs in the future, remember to add their check names to this ruleset too, or they won't actually gate merges into `master` even if they run.

### `develop`

No ruleset configured yet. Consider adding a lighter-touch one (require PRs and passing status checks, approvals optional) if the team grows.

### Optional: make `develop` the default branch

Repo → **Settings → General → Default branch** → switch to `develop`, so new PRs and forks target it automatically instead of `master`.
