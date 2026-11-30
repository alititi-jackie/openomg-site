#!/usr/bin/env python3
"""内容数据校验：检查文章/知识/纪录 frontmatter 完整性、重复 slug、视频数据重复与无效分类。
用法: python3 scripts/validate_content.py"""
import json, os, re, sys

ROOT = os.path.join(os.path.dirname(__file__), '..')
CATEGORIES = {'trending', 'amazing', 'nature', 'technology', 'engineering', 'culture', 'innovations'}
errors = []

def frontmatter(path):
    text = open(path, encoding='utf-8').read()
    m = re.match(r'^---\n(.*?)\n---', text, re.S)
    return m.group(1) if m else ''

for kind, required in [('articles', ['title', 'description', 'category', 'coverImage', 'sourceName', 'sourceUrl', 'publishedAt']),
                       ('facts', ['title', 'summary', 'sourceName', 'sourceUrl', 'publishedAt']),
                       ('records', ['title', 'recordValue', 'holder', 'verifiedDate', 'sourceName', 'sourceUrl'])]:
    d = os.path.join(ROOT, 'src', 'content', kind)
    seen = set()
    for f in sorted(os.listdir(d)):
        if not f.endswith('.md'):
            continue
        slug = f[:-3]
        if slug in seen:
            errors.append(f'{kind}/{f}: 重复 slug')
        seen.add(slug)
        fm = frontmatter(os.path.join(d, f))
        for key in required:
            if not re.search(rf'^{key}:', fm, re.M):
                errors.append(f'{kind}/{f}: 缺少字段 {key}')
        if kind == 'articles':
            m = re.search(r'^category:\s*(\S+)', fm, re.M)
            if m and m.group(1) not in CATEGORIES:
                errors.append(f'{kind}/{f}: 无效分类 {m.group(1)}')
            m = re.search(r'^coverImage:\s*"([^"]+)"', fm, re.M)
            if m and not os.path.exists(os.path.join(ROOT, 'public', m.group(1))):
                errors.append(f'{kind}/{f}: 封面图不存在 {m.group(1)}')

videos = json.load(open(os.path.join(ROOT, 'src', 'data', 'videos.json'), encoding='utf-8'))
ids, sids = set(), set()
for v in videos:
    if v['videoId'] in ids:
        errors.append(f"videos.json: 重复 videoId {v['videoId']}")
    ids.add(v['videoId'])
    if v['stableId'] in sids:
        errors.append(f"videos.json: 重复 stableId {v['stableId']}")
    sids.add(v['stableId'])
    if v.get('category') not in CATEGORIES and v.get('category') != 'videos':
        errors.append(f"videos.json: 无效分类 {v.get('category')} ({v['stableId']})")
    if not os.path.exists(os.path.join(ROOT, 'public', v['thumbnail'])):
        errors.append(f"videos.json: 缩略图不存在 {v['thumbnail']} ({v['stableId']})")

if errors:
    print('校验失败：')
    [print(' -', e) for e in errors]
    sys.exit(1)
print(f'校验通过：文章/知识/纪录与 {len(videos)} 条视频数据无问题。')
