/* Gọi Upstash Redis qua REST (không cần cài thư viện).
   Vercel tự thêm biến môi trường khi bạn kết nối Upstash ở tab Storage:
   KV_REST_API_URL / KV_REST_API_TOKEN  (hoặc UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN) */
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function pipeline(cmds) {
  if (!URL_ || !TOKEN) throw new Error('NO_DB');
  const r = await fetch(URL_.replace(/\/$/, '') + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds)
  });
  if (!r.ok) throw new Error('DB_HTTP_' + r.status);
  return (await r.json()).map(x => x.result);
}

/* ngày theo giờ Việt Nam (UTC+7), dạng YYYY-MM-DD */
const vnDate = (offsetDays = 0) => new Date(Date.now() + 7 * 3600e3 - offsetDays * 86400e3).toISOString().slice(0, 10);

module.exports = { pipeline, vnDate, hasDb: () => !!(URL_ && TOKEN) };
