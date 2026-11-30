#!/usr/bin/env bash
# =============================================================================
# deploy.sh -- check your portfolio, build it, and put it online
# -----------------------------------------------------------------------------
#   ./deploy.sh           check and build, then tell you how to upload
#   ./deploy.sh --netlify check, build, and upload with the Netlify CLI
#
# On Windows, or if this script will not run:
#   npm run check
#   npm run build
# then drag the dist folder to https://app.netlify.com/drop
# =============================================================================

set -uo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT" || exit 1

BOLD=$'\033[1m'; DIM=$'\033[2m'; GREEN=$'\033[32m'; RED=$'\033[31m'
AMBER=$'\033[33m'; RESET=$'\033[0m'
ok()   { printf '  %s✓%s %s\n' "$GREEN" "$RESET" "$*"; }
warn() { printf '  %s!%s %s\n' "$AMBER" "$RESET" "$*"; }
fail() { printf '  %s✗%s %s\n' "$RED" "$RESET" "$*"; }

USE_NETLIFY=0
[[ "${1:-}" == "--netlify" ]] && USE_NETLIFY=1

printf '\n%sChecking your portfolio before it goes public%s\n\n' "$BOLD" "$RESET"

if [[ ! -d node_modules ]]; then
  warn "installing dependencies first"
  npm install || { fail "npm install failed"; exit 1; }
fi

# --- 1. leftover example content --------------------------------------------
# These strings all come from the template's fictional student. If any survive,
# the site is still partly somebody else's.
printf '%s1. Looking for leftover example content%s\n' "$BOLD" "$RESET"
LEFTOVERS=0

# Only YOUR content files are scanned, plus index.html. The code is excluded on
# purpose: src/content/index.ts holds the list of placeholder strings it looks
# for, and a couple of components mention "Anna Kovacs" in an explanatory
# comment. Scanning those produced confident warnings about files a student
# must never edit.
CONTENT_FILES=(
  src/content/profile.ts
  src/content/projects.ts
  src/content/evidence.ts
  src/content/skills.ts
  src/content/education.ts
  src/content/experience.ts
  index.html
)

for marker in "Anna Kovacs" "your-username" "your-profile" "your-site" "your-blog" "your-demo" "example.com" "Your Name" "[PLACEHOLDER]"; do
  hits=""
  for f in "${CONTENT_FILES[@]}"; do
    [[ -f "$f" ]] && grep -qF "$marker" "$f" 2>/dev/null && hits="$hits $f"
  done
  if [[ -n "$hits" ]]; then
    fail "\"$marker\" still appears in:"
    for f in $hits; do printf '      %s\n' "$f"; done
    LEFTOVERS=1
  fi
done
[[ $LEFTOVERS -eq 0 ]] && ok "none found"

# --- 2. content and accessibility checks ------------------------------------
printf '\n%s2. Checking your content%s\n' "$BOLD" "$RESET"
if npm test >/tmp/portfolio-test.log 2>&1; then
  # Strip the colour codes first: the test runner prints them between "Tests"
  # and the number, so a plain grep for "Tests  N passed" never matches.
  COUNT=$(LC_ALL=C sed 's/\x1b\[[0-9;]*m//g' /tmp/portfolio-test.log \
          | grep -oE '^ *Tests +[0-9]+ passed' | grep -oE '[0-9]+' | head -1)
  ok "${COUNT:-all} checks passed"
else
  fail "some checks failed. What to fix:"
  grep -E "AssertionError|→|✗" /tmp/portfolio-test.log | head -12 | sed 's/^/      /'
  printf '\n      Full output: /tmp/portfolio-test.log\n'
  printf '      Fix these before you submit -- they are the assignment requirements.\n\n'
  exit 1
fi

# --- 3. build ---------------------------------------------------------------
printf '\n%s3. Building the site%s\n' "$BOLD" "$RESET"
if npm run build >/tmp/portfolio-build.log 2>&1; then
  SIZE=$(du -sh dist 2>/dev/null | cut -f1)
  ok "built into dist/ ($SIZE)"
else
  fail "the build failed:"
  grep -E "error|Error" /tmp/portfolio-build.log | head -8 | sed 's/^/      /'
  exit 1
fi

if [[ $LEFTOVERS -eq 1 ]]; then
  printf '\n%sStop. Replace the example content listed above before publishing.%s\n' "$AMBER" "$RESET"
  printf 'Publishing a template with someone else%ss name in it is the one mistake to avoid.\n\n' "'"
  exit 1
fi

# --- 4. upload --------------------------------------------------------------
printf '\n%s4. Putting it online%s\n\n' "$BOLD" "$RESET"

if [[ $USE_NETLIFY -eq 1 ]]; then
  if ! command -v netlify >/dev/null 2>&1; then
    warn "the Netlify CLI is not installed. Install it with:"
    printf '      npm install -g netlify-cli\n'
    printf '      netlify login\n\n'
    printf '  Or just use the drag-and-drop route below.\n\n'
  else
    printf '  Uploading with the Netlify CLI...\n\n'
    netlify deploy --dir=dist --prod
    printf '\n'
    ok "deployed"
    printf '\n  Now do these two things:\n'
    printf '    1. Open the URL on your phone.\n'
    printf '    2. Open a project page, then press reload. If it still works, routing is right.\n\n'
    exit 0
  fi
fi

cat <<'INSTRUCTIONS'
  Two ways to publish. Both are free.

  A. DRAG AND DROP -- fastest, no account needed to start
     1. Open  https://app.netlify.com/drop
     2. Drag the  dist  folder onto the page.
     3. You get a public URL straight away.
     4. Make a free account to keep it, then rename the site under
        Site configuration -> Change site name.

     Drag  dist  -- NOT the project folder. Dragging the project folder
     uploads your source code and serves a blank page.

  B. FROM GIT -- better, because every push updates the site
     1. Push this folder to GitHub or GitLab.
     2. In Netlify: Add new site -> Import an existing project.
     3. Leave the settings alone. netlify.toml already has them.

  AFTER PUBLISHING, check these:
     [ ] Open a project page, then press reload. Still works? Routing is right.
         A 404 here means netlify.toml did not get uploaded.
     [ ] Open the site on your phone.
     [ ] Put your real URL into src/content/profile.ts (site.url) and into
         index.html (og:url, og:image), then build and upload once more --
         otherwise your link previews point nowhere.
     [ ] Open the URL in a private browsing window, to prove it is public.
     [ ] Submit the link on Canvas.
INSTRUCTIONS

printf '\n'
