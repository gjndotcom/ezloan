/* GET /api/stats/?key=<STATS_KEY>&days=30
   Trả về số lượt bấm theo ngày, đối tác, vị trí. Cần biến môi trường STATS_KEY trên Vercel. */
const crypto = require('crypto');
const { pipeline, vnDate, hasDb } = require('./_redis');
const OFFERS = require('./_offers.json');

/* Khóa xem thống kê: ưu tiên biến môi trường STATS_KEY trên Vercel (nếu có).
   Nếu không có, dùng khóa mặc định — ở đây CHỈ lưu mã băm SHA-256 của khóa, không lưu khóa thật,
   nên đọc code (kể cả repo công khai) cũng không biết được khóa. Muốn đổi khóa: đặt STATS_KEY trên Vercel,
   hoặc thay mã băm dưới đây bằng sha256 của khóa mới. */
const KEY_SHA256 = '9d2b702e95530ee06f58a13e2cb6d133810904ca7f952a0f6bbc7418fd6a6284';
const sha = s => crypto.createHash('sha256').update(String(s)).digest();
const okKey = k => {
  const want = process.env.STATS_KEY ? sha(process.env.STATS_KEY) : Buffer.from(KEY_SHA256, 'hex');
  return crypto.timingSafeEqual(sha(k), want);
};

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  if (!okKey(req.query.key || '')) return res.status(401).json({ error: 'Sai khóa.' });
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
