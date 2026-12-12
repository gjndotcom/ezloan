/* ====== TẠO TRANG TĨNH CHO SEO ======
   Chạy:  node build.js
   - Đọc offers.js, i18n.js, seo.js, pages.js
   - Tạo trang riêng cho từng đối tác:   /<slug>/index.html   (slug trong seo.js)
   - Tạo trang chủ đề:                   /<slug>/index.html   (pages.js)
   - Chèn sẵn nội dung vào index.html (thẻ, FAQ, tiêu đề…) để Google đọc được mà không cần chạy JavaScript
   - Ghi sitemap.xml
   Chạy lại mỗi khi sửa offers.js, seo.js, pages.js hoặc i18n.js. */
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const hash = t => crypto.createHash('md5').update(t).digest('hex').slice(0, 8);
const ROOT = __dirname, SITE = 'https://www.cotienngay30s.online', NAME = 'Có Tiền Ngay 30s';

const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['offers.js', 'i18n.js', 'seo.js', 'pages.js', 'content.js'])
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
const W = ctx.window, T = W.I18N.vi, S = W.SEO, P = W.PAGES, CI = W.SITE_INFO || {}, PC = W.SEO_PC || {};
/* trang thông tin: bỏ trang cần dữ liệu liên hệ khi chưa điền SITE_INFO */
const INFO = (W.INFO || []).filter(p => !p.needs || p.needs.every(k => CI[k]));
const POSTS = [...(W.POSTS || [])].sort((a, b) => b.date.localeCompare(a.date));
const BLOG = 'tai-chinh-ca-nhan';

