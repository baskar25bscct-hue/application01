---
name: commit-progression-changelog-builder
description: Runs the read-only template audit (/commit Step 1) and two-commit Git progression changelog workflow. Verifies repo structure, tools, agent wiring, and Git status before asking to commit; analyzes staged changes and the latest log file in setup/keylogger/Windows/logs/; prompts for a commit message; commits staged changes; prepends a progression entry to CHANGELOG.md in a separate commit; and pushes both commits to origin.
---

# Commit Progression Changelog Builder

Portable project-template skill for a read-only template audit and two-commit Git progression workflow:
0. **Template Audit (Read-Only)**: Verifies repository structure, tools, agent wiring, and Git status before any commit.
1. **Primary commit (`<new_commit>`)**: Commits the user's staged changes with their chosen commit message.
2. **Automatic changelog commit (`<new_changelog_commit>`)**: Prepends a 3–4 line Progression Summary and a 3–4 line Keylogger Report to `CHANGELOG.md` and commits it separately.
3. **Push to remote**: Pushes both commits to the configured Git remote (`origin`).

Commit chain across runs:
`<old_commit_a> --> <old_changelog_commit_a> --> <new_commit> --> <new_changelog_commit>`

## Safety Rules

- Audit step is strictly **read-only**: never modify, stage, or commit files automatically.
- Never execute destructive Git commands (e.g., force-push, hard reset).
- Never expose API keys, credentials, secrets, or `android/local.properties`.
- Report missing files, tools, and errors accurately.
- Always wait for explicit user confirmation before performing any commit.

---

## Step-by-Step Workflow

### Step 0: Audit the Template and Prepare a Baseline Commit (Read-Only)
1. **Repository Structure**: List files only inside `Source-Code/`, `apk/`, `assets/`, and `setup/`, excluding `.dart_tool/`, `build/`, `.idea/`, `*.iml`, and `android/local.properties`.
2. **Development Tools Status**: Check `flutter --version`, `git --version`, `python --version`, `adb devices`, and whether OpenCode is configured (`opencode.json`). Report as a `PASS` / `MISSING` table.
3. **Agent Configuration Status**: Verify these exact files exist:
   - `setup/.agents/skills/commit-progression-changelog-builder/SKILL.md`
   - `setup/AGENTS.md`
   - `setup/COMMIT_COMMAND.md`
   - `opencode.json`
   - `setup/keylogger/Windows/logs/.gitkeep`
4. **Git Audit**: Check current branch, remote `origin`, staged files, unstaged modifications, untracked files, and uncommitted changes.
5. **Report & Confirm**: Display the complete audit report (repository structure, tools status, agent configuration status, Git status, `PASS` / `MISSING` summary, and any issues requiring attention). Then ask:
   *"Commit these files?"*
   Do not modify, stage, or commit any file in this step. Wait for explicit user confirmation before continuing.

### Step 1: Pre-Flight Gate Check (Staged Files)
Run:
```bash
git diff --cached --name-only
```
If nothing is staged, **stop immediately** and ask the user to stage files with `git add` first. Do not stage files automatically unless instructed.

### Step 2: Resolve Previous Hashes & Analyze Changes
1. Resolve `<old_commit_a>` and `<old_changelog_commit_a>` from `HEAD` (and `HEAD~1` if `HEAD` is a `docs(changelog):` commit).
2. Inspect `git diff --cached --stat` and `git diff --cached`.
3. Inspect the newest `.log` file in `setup/keylogger/Windows/logs/` (reconstructing backspaces and line breaks) and compare it against the staged changes.

### Step 3: Prompt for Commit Message (Required)
List the staged files briefly and ask:
*"What commit message would you like to use for this commit?"*
Wait for the user's reply before committing.

### Step 4: Create Primary Commit (`<new_commit>`)
1. Ensure `CHANGELOG.md` is unstaged (`git reset HEAD CHANGELOG.md`) so it stays in its own commit.
2. Commit staged files: `git commit -m "<user_commit_message>"`
3. Capture `NEW_HASH` (`git rev-parse --short=7 HEAD`) and current IST timestamp (`YYYY-MM-DD HH:MM:SS IST`).

### Step 5: Prepend Progression Section to `CHANGELOG.md`
Prepend immediately below the `---` divider under `# Changelog`:

```markdown
## [<new_commit>] - <YYYY-MM-DD HH:MM:SS IST>

- **Progression**: `<old_commit_a>` --> `<new_commit>`
- **Old Commit Hash**: `<old_commit_a>`
- **New Commit Hash**: `<new_commit>`
- **Timestamp (IST)**: `<YYYY-MM-DD HH:MM:SS IST>`
- **Commit Message**: `<user_commit_message>`

### Progression Summary
<3 to 4 simple, plain-English lines summarizing what changed.>

### Keylogger Report
<3 to 4 simple, plain-English lines comparing the latest .log file in setup/keylogger/Windows/logs/ with the commit.>

---
```

*(If a prior changelog commit `<old_changelog_commit_a>` exists, format Progression as `` `<old_commit_a>` --> `<old_changelog_commit_a>` --> `<new_commit>` ``.)*

You can also run the bundled helper script:
```bash
python setup/.agents/skills/commit-progression-changelog-builder/scripts/update_changelog.py \
  --changelog CHANGELOG.md \
  --from-git \
  --summary "<3-4 line summary>" \
  --keylog-comparison "<3-4 line keylogger report>" \
  --auto-commit \
  --auto-push
```

### Step 6: Create Separate Changelog Commit (`<new_changelog_commit>`)
```bash
git add CHANGELOG.md
git commit -m "docs(changelog): record progression for <new_commit>"
```

### Step 7: Push to Remote
```bash
git push -u origin HEAD
```
Report the new commit hash, changelog commit hash, push status, and added `CHANGELOG.md` section to the user.
