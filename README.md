# The Host — Render expiry fallback

Cron de secours pour `POST /api/internal/reservations/expire` de The Host.

- **Primaire :** cron Cloudflare `realtime-gateway` (`* * * * *`).
- **Secours :** ce cron Render (`*/5 * * * *`), idempotent.
- **Variables Render :** `APP_URL=https://thehost.ubix-co.ca`, `VERCEL_BYPASS`
  (Protection Bypass for Automation du projet Vercel The Host),
  `RESERVATION_WORKER_SECRET`.
- Aucun secret n'est stocké dans ce dépôt.