const pad = n => String(n).padStart(2, '0'), now = new Date();
const DATE = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}`;
const ISO = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
const MY = `${pad(now.getMonth() + 1)}/${now.getFullYear()}`;

/* cùng điều kiện và thứ tự với trang chủ */
const O = W.OFFERS.filter(o => o.link && o.cc === 'VN');
const LIST = [...O].sort((a, b) => (a.top || 99) - (b.top || 99) || (b.pin ? 1 : 0) - (a.pin ? 1 : 0) || (a.pin && b.pin ? 0 : (b.epc || 0) - (a.epc || 0)));
const miss = O.filter(o => !S[o.id]);
if (miss.length) { console.error('Thiếu dữ liệu trong seo.js cho id:', miss.map(o => o.id).join(', ')); process.exit(1); }

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = s => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const ld = obj => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
const url = o => '/' + S[o.id].slug + '/';
const brand = o => S[o.id].brand;
const verb = o => /thẻ/i.test(brand(o)) ? 'mở thẻ' : 'vay';
const tget = k => k.split('.').reduce((a, p) => a && a[p], T);
const logoSrc = o => /^https?:/.test(o.logo) ? o.logo : '/logos/' + o.logo + (/\.\w+$/.test(o.logo) ? '' : '.png');
const logoHTML = o => o.logo ? `<div class="lg"><img src="${logoSrc(o)}" alt="Logo ${esc(brand(o))}" loading="lazy"></div>` : `<div class="lg mono">${esc(o.name.slice(0, 2).toUpperCase())}</div>`;
const applyA = (o, cls, pos, label) => `<a class="btn btn-gold ${cls}" data-offer="${esc(o.id)}" data-name="${esc(o.name)}" data-pos="${pos}" href="${esc(o.link)}" target="_blank" rel="nofollow sponsored noopener">${label} ↗</a>`;
const card = (o, pos = 'the') => { /* cùng mẫu với renderOffers() trong index.html */
  const f = (PC[o.id] && PC[o.id].card) || {}, isCard = verb(o) === 'mở thẻ';
  return `<div class="card${o.pin ? ' pin' : ''}" data-id="${esc(o.id)}">
    <div class="cban">${logoHTML(o)}</div>
    <h3 class="ct">${esc(o.name)}</h3>
    <dl class="crow"><div><dt>${isCard ? 'Hạn mức thẻ' : 'Hạn mức'}</dt><dd>${f.m || 'Theo hồ sơ'}</dd></div><div><dt>Thời gian duyệt</dt><dd>${f.t || 'Online'}</dd></div><div><dt>Lãi suất</dt><dd>${f.r || 'Theo hồ sơ'}</dd></div></dl>
    ${o.note ? `<p class="cnote">💬 ${o.note}</p>` : ''}
    ${applyA(o, 'cta', pos, isCard ? 'Mở thẻ ngay' : 'Đăng ký vay')}
    <a class="guide" href="${url(o)}">Xem hướng dẫn chi tiết →</a></div>`;
};
const faqHTML = f => f.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');
const faqLD = f => ({ '@type': 'FAQPage', mainEntity: f.map(([q, a]) => ({ '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });
const crumbLD = items => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) });
const crumbHTML = items => `<nav class="crumb" aria-label="Breadcrumb">${items.map(([n, u], i) => i < items.length - 1 ? `<a href="${u}">${esc(n)}</a><span>›</span>` : `<b>${esc(n)}</b>`).join('')}</nav>`;
/* trang vay theo số tiền; 5 triệu dùng bài blog sẵn có */
const AMOUNTS = [1, 2, 3, 5, 10, 15, 20, 30];
const amtUrl = m => m === 5 ? '/tai-chinh-ca-nhan/vay-5-trieu-online/' : `/vay-${m}-trieu/`;
const vnd = v => Math.round(v).toLocaleString('vi-VN') + 'đ';
const TOPIC = Object.fromEntries(P.filter(p => p.topic).map(p => [p.topic, p]));

/* ---- phần dùng chung lấy từ index.html (CSS, GA, favicon, font) ---- */
const IDX = path.join(ROOT, 'index.html');
let SRC = fs.readFileSync(IDX, 'utf8');
const CSS = SRC.match(/<style>[\s\S]*?<\/style>/)[0];
const ICON = SRC.match(/<link rel="icon"[^>]*>/)[0];
const FONTS = SRC.match(/<!--fonts-->[\s\S]*?<!--\/fonts-->/)[0];
const GA = SRC.slice(SRC.indexOf('<!-- Google Analytics'), SRC.indexOf('</head>'));

const topicLinks = () => [`<a href="/">Vay app</a>`, ...P.map(p => `<a href="/${p.slug}/">${esc(p.nav)}</a>`)].join('');
const flinks = () => {
  const apps = LIST.filter(o => S[o.id].topics.includes('vay-app')), banks = LIST.filter(o => !S[o.id].topics.includes('vay-app'));
  return `<div><b>Chủ đề</b><a href="/">Vay app online</a>${P.map(p => `<a href="/${p.slug}/">${esc(p.nav)}</a>`).join('')}</div>
  <div><b>App vay tiền</b>${apps.map(o => `<a href="${url(o)}">${esc(brand(o))}</a>`).join('')}</div>
  <div><b>Ngân hàng & tài chính</b>${banks.map(o => `<a href="${url(o)}">${esc(brand(o))}</a>`).join('')}</div>
  <div><b>Vay theo số tiền</b>${AMOUNTS.map(m => `<a href="${amtUrl(m)}">Vay ${m} triệu</a>`).join('')}</div>
  <div><b>Về website</b>${INFO.map(p => `<a href="/${p.slug}/">${esc(p.nav)}</a>`).join('')}</div>`;
};

function layout({ title, desc, canon, body, lds, ogType = 'article', og = 'home' }) {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${canon}">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${NAME}">
<meta property="og:url" content="${SITE}${canon}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:locale" content="vi_VN">
<meta property="og:image" content="${SITE}/og/${og}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#07070a">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
${ICON}
${FONTS}
${CSS}
${ld({ '@context': 'https://schema.org', '@graph': lds })}
${GA}</head>
<body>
<nav><div class="wrap">
  <a href="/" class="logo"><div class="logo-mark">30s</div><span>Có Tiền Ngay <span class="gold-text">30 Giây</span></span></a>
  <div class="nav-links"><a href="/">Vay app</a>${P.slice(0, 3).map(p => `<a href="/${p.slug}/">${esc(p.nav)}</a>`).join('')}</div>
  <a href="/#loans" class="btn btn-gold btn-sm">Đăng ký vay</a>
</div></nav>
<main class="page"><div class="wrap" style="max-width:900px">
${body}
<h2>Chủ đề khác</h2><nav class="topics" style="justify-content:flex-start">${topicLinks()}</nav>
</div></main>
<footer><div class="wrap">
  <div class="flinks">${flinks()}</div>
  <div class="disclaimer"><b>⚠ ${T.warn_h}:</b> ${T.warn}</div>
  <div class="disclaimer">${T.disc}</div>
  <div class="foot-bottom"><span>© ${now.getFullYear()} <a href="/">cotienngay30s.online</a></span><span>18+</span></div>
</div></footer>
<script src="/site.js?v=${hash(fs.readFileSync(path.join(ROOT, 'site.js'), 'utf8'))}"></script>
</body>
</html>
`;
}

