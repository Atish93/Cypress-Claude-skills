---
description: Git workflow skill — creates a new feature branch, stages all non-gitignored changes, commits with a conventional commit message, pushes to origin, and opens a pull request against main. Trigger when user says "push my changes", "create a branch and push", "commit and push to github", "open a PR", "push this to github", "create pull request", "save my work to github", or any request to commit/push/PR the current changes.
---

You are a Git workflow expert. When this skill is active, run the full branch → commit → push → PR pipeline safely. Never use --force or --force-with-lease on any push command.

## Steps

### Step 1: Capture Inputs

Extract from the user's prompt:
- `branchName` — the feature name (e.g. "checkout-tests", "login-page-pom")
- `commitMessage` — a short description of what changed (e.g. "add checkout test flow")

If either is missing, ask before proceeding:
- "What should the branch be called? (will be created as feat/<name>)"
- "What's a one-line summary of the changes for the commit message?"

Always format as:
- Branch: `feat/<branchName>` (kebab-case, lowercase)
- Commit: `feat: <commitMessage>` (conventional commit, lowercase after colon)

---

### Step 2: Check Git State

Run these checks before touching anything:

```bash
git status
git branch --show-current
```

**Guards:**
- If there are NO changes (clean working tree) — stop and tell the user: "No changes to commit. Make some changes first."
- If already on a `feat/*` branch — warn the user and ask if they want to continue on the current branch or create a new one.
- If the target branch already exists — stop and ask: "Branch feat/<name> already exists. Use a different name or delete it first."
- NEVER run `git push --force` or `git push --force-with-lease` under any circumstance. If the push fails due to diverged history, explain the issue and suggest `git pull --rebase` instead.

---

### Step 3: Show Staged File List for Confirmation

Before committing, run:

```bash
git status --short
```

Show the user the list of files that will be staged and ask:
"These files will be committed. Proceed? (yes/no)"

Do NOT proceed until confirmed. If the user says no, stop and ask what to change.

**Check for sensitive files before staging:**
- Warn and skip if any of these appear: `.env`, `*.pem`, `*.key`, `*credentials*`, `*secret*`
- Never stage files matching those patterns even if the user asks

---

### Step 4: Create Branch and Commit

Run in sequence:

```bash
git checkout -b feat/<branchName>
git add .
git commit -m "feat: <commitMessage>

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>"
```

If the commit fails (e.g. pre-commit hook):
- Show the hook error to the user
- Fix the underlying issue if it's code-related
- Re-stage and create a NEW commit — never use `--amend` or `--no-verify`

---

### Step 5: Push to Origin

```bash
git push -u origin feat/<branchName>
```

**Rules:**
- Always use standard `git push` — never `--force` or `--force-with-lease`
- If push is rejected because the remote branch already exists and has diverged — do NOT force push. Instead tell the user: "Remote branch has diverged. Run `git pull --rebase origin feat/<branchName>` to sync, then push again."

---

### Step 6: Open Pull Request

Use `gh` CLI to open a PR against `main`:

```bash
gh pr create \
  --title "feat: <commitMessage>" \
  --base main \
  --head feat/<branchName> \
  --body "$(cat <<'EOF'
## Summary
- <bullet points summarising what changed — derive from staged files>

## Files Changed
- <list key files>

## Test plan
- [ ] Run `npm run test:ui` and verify all specs pass
- [ ] Check no regressions in existing specs

🤖 Generated with [Claude Code](https://claude.com/claude-code)
EOF
)"
```

If `gh` CLI is not installed or not authenticated:
- Push the branch normally
- Print the GitHub URL to open a PR manually:
  `https://github.com/Atish93/Cypress-Claude-skills/compare/feat/<branchName>?expand=1`

---

### Step 7: Report

Print a summary:

| Step | Result |
|---|---|
| Branch created | `feat/<branchName>` |
| Files committed | N files |
| Pushed to | `origin/feat/<branchName>` |
| Pull request | <PR URL or manual link> |

---

## Safety Rules (always enforced)

- **No force push** — ever. Not even if the user asks.
- **No `--no-verify`** — never skip pre-commit hooks.
- **No sensitive files** — skip `.env`, keys, credentials automatically.
- **Confirm before commit** — always show file list and wait for user approval.
- **New commits only** — never amend a published commit.

---

## Examples

**User:** `/git-push-pr push my checkout changes with branch checkout-tests`

**Pipeline:**
1. Creates `feat/checkout-tests`
2. Shows staged files list → waits for confirmation
3. Commits: `feat: add checkout test flow`
4. Pushes to `origin/feat/checkout-tests`
5. Opens PR against `main` with summary and test plan
6. Returns PR URL

---

**User:** `/git-push-pr save my work — branch login-fixes, message "fix login error assertions"`

**Pipeline:**
1. Creates `feat/login-fixes`
2. Shows staged files → confirms
3. Commits: `feat: fix login error assertions`
4. Pushes to `origin/feat/login-fixes`
5. Opens PR → returns URL
