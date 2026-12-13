const base = (process.env.APP_URL || "https://thehost.ubix-co.ca").replace(/\/+$/, "");
const bypass = process.env.VERCEL_BYPASS;
const secret = process.env.RESERVATION_WORKER_SECRET;
if (!bypass || !secret) {
  console.error("missing VERCEL_BYPASS or RESERVATION_WORKER_SECRET");
  process.exit(1);
}
const url = `${base}/api/internal/reservations/expire?x-vercel-protection-bypass=${encodeURIComponent(bypass)}`;
const response = await fetch(url, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${secret}`,
    "User-Agent": "TheHostRenderExpiryFallback/1.0",
  },
});
const body = await response.text();
if (!response.ok) {
  console.error(`expire_http ${response.status} ${body.slice(0, 160)}`);
  process.exit(1);
}
console.log(body);