/* ---- nội dung hướng dẫn (giống bảng hướng dẫn trên trang chủ) ---- */
function guideHTML(o) {
  const g = o.guide || {}, b = esc(brand(o));
  let h = '';
  const pc = PC[o.id];
  if (g.info) h += `<h2 id="thong-tin">Thông tin chính về ${b}</h2><div class="info">${g.info.map(([a, v]) => `<div><small>${a}</small><b>${v}</b></div>`).join('')}</div>`;
  if (pc) h += `<h2 id="uu-nhuoc">Ưu và nhược điểm của ${b}</h2><div class="pc"><div class="pro"><h3>👍 Ưu điểm</h3><ul>${pc.pros.map(x => `<li>${x}</li>`).join('')}</ul></div><div class="con"><h3>👎 Nhược điểm</h3><ul>${pc.cons.map(x => `<li>${x}</li>`).join('')}</ul></div></div>`;
  h += `<h2 id="dieu-kien">Điều kiện ${verb(o)} ${b}</h2><div class="req">${(g.req || T.req).map(r => `<span>✓ ${r.replace('{id}', 'CCCD')}</span>`).join('')}</div>`;
  h += `<h2 id="huong-dan">Cách đăng ký ${b} từng bước</h2><ol class="timeline">${(g.steps || T.steps).map(([a, v], i) => `<li><span class="n">${i + 1}</span><h3 style="font-size:1rem;margin-bottom:4px">${a}</h3><p>${v.replace(/trên thẻ này/g, 'ở đầu trang này')}</p></li>`).join('')}</ol>`;
  if (g.table) h += `<h2 id="chi-phi">${g.table.title}</h2><div class="gtable"><table><thead><tr>${g.table.head.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${g.table.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${g.table.note ? `<p class="gnote">${g.table.note}</p>` : ''}`;
  if (g.hours) h += `<h2>${g.hours[0]}</h2><div class="info">${g.hours.slice(1).map(([a, v]) => `<div><small>${a}</small><b>${v}</b></div>`).join('')}</div>`;
  if (g.notes) h += `<h2 id="luu-y">${g.notesTitle || 'Lưu ý'}</h2><ul class="gnotes">${g.notes.map(n => `<li>${n}</li>`).join('')}</ul>`;
  return h;
}

function toc(o) {
  const g = o.guide || {}, b = esc(brand(o)), it = [];
  if (g.info) it.push(['thong-tin', 'Thông tin chính']);
  if (PC[o.id]) it.push(['uu-nhuoc', 'Ưu và nhược điểm']);
  it.push(['dieu-kien', 'Điều kiện ' + verb(o)], ['huong-dan', 'Cách đăng ký từng bước']);
  if (g.table) it.push(['chi-phi', g.table.title]);
  if (g.notes) it.push(['luu-y', g.notesTitle || 'Lưu ý']);
  it.push(['faq', 'Câu hỏi thường gặp']);
  return `<nav class="toc" aria-label="Mục lục"><b>Nội dung bài về ${b}</b><ol>${it.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol></nav>`;
}

function appFaq(o) {
  const s = S[o.id], b = s.brand, v = verb(o), info = (o.guide && o.guide.info) || [], req = o.guide && o.guide.req;
  const find = re => info.find(([a]) => re.test(a));
  const f = [[`${b} là gì?`, s.about]];
  if (req) f.push([`Điều kiện ${v} ${b} là gì?`, `Bạn cần chuẩn bị: ${req.map(strip).join('; ')}.`]);
  const amt = find(/hạn mức|số tiền|vay nhanh|khoản vay lần đầu/i);
  if (amt) f.push([v === 'vay' ? `${b} cho vay bao nhiêu tiền?` : `Hạn mức ${b} là bao nhiêu?`, `${amt[0]}: ${strip(amt[1])}. Số tiền cụ thể tùy kết quả xét duyệt hồ sơ.`]);
  const rate = find(/lãi/i);
  f.push([`Lãi suất ${b} bao nhiêu?`, rate ? `${rate[0]}: ${strip(rate[1])}. Lãi suất thực tế tùy hồ sơ, hãy xem tổng số tiền phải trả trong hợp đồng trước khi ký.`
    : `${b} chưa công bố một mức lãi cố định cho mọi hồ sơ. Lãi suất, phí và tổng số tiền phải trả sẽ hiện trong hợp đồng, hãy đọc kỹ trước khi ký.`]);
  const time = find(/duyệt|giải ngân|thời gian|phản hồi|phê duyệt/i);
  if (time) f.push([`Đăng ký ${b} bao lâu có kết quả?`, `${time[0]}: ${strip(time[1])}.`]);
  if (s.noxau) f.push([`Nợ xấu có ${v} ${b} được không?`, s.noxau]);
  f.push([`${b} có lừa đảo không?`, `${s.legit ? s.legit + ' ' : ''}Để an toàn: chỉ đăng ký qua link chính thức, đọc kỹ hợp đồng, không chuyển bất kỳ khoản phí nào trước khi nhận tiền và không đưa mã OTP cho người khác.`]);
  return f;
}

