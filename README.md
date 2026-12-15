Next.js 15 (app router) + Prisma 6, Node 20, no Dockerfile (Harbour generates it). Store: PostgreSQL via `DATABASE_URL`; schema and migration are in `prisma/` (Harbour runs `npx prisma migrate deploy`).
`GET /healthz` returns `ok` (`app/healthz/route.js`, no rewrite needed); `GET /smoke` inserts a `Ping` row and reads it back.
500 with a message if `DATABASE_URL` is unset; `next start` listens on the port Harbour passes (`-p 8080`).
