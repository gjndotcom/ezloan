"""Tạo ảnh chia sẻ mạng xã hội (og:image, 1200x630) cho trang chủ và từng đối tác.
Chạy:  python make_og.py        (cần Python + Pillow + PyMuPDF, và Node để đọc offers.js/seo.js)
Ảnh lưu tại og/home.png và og/<slug>.png. Chạy lại khi thêm đối tác mới, rồi chạy  node build.js """
import json, os, subprocess, io
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, 'og'); os.makedirs(OUT, exist_ok=True)
W, H = 1200, 630
GOLD, GOLD2, TEXT, MUTED = (212, 175, 55), (245, 215, 122), (236, 235, 230), (154, 152, 143)
FB = r'C:\Windows\Fonts\segoeuib.ttf'; FR = r'C:\Windows\Fonts\segoeui.ttf'
font = lambda p, s: ImageFont.truetype(p, s)

data = json.loads(subprocess.check_output(['node', '-e', r'''
global.window={};for(const f of ['offers.js','seo.js'])require('./'+f);
const S=window.SEO,O=window.OFFERS.filter(o=>o.link&&o.cc==='VN'&&S[o.id]);
console.log(JSON.stringify(O.map(o=>({id:o.id,logo:o.logo,slug:S[o.id].slug,brand:S[o.id].brand,amt:S[o.id].amt||null,card:/thẻ/i.test(S[o.id].brand)}))));
'''], cwd=ROOT).decode('utf-8'))

def money(v):
    if v >= 1_000_000_000: return f'{v // 1_000_000_000} tỷ'
    if v >= 1_000_000: return f'{v // 1_000_000} triệu'
    return f'{v // 1000}k'

def load_logo(name, size):
    if not name: return None
    path = os.path.join(ROOT, 'logos', name if '.' in name else name + '.png')
    if path.endswith('.svg'):
        import pymupdf as fitz
        doc = fitz.open(path); pg = doc[0]
        z = size * 2 / max(pg.rect.width, pg.rect.height)
        pix = pg.get_pixmap(matrix=fitz.Matrix(z, z), alpha=True)
        im = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGBA')
    else:
        im = Image.open(path).convert('RGBA')
    r = size / max(im.width, im.height)  # phóng to hoặc thu nhỏ cho vừa khung
    return im.resize((max(1, round(im.width * r)), max(1, round(im.height * r))), Image.LANCZOS)

def background():
    im = Image.new('RGB', (W, H), (7, 7, 10))
    glow = Image.new('RGB', (W, H), (0, 0, 0)); g = ImageDraw.Draw(glow)
    g.ellipse((700, -250, 1450, 450), fill=(90, 70, 15)); g.ellipse((-300, 380, 450, 900), fill=(50, 40, 10))
    im = Image.blend(im, glow.filter(ImageFilter.GaussianBlur(140)), 0.55)
    d = ImageDraw.Draw(im)
    d.rectangle((0, H - 8, W, H), fill=GOLD)
    return im, d

def brand_row(im, d, x=60, y=50):
    d.rounded_rectangle((x, y, x + 64, y + 64), 16, fill=GOLD)
    d.text((x + 32, y + 32), '30s', font=font(FB, 26), fill=(17, 17, 17), anchor='mm')
    d.text((x + 82, y + 32), 'Có Tiền Ngay', font=font(FB, 30), fill=TEXT, anchor='lm')
    w = d.textlength('Có Tiền Ngay ', font=font(FB, 30))
    d.text((x + 82 + w, y + 32), '30 Giây', font=font(FB, 30), fill=GOLD2, anchor='lm')

def fit(d, text, path, size, maxw):
    while size > 20 and d.textlength(text, font=font(path, size)) > maxw: size -= 2
    return font(path, size)

def tile(im, logo, box):
    x0, y0, x1, y1 = box
    sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle((x0, y0 + 10, x1, y1 + 10), 40, fill=(0, 0, 0, 160))
    im.paste(sh.filter(ImageFilter.GaussianBlur(18)), (0, 0), sh.filter(ImageFilter.GaussianBlur(18)))
    ImageDraw.Draw(im).rounded_rectangle(box, 40, fill=(255, 255, 255), outline=GOLD, width=4)
    if logo:
        im.paste(logo, (x0 + (x1 - x0 - logo.width) // 2, y0 + (y1 - y0 - logo.height) // 2), logo)

for o in data:
    im, d = background(); brand_row(im, d)
    tile(im, load_logo(o['logo'], 220), (60, 170, 360, 470))
    tx, maxw = 410, W - 410 - 60
    d.text((tx, 200), o['brand'], font=fit(d, o['brand'], FB, 76, maxw), fill=TEXT)
    if o['amt']:
        lo, hi = o['amt']
        a, b = money(lo), money(hi)
        if a.endswith(' triệu') and b.endswith(' triệu'): a = a[:-6]
        sub = f"{'Hạn mức' if o['card'] else 'Vay'} {a} – {b}"
        d.text((tx, 300), sub, font=fit(d, sub, FB, 52, maxw), fill=GOLD2)
    d.text((tx, 385), 'Điều kiện · Lãi suất · Cách đăng ký', font=font(FR, 32), fill=MUTED)
    d.text((tx, 430), 'Hướng dẫn từng bước, cập nhật mới', font=font(FR, 32), fill=MUTED)
    d.text((60, 545), 'cotienngay30s.online', font=font(FB, 30), fill=GOLD)
    im.save(os.path.join(OUT, o['slug'] + '.png'), optimize=True)

# ảnh chung (trang chủ, chủ đề, bài viết)
im, d = background(); brand_row(im, d)
d.text((60, 165), 'Vay App Online Uy Tín', font=font(FB, 78), fill=TEXT)
d.text((60, 262), f'So sánh {len(data)} app vay, vay tín chấp, thẻ tín dụng', font=fit(d, 'x' * 46, FB, 42, W - 120), fill=GOLD2)
d.text((60, 325), 'Điều kiện, lãi suất & hướng dẫn đăng ký từng bước', font=font(FR, 32), fill=MUTED)
x = 60
seen = set()
for o in [o for o in data if not (o['logo'] in seen or seen.add(o['logo']))][:9]:
    tile(im, load_logo(o['logo'], 76), (x, 405, x + 104, 509)); x += 122
d.text((60, 545), 'cotienngay30s.online', font=font(FB, 30), fill=GOLD)
im.save(os.path.join(OUT, 'home.png'), optimize=True)
print('Đã tạo', len(data) + 1, 'ảnh trong og/')