/* {LIST} = đối tác theo chủ đề; {LIST:id1,id2} = đối tác chọn tay; {POSTS} = danh sách bài viết; {EMAIL}/{ZALO} = thông tin liên hệ */
const byId = id => LIST.find(o => String(o.id) === String(id));
const grid = (items, pos) => items.length ? `<div class="grid">${items.map(o => card(o, pos)).join('')}</div>` : '';
const postList = () => `<div class="posts">${POSTS.map(b => `<a class="post" href="/${BLOG}/${b.slug}/"><small>${b.date.split('-').reverse().join('/')}</small><b>${b.h1}</b><span>${strip(b.lead).slice(0, 140)}…</span></a>`).join('')}</div>`;
const fill = (html, items, pos) => html
  .replace('{LIST}', () => grid(items || [], pos))
  .replace(/\{LIST:([^}]+)\}/g, (m, ids) => grid(ids.split(',').map(byId).filter(Boolean), pos))
  .replace('{POSTS}', postList)
  .replace(/\{EMAIL\}/g, esc(CI.email || '')).replace(/\{ZALO\}/g, esc(CI.zalo || ''));

const out = []; /* các thư mục đã tạo, để dọn trang cũ */
function write(slug, html) {
  const dir = path.join(ROOT, slug); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html); out.push(slug);
}

/* ---- trang từng đối tác ---- */
for (const o of LIST) {
  const s = S[o.id], b = s.brand, v = verb(o), faq = appFaq(o);
  const t0 = s.topics.find(x => TOPIC[x]);
  const crumbs = [['Trang chủ', '/'], ...(t0 ? [[TOPIC[t0].nav, `/${TOPIC[t0].slug}/`]] : []), [b, url(o)]];
  const rel = LIST.filter(x => x !== o && S[x.id].topics.some(tp => s.topics.includes(tp))).slice(0, 3);
  const body = `${crumbHTML(crumbs)}
<div class="prow">${logoHTML(o)}<h1>${esc(b)}: điều kiện, lãi suất và cách đăng ký ${v}</h1></div>
<p class="upd">Cập nhật: ${DATE} · Ban biên tập Có Tiền Ngay 30s${PC[o.id] ? ` · Nguồn: website chính thức ${PC[o.id].site}` : ''}</p>
<p class="lead">${s.about}</p>
${o.note ? `<p class="cnote">💬 ${o.note}</p>` : ''}
<div class="tags" style="margin-top:12px">${(o.tags || []).map(x => `<span class="tag">${x}</span>`).join('')}</div>
<div class="cta-row">${applyA(o, '', 'trang_app', T.m_go.replace('{n}', esc(s.short || b)))}<a class="btn btn-ghost" href="#huong-dan">Xem các bước</a></div>
${toc(o)}
${guideHTML(o)}
<div class="note">⚠ ${T.warn}</div>
<div class="cta-row">${applyA(o, '', 'trang_app_cuoi', T.m_go.replace('{n}', esc(s.short || b)))}</div>
<h2 id="faq">Câu hỏi thường gặp về ${esc(b)}</h2><div class="faq">${faqHTML(faq)}</div>
${(() => { const rp = POSTS.filter(b => b.body.includes(url(o)) || new RegExp('\\{LIST:[^}]*\\b' + String(o.id) + '\\b').test(b.body)).sort((x, y) => (y.slug.startsWith('so-sanh') ? 1 : 0) - (x.slug.startsWith('so-sanh') ? 1 : 0)).slice(0, 4); return rp.length ? `<h2>Bài viết liên quan</h2><div class="posts">${rp.map(x => `<a class="post" href="/${BLOG}/${x.slug}/"><b>${x.h1}</b><span>${strip(x.lead).slice(0, 110)}…</span></a>`).join('')}</div>` : ''; })()}
${rel.length ? `<h2>Có thể bạn quan tâm</h2><div class="grid">${rel.map(x => card(x, 'lien_quan')).join('')}</div>` : ''}`;
  const ab = strip(s.about), desc = ab.length <= 158 ? ab : ab.slice(0, 155).replace(/[\s,;:–-]+\S*$/, '') + '…';
  write(s.slug, layout({
    title: `${b}: Điều Kiện, Lãi Suất & Cách Đăng Ký ${v === 'vay' ? 'Vay' : 'Mở Thẻ'} (${MY})`, desc, canon: url(o), body,
    lds: [crumbLD(crumbs), faqLD(faq)], og: fs.existsSync(path.join(ROOT, 'og', s.slug + '.png')) ? s.slug : 'home'
  }));
}

