/* GET /api/stats/?key=<STATS_KEY>&days=30
   Trả về số lượt bấm theo ngày, đối tác, vị trí. Cần biến môi trường STATS_KEY trên Vercel. */
const crypto = require('crypto');
const { pipeline, vnDate, hasDb } = require('./_redis');
const OFFERS = require('./_offers.json');

const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  const secret = process.env.STATS_KEY;
  if (!secret) return res.status(503).json({ error: 'Chưa đặt STATS_KEY trên Vercel.' });
  if (!same(req.query.key || '', secret)) return res.status(401).json({ error: 'Sai khóa.' });
  if (!hasDb()) return res.status(503).json({ error: 'Chưa kết nối Upstash Redis trên Vercel (tab Storage).' });
  const days = Math.min(Math.max(parseInt(req.query.days, 10) || 30, 1), 90);
  const dates = Array.from({ length: days }, (_, i) => vnDate(i));
  try {
    const raw = await pipeline(dates.map(d => ['HGETALL', 'c:' + d]));
    const data = dates.map((d, i) => {
      const arr = raw[i] || [], rows = [];
      for (let j = 0; j < arr.length; j += 2) { const [o, p] = arr[j].split('|'); rows.push({ o, p, n: +arr[j + 1] }); }
      return { d, rows };
    });
    res.status(200).json({ offers: OFFERS, data });
  } catch (e) {
    res.status(500).json({ error: 'Lỗi đọc dữ liệu: ' + e.message });
  }
};
