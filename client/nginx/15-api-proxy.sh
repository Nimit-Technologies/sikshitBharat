#!/bin/sh
# Runs before nginx renders its templates. Without API_UPSTREAM (client and API
# deployed separately) the /api proxy is dropped, so nginx needs no API host to start.
if [ -z "$API_UPSTREAM" ]; then
  rm -f /etc/nginx/templates/snippets/api-proxy.conf.template
  echo "API_UPSTREAM not set: serving the app only, no /api proxy"
fi
