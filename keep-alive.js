/**
 * keep-alive.js
 *
 * Render's free tier spins down your backend after 15 min of inactivity,
 * causing a ~30s cold start on the next request.
 *
 * Run this tiny script on any always-on service (or your own machine)
 * to ping your backend every 10 minutes and keep it warm.
 *
 * Options:
 *   1. Run locally:     node keep-alive.js
 *   2. Use cron-job.org (free) — set up a cron to GET your /api/health URL every 10 min
 *   3. Use UptimeRobot (free) — monitors your URL and pings it every 5 min
 *
 * UptimeRobot is the easiest: https://uptimerobot.com
 *   - Sign up free
 *   - Add monitor → HTTP(s) → paste your backend URL + /api/health
 *   - Set interval: 5 minutes
 *   - Done — backend stays warm AND you get uptime alerts
 */

const BACKEND_URL = process.env.BACKEND_URL || 'https://your-tuition-backend.onrender.com';
const INTERVAL_MS = 10 * 60 * 1000; // 10 minutes

async function ping() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/health`);
    const data = await res.json();
    console.log(`[${new Date().toLocaleTimeString()}] Ping OK —`, data.status);
  } catch (err) {
    console.error(`[${new Date().toLocaleTimeString()}] Ping failed:`, err.message);
  }
}

ping(); // Ping immediately on start
setInterval(ping, INTERVAL_MS);
