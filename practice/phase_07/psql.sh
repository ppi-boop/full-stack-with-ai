#!/bin/sh
# Opens psql on the practice database "sql_practice" in the private PostgreSQL (port 5433).
# The password is read from the order-api .env file and is never printed.
#   ./psql.sh                  an interactive prompt
#   ./psql.sh -f 01_select.sql  run a file
ENV_FILE=${ORDER_API_ENV:-$HOME/Documents/order-api/.env}
URL=$(grep '^DATABASE_URL=' "$ENV_FILE" | cut -d= -f2- | sed 's#/[^/]*$#/sql_practice#')
exec /Library/PostgreSQL/18/bin/psql "$URL" -P pager=off "$@"
