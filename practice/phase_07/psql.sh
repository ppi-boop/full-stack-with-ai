#!/bin/sh
# Opens psql on the practice database "sql_practice".
#   ./psql.sh                    an interactive prompt
#   ./psql.sh -f 01_select.sql   run a file
#
# Office laptop: uses the private PostgreSQL of order-api (port 5433); start it with `npm run db:start` there.
# Any other computer: set PRACTICE_DATABASE_URL to your own database first, then run 00_setup.sql once:
#   export PRACTICE_DATABASE_URL=postgres://USER@localhost:5432/sql_practice
if [ -n "$PRACTICE_DATABASE_URL" ]; then
  URL=$PRACTICE_DATABASE_URL
else
  ENV_FILE=${ORDER_API_ENV:-$HOME/Documents/order-api/.env}
  if [ ! -f "$ENV_FILE" ]; then
    echo "No $ENV_FILE here. Set PRACTICE_DATABASE_URL to your own PostgreSQL database (see the top of this file)." >&2
    exit 1
  fi
  URL=$(grep '^DATABASE_URL=' "$ENV_FILE" | cut -d= -f2- | sed 's#/[^/]*$#/sql_practice#')
fi
PSQL=/Library/PostgreSQL/18/bin/psql
[ -x "$PSQL" ] || PSQL=psql
exec "$PSQL" "$URL" -P pager=off "$@"
