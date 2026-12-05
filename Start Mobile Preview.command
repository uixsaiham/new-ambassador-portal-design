#!/bin/zsh
# Run in your Mac Terminal so the preview is independent of Codex sessions.
preview_project_dir="${0:A:h}/mobile-app-v3-local-2026-11-29"
cd "$preview_project_dir" || exit 1
if ! command -v npm >/dev/null 2>&1; then
  print 'Node.js/npm is not available in this Terminal. Install Node.js, then reopen this launcher.'
  read -k 1 '?Press any key to close.'
  exit 1
fi
print 'Mobile preview: http://localhost:3000/app-v3'
print 'Keep this Terminal window open. Press Control-C to stop the server.'
npm run dev -- --port 3000
preview_exit_code=$?
print "Preview server stopped (exit code $preview_exit_code)."
read -k 1 '?Press any key to close.'
exit "$preview_exit_code"
