#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="432"
SKILL_SLUG="prj-structured-behavioral-interview"
REPO_URL="https://github.com/vbc-official/prj-structured-behavioral-interview.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Role Scorecard" "Assigned competencies and target level expectations for this interview stage."
  printf '  - %s: %s\n' "Interview Duration" "Total minutes allocated (typically 45 or 60 minutes) including candidate Q&A."
  printf '  - %s: %s\n' "Level Bar" "Scope, ambiguity, and autonomy expected at the target career level."
  printf '  - %s: %s\n' "Panel Members" "Interviewer roles and whether a shadow interviewer is attending."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Structured Interview Guide with 2-3 behavioral prompts and probing follow-ups."
  printf '%s\n' "2. [ ] 1-4 Anchored Scoring Rubric with red/green behavioral indicators."
  printf '%s\n' "3. [ ] Interviewer note-taking template focused on STAR+L verbatim evidence."
  printf '%s\n' "4. [ ] Debrief agenda and blind-submission rules."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
