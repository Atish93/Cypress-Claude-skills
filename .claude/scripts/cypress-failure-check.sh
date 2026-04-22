#!/bin/bash
# PostToolUse hook — detects Cypress test failures in Bash output
# and prompts Claude to invoke /debug-cypress-test automatically.

input=$(cat)

tool_name=$(echo "$input" | python3 -c "
import sys, json
try:
    d = json.load(sys.stdin)
    print(d.get('tool_name', ''))
except:
    print('')
" 2>/dev/null)

# Only act on Bash tool calls
if [ "$tool_name" != "Bash" ]; then
  exit 0
fi

tool_input=$(echo "$input" | python3 -c "
import sys, json
try:
    d = json.load(sys.stdin)
    print(json.dumps(d.get('tool_input', {})))
except:
    print('')
" 2>/dev/null)

tool_output=$(echo "$input" | python3 -c "
import sys, json
try:
    d = json.load(sys.stdin)
    resp = d.get('tool_response', '')
    if isinstance(resp, dict):
        print(resp.get('output', '') or resp.get('stdout', ''))
    else:
        print(str(resp))
except:
    print('')
" 2>/dev/null)

# Only act on cypress run or npm test commands
if ! echo "$tool_input" | grep -qiE "cypress run|npm run test"; then
  exit 0
fi

# Check for Cypress failure indicators in output
if echo "$tool_output" | grep -qE "[0-9]+ failing|AssertionError|CypressError|Error:|Timed out|expected .* to (equal|include|exist|be visible)"; then
  echo ""
  echo "Cypress test failures detected in the run output."
  echo "Please invoke /debug-cypress-test — read the failing spec, identify the root cause, and write the fix."
  exit 2
fi

exit 0
