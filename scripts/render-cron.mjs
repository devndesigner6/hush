/**
 * Calls Hush's sub-daily cron routes on a schedule from Render (keeps Vercel on Hobby).
 * Required env vars:
 *   HUSH_BASE_URL  e.g. https://usehushpay.xyz or https://your-app.vercel.app
 *   CRON_SECRET    same secret configured in Vercel
 */
const rawBase = (process.env.HUSH_BASE_URL || "").trim().replace(/\/+$/, "");
const secret = (process.env.CRON_SECRET || "").trim();

if (!rawBase || !secret) {
  console.error("render-cron: HUSH_BASE_URL and CRON_SECRET are required");
  process.exit(1);
}

try {
  new URL(rawBase);
} catch {
  console.error("render-cron: HUSH_BASE_URL is not a valid URL");
  process.exit(1);
}

const EVERY_MIN = [
  "/api/telegram/buys",
  "/api/relay/scheduled/run",
  "/api/names/desk/run",
];
const EVERY_FIVE_MIN = ["/api/status/cron"];

async function ping(path) {
  const url = `${rawBase}${path}`;
  try {
    const res = await fetch(url, {
      method: "GET",
      headers: { authorization: `Bearer ${secret}` },
      signal: AbortSignal.timeout(55_000),
    });
    console.log(`[render-cron] ${path} -> ${res.status}`);
  } catch (err) {
    console.error(`[render-cron] ${path} -> ERROR ${err?.message || err}`);
  }
}

let tick = 0;
async function runTick() {
  const jobs = tick % 5 === 0 ? [...EVERY_MIN, ...EVERY_FIVE_MIN] : EVERY_MIN;
  tick++;
  await Promise.allSettled(jobs.map(ping));
}

runTick();
setInterval(runTick, 60_000);
