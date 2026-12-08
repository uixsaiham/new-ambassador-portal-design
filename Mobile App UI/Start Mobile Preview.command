#!/bin/zsh
cd "${0:A:h}" || exit 1
print 'Mobile preview: http://localhost:3000/app-v3'
print 'Keep this Terminal window open. Press Control-C to stop the server.'
if [[ ! -d node_modules ]]; then
  npm ci || exit 1
fi
npm run dev -- --port 3000
preview_exit_code=$?
print "Preview server stopped (exit code $preview_exit_code)."
read -k 1 '?Press any key to close.'
exit "$preview_exit_code"
