// PreToolUse hook for Edit and Write.
// Reads the hook input (JSON) from stdin. Exit code 2 blocks the edit, and the
// text written to stderr is the reason Claude sees. Exit code 0 lets it through.
let input = '';
process.stdin.on('data', (chunk) => {
  input += chunk;
});
process.stdin.on('end', () => {
  const data = JSON.parse(input || '{}');
  const file = String(data.tool_input?.file_path ?? '').replace(/\\/g, '/');
  const protectedPaths = ['/package.json', '/docs/stories/'];
  const hit = protectedPaths.find((path) => file.endsWith(path) || file.includes(path));
  if (hit) {
    console.error('Blocked: ' + file + ' is protected. Ask a person to change it.');
    process.exit(2);
  }
  process.exit(0);
});