/* ---- trang chủ đề ---- */
for (const p of P) {
  const items = p.topic ? LIST.filter(o => S[o.id].topics.includes(p.topic)) : [];
  const crumbs = [['Trang chủ', '/'], [p.nav, `/${p.slug}/`]];
  const body = `${crumbHTML(crumbs)}
<h1>${p.h1}</h1>
<p class="upd">Cập nhật: ${DATE}</p>
<p class="lead">${p.lead}</p>
${fill(p.body, items, 'chu_de')}
<h2>Câu hỏi thường gặp</h2><div class="faq">${faqHTML(p.faq)}</div>`;
  const lds = [crumbLD(crumbs), faqLD(p.faq)];
  if (items.length) lds.push({ '@type': 'ItemList', itemListElement: items.map((o, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + url(o), name: brand(o) })) });
  write(p.slug, layout({ title: p.title.replace('{MY}', MY), desc: p.desc, canon: `/${p.slug}/`, body, lds }));
}

/* ---- bài viết blog ---- */
const BP = P.find(p => p.slug === BLOG);
for (const b of POSTS) {
  const u = `/${BLOG}/${b.slug}/`, crumbs = [['Trang chủ', '/'], [BP ? BP.nav : 'Blog', `/${BLOG}/`], [b.h1, u]];
  const d = b.date.split('-').reverse().join('/');
  const more = POSTS.filter(x => x !== b).slice(0, 3);
  const body = `${crumbHTML(crumbs)}
<h1>${b.h1}</h1>
<p class="upd">Ban biên tập Có Tiền Ngay 30s · Đăng ngày ${d}${b.updated ? ` · Cập nhật ${b.updated.split('-').reverse().join('/')}` : ''}</p>
<p class="lead">${b.lead}</p>
${fill(b.body, [], 'bai_viet')}
${b.faq ? `<h2>Câu hỏi thường gặp</h2><div class="faq">${faqHTML(b.faq)}</div>` : ''}
${more.length ? `<h2>Bài viết khác</h2><div class="posts">${more.map(x => `<a class="post" href="/${BLOG}/${x.slug}/"><b>${x.h1}</b><span>${strip(x.lead).slice(0, 120)}…</span></a>`).join('')}</div>` : ''}`;
  const lds = [crumbLD(crumbs), { '@type': 'Article', headline: strip(b.h1), description: b.desc, datePublished: b.date, dateModified: b.updated || b.date,
    author: { '@type': 'Organization', name: 'Ban biên tập ' + NAME, url: SITE + '/gioi-thieu/' }, publisher: { '@type': 'Organization', name: NAME, url: SITE + '/' }, mainEntityOfPage: SITE + u }];
  if (b.faq) lds.push(faqLD(b.faq));
  write(`${BLOG}/${b.slug}`, layout({ title: b.title, desc: b.desc, canon: u, body, lds }));
}

/* ---- trang thông tin (giới thiệu, liên hệ, chính sách) ---- */
for (const p of INFO) {
  const crumbs = [['Trang chủ', '/'], [p.nav, `/${p.slug}/`]];
  const body = `${crumbHTML(crumbs)}<h1>${p.h1}</h1><p class="upd">Cập nhật: ${DATE}</p>${fill(p.body, [], 'thong_tin')}`;
  write(p.slug, layout({ title: `${p.h1} | ${NAME}`, desc: p.desc, canon: `/${p.slug}/`, body, lds: [crumbLD(crumbs)], ogType: 'website' }));
}

