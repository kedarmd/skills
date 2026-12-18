#!/usr/bin/env bash
# Install (or update) the skills in this repo into an agent skills directory.
# Idempotent: running it again updates to the latest revision.
#
#   curl -fsSL https://raw.githubusercontent.com/kedarmd/skills/main/install.sh | bash
#   curl -fsSL https://raw.githubusercontent.com/kedarmd/skills/main/install.sh | bash -s -- pr-review design-engineer
#   curl -fsSL https://raw.githubusercontent.com/kedarmd/skills/main/install.sh | bash -s -- --dir ~/.codex/skills
#
# Env overrides: SKILLS_REPO_URL, SKILLS_REF, SKILLS_CACHE_DIR, SKILLS_DIR
set -euo pipefail

REPO_URL="${SKILLS_REPO_URL:-https://github.com/kedarmd/skills.git}"
REF="${SKILLS_REF:-main}"
CACHE_DIR="${SKILLS_CACHE_DIR:-${HOME}/.cache/agent-skills/repo}"
DEST_DIR="${SKILLS_DIR:-${HOME}/.agents/skills}"
REQUESTED_SKILLS=()

usage() {
  cat <<'EOF'
Usage: install.sh [--dir DIR] [--repo URL] [--ref REF] [--local [--source DIR]] [--skill NAME]... [SKILL...]

  --dir DIR     skills directory to install into (default: ~/.agents/skills)
  --repo URL    git repo to install from (default: https://github.com/kedarmd/skills.git)
  --ref REF     branch/tag to track (default: main)
  --local       install from a local checkout (includes uncommitted changes)
  --source DIR  local checkout to install from (default: directory containing install.sh)
  --skill NAME  install only the named skill (repeatable; or pass SKILL... positionally)

Env equivalents: SKILLS_DIR, SKILLS_REPO_URL, SKILLS_REF, SKILLS_CACHE_DIR.
Re-run the same command to update.
EOF
}

require_arg() {
  [ "$1" -ge 2 ] || { echo "error: $2 requires a value" >&2; usage >&2; exit 1; }
}

while [ $# -gt 0 ]; do
  case "$1" in
    --dir) require_arg $# "$1"; DEST_DIR="$2"; shift 2 ;;
    --repo) require_arg $# "$1"; REPO_URL="$2"; shift 2 ;;
    --ref) require_arg $# "$1"; REF="$2"; shift 2 ;;
    --local) USE_LOCAL=1; shift ;;
    --source) require_arg $# "$1"; USE_LOCAL=1; SOURCE_DIR="$2"; shift 2 ;;
    --skill) require_arg $# "$1"; REQUESTED_SKILLS+=("$2"); shift 2 ;;
    -h|--help) usage; exit 0 ;;
    --) shift; while [ $# -gt 0 ]; do REQUESTED_SKILLS+=("$1"); shift; done ;;
    -*) echo "error: unknown option: $1" >&2; usage >&2; exit 1 ;;
    *) REQUESTED_SKILLS+=("$1"); shift ;;
  esac
done

command -v git >/dev/null 2>&1 || { echo "error: git is required" >&2; exit 1; }

if [ "${USE_LOCAL:-0}" = 1 ]; then
  if [ -z "${SOURCE_DIR:-}" ]; then
    SOURCE_DIR="$(cd "$(dirname "$0")" && pwd)"
  fi
  [ -d "${SOURCE_DIR}" ] || { echo "error: source dir not found: ${SOURCE_DIR}" >&2; exit 1; }
  SRC_DIR="${SOURCE_DIR}"
  echo "Installing from local checkout ${SRC_DIR} ..."
elif [ -d "${CACHE_DIR}/.git" ]; then
  echo "Updating ${CACHE_DIR} ..."
  git -C "${CACHE_DIR}" remote set-url origin "${REPO_URL}"
  git -C "${CACHE_DIR}" fetch -q origin
  git -C "${CACHE_DIR}" checkout -q "${REF}"
  git -C "${CACHE_DIR}" pull -q --ff-only origin "${REF}"
else
  echo "Cloning ${REPO_URL} (${REF}) ..."
  mkdir -p "$(dirname "${CACHE_DIR}")"
  git clone -q --depth 1 --branch "${REF}" "${REPO_URL}" "${CACHE_DIR}"
fi

if [ "${USE_LOCAL:-0}" != 1 ]; then
  SRC_DIR="${CACHE_DIR}"
fi

skills_to_install=()
if [ "${#REQUESTED_SKILLS[@]}" -gt 0 ]; then
  for raw in "${REQUESTED_SKILLS[@]}"; do
    name="${raw%/}"
    if [ -z "${name}" ] || [ "${name}" = "." ] || [ "${name}" = ".." ] || [[ "${name}" == */* ]] || [ ! -f "${SRC_DIR}/${name}/SKILL.md" ]; then
      echo "error: unknown skill: ${raw}" >&2
      exit 1
    fi
    already_added=0
    for existing in "${skills_to_install[@]+"${skills_to_install[@]}"}"; do
      if [ "${existing}" = "${name}" ]; then
        already_added=1
        break
      fi
    done
    [ "${already_added}" = 1 ] || skills_to_install+=("${name}")
  done
else
  for skill_src in "${SRC_DIR}"/*/; do
    [ -f "${skill_src}SKILL.md" ] || continue
    skills_to_install+=("$(basename "${skill_src}")")
  done
fi

[ "${#skills_to_install[@]}" -gt 0 ] || { echo "error: no skills (dirs with SKILL.md) found in ${SRC_DIR}" >&2; exit 1; }

mkdir -p "${DEST_DIR}"
installed=0
for name in "${skills_to_install[@]}"; do
  rm -rf "${DEST_DIR}/${name}"
  cp -a "${SRC_DIR}/${name}" "${DEST_DIR}/${name}"
  echo "installed: ${name}"
  installed=$((installed + 1))
done

echo "Done: ${installed} skill(s) in ${DEST_DIR}"
