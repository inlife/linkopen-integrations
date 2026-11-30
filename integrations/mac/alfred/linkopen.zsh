#!/bin/zsh --no-rcs

# Prints the LinkOpen link for an app link: the argument, or the clipboard when
# there is none. On failure, prints the reason, which doesn't start with https://.
# Alfred passes the workflow's "mode" setting as an environment variable.

input=${1:-$(pbpaste)}

curl --silent --show-error --get --max-time 10 https://linkopen.app/api/link \
    --data-urlencode "url=${input}" \
    --data-urlencode "mode=${mode:-auto}" 2>&1

# Success either way, so Alfred passes curl's own errors on to the error notification
exit 0
