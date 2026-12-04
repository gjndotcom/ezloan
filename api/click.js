/* POST /api/click/  body: {"o":"<id đối tác>","p":"<vị trí bấm>"}
   Cộng 1 lượt bấm vào bộ đếm của ngày (giờ VN). Không lưu IP hay thông tin cá nhân. */
const { pipeline, vnDate } = require('./_redis');
const OFFERS = require('./_offers.json');          /* do build.js tạo: danh sách id hợp lệ */
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse/i;

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).end();
  if (BOT.test(req.headers['user-agent'] || '')) return res.status(204).end();
  let b = req.body;
  try { if (typeof b === 'string') b = JSON.parse(b); } catch (e) { b = null; }
  const o = b && String(b.o || ''), p = b && String(b.p || 'khac');
  if (!o || !OFFERS[o] || !/^[a-z_]{1,24}$/.test(p)) return res.status(400).end();
  const key = 'c:' + vnDate();
  try {
    await pipeline([['HINCRBY', key, o + '|' + p, 1], ['EXPIRE', key, 100 * 86400]]);
    res.status(204).end();
  } catch (e) {
    res.status(e.message === 'NO_DB' ? 503 : 500).end();
  }
};
