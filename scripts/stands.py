#!/usr/bin/env python3
"""Fetch aircraft stand positions from OpenStreetMap for every airport on the flight map -> data/stands.json."""
import json, math, sys, time, urllib.parse, urllib.request

SERVERS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter',
           'https://maps.mail.ru/osm/tools/overpass/api/interpreter']
UA = 'sovietskyie-stands/1.0 (+https://sovietskyie.github.io/)'
RANK = {'parking_position': 0, 'gate': 1, 'hangar': 2}


def airports():
    s = open('tracker.js', encoding='utf-8').read()
    d = json.JSONDecoder().raw_decode(s[s.index('const D=') + 8:])[0]
    return {c: (a[2], a[3]) for c, a in d['a'].items()}


def query(lat, lon):
    q = ('[out:json][timeout:60];(nwr["aeroway"~"^(parking_position|gate|hangar)$"](around:4500,%s,%s););out tags geom;' % (lat, lon))
    body = urllib.parse.urlencode({'data': q}).encode()
    for attempt in range(6):
        url = SERVERS[attempt % len(SERVERS)]
        try:
            req = urllib.request.Request(url, data=body, headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=90) as r:
                return json.load(r)['elements']
        except Exception as e:
            print('  retry', url, e, file=sys.stderr)
            time.sleep(5 + attempt * 5)
    return None


def bearing(a, b):
    return round(math.degrees(math.atan2((b[1] - a[1]) * math.cos(math.radians(a[0])), b[0] - a[0]))) % 360


def stands(code, elements):
    found = []
    for e in elements:
        tags, geom = e.get('tags', {}), e.get('geometry') or []
        kind = tags.get('aeroway')
        heading = (e['id'] * 37) % 360
        if kind == 'parking_position' and len(geom) > 1:
            end, prev = geom[-1], geom[-2]
            point = (end['lat'], end['lon'])
            heading = bearing((prev['lat'], prev['lon']), point)
        elif geom:
            point = (sum(p['lat'] for p in geom) / len(geom), sum(p['lon'] for p in geom) / len(geom))
        elif 'lat' in e:
            point = (e['lat'], e['lon'])
        else:
            continue
        name = (tags.get('ref') or tags.get('name') or '')[:12]
        found.append((RANK[kind], point, heading, name))
    found.sort(key=lambda x: (x[0], x[1]))
    out = []
    for rank, p, h, name in found:
        if any(abs(o[0] - p[0]) < .0004 and abs(o[1] - p[1]) < .0006 for o in out):
            continue
        out.append([round(p[0], 5), round(p[1], 5), h, name, 1 if rank == 2 else 0])
    gates = [o for o in out if not o[4]]
    return gates[:80] + [o for o in out if o[4]][:10]


def main():
    try:
        result = json.load(open('data/stands.json', encoding='utf-8'))
    except (OSError, ValueError):
        result = {}
    start = time.time()
    # airports we have nothing for go first; stop in time to save what was fetched
    for code, (lat, lon) in sorted(airports().items(), key=lambda kv: kv[0] in result):
        if time.time() - start > 35 * 60:
            break
        elements = query(lat, lon)
        if elements is None:
            continue  # keep what we had
        rows = stands(code, elements)
        if rows:
            result[code] = rows
        print(code, len(rows))
        time.sleep(2)
    json.dump(result, open('data/stands.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'), sort_keys=True)
    print(len(result), 'airports with stands')


if __name__ == '__main__':
    main()
