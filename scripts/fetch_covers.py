#!/usr/bin/env python3
"""从 Wikimedia Commons 按主题检索开放授权图片，下载并转 WebP 作封面。
用法: python3 fetch_covers.py  （主题表在 TOPICS 里）"""
import json, re, subprocess, sys, urllib.parse, urllib.request
from PIL import Image
import io, os

API = 'https://commons.wikimedia.org/w/api.php'
UA = {'User-Agent': 'OpenOMG-image-fetch/1.0 (https://openomg.com; contact 323748@gmail.com)'}
OK_LICENSES = ('cc by', 'cc0', 'public domain', 'pd-')

TOPICS = {
    'bioluminescent-waves': 'bioluminescent beach plankton night',
    'aurora-science': 'aurora borealis northern lights',
    'naica-crystal-cave': 'Naica cave crystals',
    'catatumbo-lightning': 'Catatumbo lightning',
    'anechoic-chamber': 'anechoic chamber',
    'dark-oxygen-deep-sea': 'polymetallic nodules deep sea',
    'change6-moon-samples': "Chang'e 6 lunar",
    'humanoid-robot-balance': 'humanoid robot walking',
    'jwst-deep-space': 'James Webb Space Telescope',
    'bucket-wheel-excavator': 'bucket wheel excavator Bagger',
    'tunnel-boring-machine': 'tunnel boring machine',
    'ship-launching': 'ship launching ceremony',
    'living-root-bridges': 'living root bridge Meghalaya',
    'derinkuyu-underground-city': 'Derinkuyu underground city',
    'transparent-solar-windows': 'transparent solar panel glass',
    'vertical-farming': 'vertical farming greenhouse',
    'burj-khalifa-record': 'Burj Khalifa',
    'fast-telescope-record': 'FAST telescope Guizhou',
}

def api(params):
    params['format'] = 'json'
    url = API + '?' + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)

def search_images(query, limit=12):
    data = api({
        'action': 'query', 'generator': 'search', 'gsrsearch': f'filetype:bitmap {query}',
        'gsrnamespace': 6, 'gsrlimit': limit, 'prop': 'imageinfo',
        'iiprop': 'url|size|extmetadata', 'iiurlwidth': 1600,
    })
    pages = (data.get('query') or {}).get('pages') or {}
    out = []
    for p in pages.values():
        ii = (p.get('imageinfo') or [{}])[0]
        meta = ii.get('extmetadata') or {}
        lic = ((meta.get('LicenseShortName') or {}).get('value') or '').strip()
        artist = re.sub('<[^>]+>', '', ((meta.get('Artist') or {}).get('value') or '')).strip()
        w, h = ii.get('width', 0), ii.get('height', 0)
        if not w or not lic:
            continue
        out.append({'title': p['title'], 'url': ii['url'], 'thumb': ii.get('thumburl'), 'w': w, 'h': h,
                    'license': lic, 'artist': artist[:80], 'page': ii.get('descriptionurl')})
    return out

def ok(c):
    return (c['w'] >= 1400 and c['w'] >= c['h'] * 1.25
            and any(c['license'].lower().startswith(x) for x in OK_LICENSES))

def main():
    dest = os.path.expanduser('~/workspace/openomg-site/public/images/articles')
    os.makedirs(dest, exist_ok=True)
    report = {}
    for slug, q in TOPICS.items():
        cands = search_images(q)
        good = [c for c in cands if ok(c)]
        good.sort(key=lambda c: -c['w'])
        pick = good[0] if good else None
        if not pick:
            print(f'!! {slug}: 无合格候选 (共 {len(cands)} 个结果)')
            report[slug] = None
            continue
        src_url = pick['thumb'] or pick['url']
        req = urllib.request.Request(src_url, headers=UA)
        with urllib.request.urlopen(req, timeout=60) as r:
            raw = r.read()
        img = Image.open(io.BytesIO(raw)).convert('RGB')
        if img.width > 1600:
            img = img.resize((1600, round(img.height * 1600 / img.width)), Image.LANCZOS)
        out = os.path.join(dest, slug + '.webp')
        img.save(out, 'WEBP', quality=82, method=6)
        report[slug] = {'file': pick['title'], 'license': pick['license'], 'artist': pick['artist'],
                        'page': pick['page'], 'size': img.size, 'kb': os.path.getsize(out) // 1024}
        print(f'OK {slug}: {pick["title"][:60]} | {pick["license"]} | {img.size} | {os.path.getsize(out)//1024}KB')
    json.dump(report, open(os.path.expanduser('~/workspace/openomg-site/scripts/cover-report.json'), 'w'), ensure_ascii=False, indent=1)

if __name__ == '__main__':
    main()
