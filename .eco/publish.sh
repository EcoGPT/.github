#!/usr/bin/env bash
# Pictures in dist/ go to the output branch as one commit with no history, so the repo never grows.
set -euo pipefail
bot=(-c user.name='github-actions[bot]' -c user.email='41898282+github-actions[bot]@users.noreply.github.com')
root=$(git rev-parse --show-toplevel)

index=$(mktemp -u)
(cd "$root/dist" && GIT_INDEX_FILE=$index git --git-dir="$root/.git" --work-tree=. add --all .)
tree=$(GIT_INDEX_FILE=$index git write-tree)
commit=$(git "${bot[@]}" commit-tree "$tree" -m 'Draw the profile')
git push --quiet --force origin "$commit:refs/heads/output"