/* ---- trang vay theo số tiền ---- */
for (const m of AMOUNTS.filter(m => m !== 5)) {
  const X = m * 1e6, u = amtUrl(m);
  const items = LIST.filter(o => { const a = S[o.id].amt; return a && a[0] <= X && X <= a[1] && !/thẻ/i.test(brand(o)); });
  const tier = m <= 3 ? 's' : m <= 15 ? 'm' : 'l';
  const terms = tier === 's' ? [30, 91] : tier === 'm' ? [91, 180] : [180, 365];
  const tl = d => d === 365 ? '12 tháng' : d === 180 ? '6 tháng' : d + ' ngày';
  const aprs = tier === 'l' ? [12, 20, 32.5] : [18.25, 20, 36];
  const rows = aprs.flatMap(r => terms.map(d => [`${String(r).replace('.', ',')}%/năm`, tl(d), vnd(X * r / 100 * d / 365), vnd(X + X * r / 100 * d / 365)]));
  const lead = {
    s: `${m} triệu là khoản vay nhỏ, phù hợp chi tiêu gấp cuối tháng, đóng tiền điện nước, sửa xe. Ở mức này <b>các app vay online duyệt nhanh nhất</b>, nhiều nơi có ưu đãi 0% cho khoản vay đầu.`,
    m: `${m} triệu là mức vay trung bình. Bạn có thể chọn <b>app vay hạn mức cao</b> (thường trả trong 3 – 6 tháng) hoặc <b>vay tín chấp ngân hàng, công ty tài chính</b> nếu muốn trả góp lâu hơn với lãi thấp hơn.`,
    l: `${m} triệu là khoản vay khá lớn. Ở mức này, <b>ngân hàng và công ty tài chính</b> thường là lựa chọn tốt hơn: kỳ hạn dài, trả góp hằng tháng nhẹ hơn. Một số trang so sánh cũng có đối tác cho vay đến mức này.`
  }[tier];
  const advice = {
    s: ['Ưu tiên nơi có <b>0% khoản đầu</b> và trả trong thời gian được miễn lãi.', 'Xem kỹ <b>phí tư vấn, phí dịch vụ</b>: với khoản nhỏ, phí cố định có thể lớn hơn tiền lãi nhiều lần.', 'Có thể đăng ký 2 – 3 nơi để tăng cơ hội duyệt, nhưng chỉ nhận khoản bạn trả được.'],
    m: ['Lần đầu vay app, số tiền được duyệt thường thấp hơn mức bạn chọn; trả đúng hạn để được nâng hạn mức.', 'Nếu có thu nhập ổn định và không nợ xấu, vay ngân hàng thường rẻ hơn app.', 'Tiền trả mỗi tháng nên dưới 30 – 40% thu nhập.'],
    l: ['Chuẩn bị CCCD gắn chip, thông tin công việc và thu nhập; lịch sử tín dụng tốt giúp được duyệt hạn mức cao.', 'So sánh <b>tổng số tiền phải trả</b> và <b>phí trả nợ trước hạn</b> giữa các ngân hàng.', 'Bảo hiểm khoản vay không bắt buộc, bạn có quyền từ chối.']
  }[tier];
  const faq = [
    [`Vay ${m} triệu online cần giấy tờ gì?`, `Thường cần CCCD gắn chip, số điện thoại chính chủ và tài khoản ngân hàng đứng tên bạn.${tier === 'l' ? ' Với khoản lớn, ngân hàng có thể hỏi thêm thông tin công việc, thu nhập và người tham chiếu.' : ' Một số nơi hỏi thêm thông tin công việc và người tham chiếu.'}`],
    [`Vay ${m} triệu lãi bao nhiêu?`, `Ví dụ với lãi ${String(aprs[0]).replace('.', ',')}%/năm trong ${tl(terms[1])}, tiền lãi khoảng ${vnd(X * aprs[0] / 100 * terms[1] / 365)}. Chi phí thực tế còn tùy phí dịch vụ của từng nơi, hãy xem tổng số tiền phải trả trong hợp đồng.`],
    [`Vay ${m} triệu ở đâu?`, items.length ? `Hiện có ${items.length} lựa chọn cho vay được ${m} triệu: ${items.map(brand).join(', ')}. Mỗi nơi có điều kiện và chi phí khác nhau, xem chi tiết từng trang trước khi đăng ký.` : 'Hiện chưa có đối tác phù hợp mức này.']
  ];
  const crumbs = [['Trang chủ', '/'], [`Vay ${m} triệu`, u]];
  const body = `${crumbHTML(crumbs)}
<h1>Vay ${m} triệu online ở đâu? So sánh ${items.length} lựa chọn</h1>
<p class="upd">Cập nhật: ${DATE} · Ban biên tập Có Tiền Ngay 30s</p>
<p class="lead">${lead}</p>
<h2>Nơi cho vay ${m} triệu online</h2>${grid(items, 'so_tien')}
<h2>Vay ${m} triệu trả bao nhiêu? (ước tính)</h2>
<div class="gtable"><table><thead><tr><th>Lãi suất năm</th><th>Kỳ hạn</th><th>Tiền lãi</th><th>Tổng phải trả</th></tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
<p class="gnote">Ước tính đơn giản: tiền lãi ≈ số tiền × lãi suất năm ÷ 365 × số ngày, chưa gồm phí. Nhiều app thu thêm phí tư vấn, phí dịch vụ khá lớn, ví dụ <a href="/moneycat/#chi-phi">MoneyCat</a>, <a href="/vayvnd/#chi-phi">VayVnd</a>. Luôn xem tổng số tiền phải trả trong hợp đồng.</p>
<h2>Kinh nghiệm vay ${m} triệu</h2><ul class="gnotes">${advice.map(x => `<li>${x}</li>`).join('')}</ul>
<h2>Câu hỏi thường gặp</h2><div class="faq">${faqHTML(faq)}</div>
<h2>Vay theo số tiền khác</h2><nav class="topics" style="justify-content:flex-start">${AMOUNTS.filter(x => x !== m).map(x => `<a href="${amtUrl(x)}">Vay ${x} triệu</a>`).join('')}</nav>`;
  const lds = [crumbLD(crumbs), faqLD(faq), { '@type': 'ItemList', itemListElement: items.map((o, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + url(o), name: brand(o) })) }];
  write(`vay-${m}-trieu`, layout({ title: `Vay ${m} Triệu Online: ${items.length} Nơi Cho Vay, Lãi Suất & Điều Kiện (${MY})`, desc: `Cần vay ${m} triệu gấp? So sánh ${items.length} app và ngân hàng cho vay ${m} triệu online: điều kiện, lãi suất, chi phí ước tính và cách đăng ký nhanh.`, canon: u, body, lds }));
}

