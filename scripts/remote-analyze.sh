#!/usr/bin/env bash
# Remote analysis bridge: send a file to a remote server for heavy analysis
# Usage: bash remote-analyze.sh <file> <remote_host> [remote_port]
# The remote server must accept POST /analyze with the file and return results.
# Set REMOTE_ANALYZE_URL env var to override the endpoint.
set -euo pipefail
if [[ "${1:-}" == "--help" || "${1:-}" == "-h" ]]; then
    echo "Usage: bash remote-analyze.sh <file> <remote_host> [remote_port]"
echo "Version: 7.0.0"
echo "Version: 7.0.0"
    echo ""
    echo "Sends a file to a remote server for heavy analysis."
    echo "  <file>          Path to file to analyze"
    echo "  <remote_host>   Remote server hostname or IP"
    echo "  <remote_port>   Remote server port (default: 8080)"
    echo ""
    echo "Set REMOTE_ANALYZE_URL env var to override the endpoint."
    exit 0
fi


if [ -z "${1:-}" ] || [ -z "${2:-}" ]; then
    echo "Usage: bash remote-analyze.sh <file> <remote_host> [remote_port]"
    exit 1
fi

FILE="$1"
HOST="${2:-}"
PORT="${3:-8080}"

[ -f "$FILE" ] || { echo "Error: File not found: $FILE"; exit 1; }

if [ -z "$HOST" ]; then
    echo "Error: Remote host is required"
    echo "Usage: bash remote-analyze.sh <file> <remote_host> [remote_port]"
    exit 1
fi

# Validate host to prevent injection/SSRF
if ! echo "$HOST" | grep -qE '^[A-Za-z0-9._-]+$'; then
    echo "Error: Invalid host"; exit 1
fi
# Size limit 50MB
if [ "$(stat -c%s "$FILE")" -gt 52428800 ]; then echo "Error: File too large"; exit 1; fi

URL="${REMOTE_ANALYZE_URL:-https://$HOST:$PORT/analyze}"
echo "Sending $FILE to $URL..."

# Use curl to POST the file
# Retry up to 3 times
for attempt in 1 2 3; do
    RESPONSE=$(curl -s -X POST -F "file=@$FILE" "$URL" 2>&1) && break
    echo "Attempt $attempt failed, retrying..."
    sleep 2
done
RC=$?

if [ $RC -ne 0 ]; then
    echo "ERROR: Failed to connect to remote server"
    echo "$RESPONSE"
    exit 1
fi

echo "Remote analysis complete."
echo "$RESPONSE" | python3 -m json.tool 2>/dev/null || echo "$RESPONSE"

# Save response
OUTFILE="${FILE}.remote_result.json"
echo "$RESPONSE" > "$OUTFILE"
echo "Saved: $OUTFILE"
