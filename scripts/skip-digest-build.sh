#!/usr/bin/env bash
# Vercel "ignored build step": exit 0 skips the build, exit 1 builds.
#
# The changelog-digest workflow commits content/collect/digest-state.json, a
# bookmark for the email script that no page reads. Skip the build when that
# file is the only thing that changed since the last successful deployment.
# Anything unclear (no previous deployment, commit missing from the shallow
# clone, a manual redeploy of the same commit) builds.
#
# After changing an environment variable, check that the redeploy really built:
# if only the bookmark has changed since the last build, this skips it. Any
# other commit forces a build.

STATE=content/collect/digest-state.json
PREV="${VERCEL_GIT_PREVIOUS_SHA:-}"

[ -n "$PREV" ] || exit 1
changed=$(git diff --name-only "$PREV" HEAD 2>/dev/null) || exit 1
[ "$changed" = "$STATE" ] || exit 1

echo "Only $STATE changed since $PREV; skipping build."
exit 0
