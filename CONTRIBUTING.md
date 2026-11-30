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

That workflow only blocks a PR from merging once it's wired up as a **required status check**. GitHub branch-protection settings are a repo-admin action that has to be configured in the GitHub UI (or via an authenticated admin API call) — the tools available to this assistant don't have repo-admin access, so set this up manually once, per branch:

### `master`

Repo → **Settings → Branches → Add branch protection rule** → branch name pattern `master`:

- [x] Require a pull request before merging
  - [x] Require approvals (at least 1)
  - [x] Dismiss stale pull request approvals when new commits are pushed
- [x] Require status checks to pass before merging
  - [x] Require branches to be up to date before merging
  - Required checks: `django-tests`, `e2e-tests`, `enforce-master-source`
- [x] Require conversation resolution before merging
- [x] Do not allow bypassing the above settings (include administrators)
- [x] Restrict who can push to matching branches (leave empty / restrict to release managers)
- [ ] Allow force pushes — leave unchecked
- [ ] Allow deletions — leave unchecked

### `develop`

Same branch protection rule, applied to pattern `develop`, typically with a lighter touch (e.g., require PRs and passing status checks, but approvals optional for small teams).

### Optional: make `develop` the default branch

Repo → **Settings → General → Default branch** → switch to `develop`, so new PRs and forks target it automatically instead of `master`.