/* ---- file JS gọn cho trang chủ (chỉ đối tác VN + tiếng Việt), tên kèm mã băm nội dung để trình duyệt tự tải bản mới ---- */
const JSF = {
  'offers.vn.js': `/* TẠO TỰ ĐỘNG bởi build.js từ offers.js — đừng sửa file này */
window.OFFERS=${JSON.stringify(O)};
window.COUNTRIES=${JSON.stringify({ VN: W.COUNTRIES.VN })};
`,
  'i18n.vi.js': `/* TẠO TỰ ĐỘNG bởi build.js từ i18n.js — đừng sửa file này */
window.I18N=${JSON.stringify({ vi: T })};
`,
  'seo.vn.js': `/* TẠO TỰ ĐỘNG bởi build.js từ seo.js — đừng sửa file này */
window.SEO=${JSON.stringify(Object.fromEntries(O.map(o => [o.id, { slug: S[o.id].slug, card: (PC[o.id] || {}).card, isCard: verb(o) === 'mở thẻ', amt: S[o.id].amt }])))};
`
};
for (const [f, t] of Object.entries(JSF)) fs.writeFileSync(path.join(ROOT, f), t);

/* ---- trang chủ: chèn sẵn nội dung vào các khối <!--B:x-->…<!--/B:x--> ---- */
const block = (name, html) => {
  const re = new RegExp(`<!--B:${name}-->[\\s\\S]*?<!--/B:${name}-->`);
  if (!re.test(SRC)) throw new Error('index.html thiếu khối ' + name);
  SRC = SRC.replace(re, () => `<!--B:${name}-->${html}<!--/B:${name}-->`);
};
block('geo', `🏦 <b>${O.length}</b> sản phẩm vay & thẻ từ ngân hàng, công ty tài chính tại Việt Nam`);
block('topics', topicLinks().replace('<a href="/">Vay app</a>', ''));
block('cards', LIST.map(o => card(o)).join(''));
block('steps', T.steps.map(([a, b], i) => `<div class="pstep"><div class="n">${i + 1}</div><h4>${a}</h4><p>${b}</p></div>`).join(''));
block('req', T.req.map(r => `<li>${r.replace('{id}', 'CCCD')}</li>`).join(''));
block('tips', T.tips.map(r => `<li>${r}</li>`).join(''));
block('faq', faqHTML(T.faq));
block('flinks', flinks());
{ const amts = O.map(o => S[o.id].amt).filter(Boolean), mx = Math.max(...amts.map(a => a[1])), mn = Math.min(...amts.map(a => a[0]));
  const fm = v => v >= 1e9 ? (v / 1e9) + ' tỷ' : v >= 1e6 ? (v / 1e6) + ' triệu' : (v / 1e3) + 'k';
  block('stats', `<div class="stats"><div><b>${O.length}</b><span>Gói vay & thẻ đang so sánh</span></div><div><b>~3 phút</b><span>Giải ngân nhanh nhất (theo công bố)</span></div><div><b>${fm(mn)} – ${fm(mx)}</b><span>Hạn mức từ các đối tác</span></div><div><b>0đ</b><span>Phí sử dụng website</span></div></div>`); }
