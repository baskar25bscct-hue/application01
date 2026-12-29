---
name: commit
description: Run the repository's read-only audit, then commit staged changes, update CHANGELOG.md with progression and keylogger reports, and push the commits to origin after explicit confirmation. Use when the user invokes /commit.
argument-hint: "Audit first; commits require your confirmation"
user-invocable: true
disable-model-invocation: true
---

# Commit Progression Changelog Workflow

This skill adapts the existing OpenCode commit-progression workflow for GitHub Copilot Chat. `/commit` always begins with a read-only repository audit. Only continue to the existing commit and changelog workflow after the user explicitly confirms.

The existing changelog helper remains at `setup/.agents/skills/commit-progression-changelog-builder/scripts/update_changelog.py`.

## Safety

- The audit is read-only. Before the user explicitly confirms, do not edit files, change the index, stage, commit, or push anything.
- Never stage or commit files automatically. After the user confirms, only commit the changes they approved; ask before including additional files.
- Never force-push or run destructive Git commands.
- Never print file contents, environment variables, remote URLs, credentials, tokens, passwords, or other secrets. Report the `origin` remote by name and whether it is configured; do not print its URL.
- Do not print `android/local.properties`. When reviewing keylogger logs, never quote or expose logged input; redact any credential-like content and report only a non-sensitive summary.
- Report missing files, unavailable tools, command failures, and inaccessible paths accurately. Do not infer PASS from a failed check.

## Step 0: Read-Only Repository Audit

Complete and display each section of the audit before asking the user:

1. **Repository file inventory**: List file paths only from `Source-Code/`, `apk/`, `assets/`, and `setup/`. Exclude `.dart_tool/`, `build/`, `.idea/`, every `*.iml` file, and every `android/local.properties` file. Do not show file contents. For example, use `rg --files --hidden --no-ignore` with those four directory roots and explicit `-g` exclusions; if unavailable, use an equivalent read-only file listing.
2. **Tool and configuration status**: Check whether Flutter, Git, Python, ADB, and OpenCode are installed and report each as `PASS` or `MISSING`. Check OpenCode configuration without displaying its contents: confirm that `opencode.json` exists and has the expected skill, instructions, and `/commit` command wiring.
3. **Required configuration files**: Check and report `PASS` or `MISSING` for each:
   - `.github/skills/commit/SKILL.md`
   - `setup/AGENTS.md`
   - `setup/COMMIT_COMMAND.md`
   - `opencode.json`
   - `setup/keylogger/Windows/logs/.gitkeep`
4. **Git state**: Report the current branch; whether remote `origin` exists (do not display its URL); staged paths; unstaged changed paths; untracked paths; and whether the tree is clean. Use status/name-only commands only—do not dump diffs or file contents during the audit.
5. **Complete audit report**: Show the file inventory, tool/configuration table, required-file status, Git state, a `PASS`/`MISSING` summary, and any errors or issues requiring attention.
6. Ask exactly: **"Commit these files?"** Then stop and wait. Treat only an explicit affirmative answer as authorization to continue; an unclear answer is not approval.

Do not perform Steps 1–7 during the audit or without explicit approval.

## Step 1: Pre-Flight Gate Check

After explicit approval, list staged paths with:

```bash
git diff --cached --name-only
```

If nothing is staged, stop and ask the user to stage the intended files. Do not stage files on their behalf. Confirm the exact approved file set before committing.

## Step 2: Resolve Previous Hashes and Analyze Changes

1. Resolve `<old_commit_a>` and `<old_changelog_commit_a>` from `HEAD` (and `HEAD~1` if `HEAD` is a `docs(changelog):` commit).
2. Inspect `git diff --cached --stat` and `git diff --cached` only after approval. Do not disclose secrets found in the diff.
3. Inspect the newest `.log` file in `setup/keylogger/Windows/logs/`, reconstructing backspaces and line breaks only as needed for comparison. Never reproduce logged input in chat or the changelog; redact credentials and other sensitive values.

## Step 3: Ask for the Commit Message

List the approved staged paths briefly and ask:

**"What commit message would you like to use for this commit?"**

Wait for the user's reply before committing.

## Step 4: Create the Primary Commit

Only after the audit confirmation and commit-message response:

1. If needed to keep the changelog separate, unstage only `CHANGELOG.md` with `git reset HEAD CHANGELOG.md`. Do not alter other staged paths.
2. Commit only the approved staged files using the user's commit message:

```bash
git commit -m "<user_commit_message>"
```

3. Capture `NEW_HASH` with `git rev-parse --short=7 HEAD` and the current IST timestamp (`YYYY-MM-DD HH:MM:SS IST`).

## Step 5: Generate the Progression Entry

Before changing `CHANGELOG.md`, ask:

**"Generate and commit the progression entry in CHANGELOG.md?"**

Wait for an explicit affirmative answer. If the user declines, do not edit or stage the changelog.

Prepend the entry immediately below the `---` divider under `# Changelog`:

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
<3 to 4 non-sensitive plain-English lines comparing the newest log with the commit. Never include captured input.>

---
```

If `<old_changelog_commit_a>` exists, format Progression as `` `<old_commit_a>` --> `<old_changelog_commit_a>` --> `<new_commit>` ``.

The existing helper can generate this entry and retain its existing commit/push options:

```bash
python setup/.agents/skills/commit-progression-changelog-builder/scripts/update_changelog.py \
  --changelog CHANGELOG.md \
  --from-git \
  --summary "<3-4 line summary>" \
  --keylog-comparison "<3-4 non-sensitive lines>"
```

Do not pass `--auto-commit` or `--auto-push` unless the user has explicitly approved the changelog commit and push as well. If those flags are used after approval, do not repeat the corresponding manual actions in Steps 6–7.

## Step 6: Create the Separate Changelog Commit

After the user has approved the changelog update and its commit:

```bash
git add CHANGELOG.md
git commit -m "docs(changelog): record progression for <new_commit>"
```

## Step 7: Push to the Remote

Before pushing, ask:

**"Push both commits to origin?"**

Wait for an explicit affirmative answer. If the user declines, do not push.

Push only after the user explicitly approves the push:

```bash
git push -u origin HEAD
```

Report the primary and changelog commit hashes, push status, and the added `CHANGELOG.md` section. Do not report success for any operation that failed.