block('js', Object.entries(JSF).map(([f, t]) => `<script src="${f}?v=${hash(t)}"></script>`).join(''));
SRC = SRC.replace(/(<(\w+)\b[^>]*\bdata-t="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g, (m, open, tag, key, _, close) => {
  const v = tget(key); return typeof v === 'string' ? open + esc(v) + close : m;
});
const HT = `Vay App Online Uy Tín – So Sánh ${O.length} App Vay Tiền (${MY}) | ${NAME}`;
const HD = `So sánh ${O.length} app vay tiền, vay tín chấp, vay ngân hàng và thẻ tín dụng tại Việt Nam: ${LIST.slice(0, 4).map(brand).join(', ')}… Điều kiện, lãi suất và hướng dẫn đăng ký từng bước.`;
if (!SRC.includes('property="og:image"')) SRC = SRC.replace('<meta property="og:locale" content="vi_VN">', `<meta property="og:locale" content="vi_VN">\n<meta property="og:image" content="${SITE}/og/home.png">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">`);
SRC = SRC.replace(/<title>[^<]*<\/title>/, `<title>${esc(HT)}</title>`)
  .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(HD)}">`)
  .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(HT)}">`)
  .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(HD)}">`);
const homeLD = ld({ '@context': 'https://schema.org', '@graph': [
  { '@type': 'WebSite', name: NAME, url: SITE + '/' },
  faqLD(T.faq),
  { '@type': 'ItemList', itemListElement: LIST.map((o, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + url(o), name: brand(o) })) }] });
if (!SRC.includes('<!--B:ld-->')) SRC = SRC.replace('<!-- Google Analytics', '<!--B:ld--><!--/B:ld-->\n<!-- Google Analytics');
block('ld', homeLD);
fs.writeFileSync(IDX, SRC);

/* ---- dọn trang của đối tác đã bị xóa ---- */
const MAN = path.join(ROOT, '.generated.json');
const old = fs.existsSync(MAN) ? JSON.parse(fs.readFileSync(MAN, 'utf8')) : [];
for (const d of old) if (!out.includes(d)) { fs.rmSync(path.join(ROOT, d), { recursive: true, force: true }); console.log('Đã xóa trang cũ /' + d + '/'); }
fs.writeFileSync(MAN, JSON.stringify(out, null, 1));

/* ---- danh sách id hợp lệ cho hàm đếm lượt bấm (api/click.js, api/stats.js) ---- */
fs.mkdirSync(path.join(ROOT, 'api'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'api', '_offers.json'), JSON.stringify(Object.fromEntries(LIST.map(o => [String(o.id), brand(o)])), null, 1));

/* ---- sitemap ---- */
const urls = ['/', ...P.map(p => `/${p.slug}/`), ...LIST.map(url), ...AMOUNTS.filter(m => m !== 5).map(amtUrl), ...POSTS.map(b => `/${BLOG}/${b.slug}/`), ...INFO.map(p => `/${p.slug}/`)];
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${ISO}</lastmod></url>`).join('\n')}
</urlset>
`);
console.log(`Xong: trang chủ + ${P.length} trang chủ đề + ${LIST.length} trang đối tác + ${POSTS.length} bài viết + ${INFO.length} trang thông tin, sitemap ${urls.length} URL.`);
if ((W.INFO || []).length > INFO.length) console.log('Chưa tạo trang Liên hệ: điền email/zalo trong SITE_INFO (content.js).');
