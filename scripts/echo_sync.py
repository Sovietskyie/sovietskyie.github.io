#!/usr/bin/env python3
"""Fetch Sovietskyie's schedule from Echo United Alliances and save it for the site."""
import json, os, re, sys, urllib.request, datetime

SOURCE = ('https://ehthjudmsptplumafglo.supabase.co/storage/v1/object/public/schedule/airlines/'
          '268ed399-5837-4c3a-b91e-effea1adbff9/timetable.json')
OUT, LOG = 'data/schedule.json', 'data/changes.json'


def clean(row):
    """Return the row if it looks like a flight, else None. The file belongs to someone else."""
    try:
        fn, o, d, dep, arr, plus, blk, ac, days, fare = row[:10]
        assert re.fullmatch(r'SUPX1 ?\d{1,5}', fn)   # Sovietskyie's own flights only
        assert re.fullmatch(r'[A-Z]{3}', o) and re.fullmatch(r'[A-Z]{3}', d) and o != d
        assert re.fullmatch(r'[A-Za-z0-9 \-]{3,40}', ac)
        assert all(isinstance(x, int) for x in (dep, arr, plus, blk, days, fare))
        assert 0 <= dep < 1440 and 0 < blk < 1500 and 0 < days < 128 and 0 < fare < 100000
    except (AssertionError, ValueError, TypeError):
        return None
    return [fn, o, d, dep, arr, plus, blk, ac, days, fare]


def main():
    req = urllib.request.Request(SOURCE, headers={'User-Agent': 'schedule-check'})
    with urllib.request.urlopen(req, timeout=60) as r:
        raw = json.load(r)
    ours = [r for r in raw['rows'] if str(r[0]).startswith('SUPX1')]
    rows = [c for c in map(clean, ours) if c]
    old = []
    if os.path.exists(OUT):
        with open(OUT) as f:
            old = json.load(f)['rows']
    if not rows or len(rows) < len(old) / 2 or len(rows) < len(ours) * 0.9:
        sys.exit(f'Refusing to update: {len(rows)} good rows (had {len(old)}). Check the source.')
    if rows == old:
        print('No changes.')
        return
    key = lambda r: f'{r[0]} {r[1]}-{r[2]}'
    before, after = {key(r) for r in old}, {key(r) for r in rows}
    today = datetime.date.today().isoformat()
    os.makedirs('data', exist_ok=True)
    with open(OUT, 'w') as f:
        json.dump({'updated': today, 'rows': rows}, f, separators=(',', ':'))
    added, removed = sorted(after - before), sorted(before - after)
    with open(LOG, 'w') as f:
        json.dump({'checked': today, 'added': added if old else [], 'removed': removed, 'flights': len(rows)}, f, indent=1)
    print(f'{len(rows)} flights, {len(added) if old else 0} new, {len(removed)} removed.')


if __name__ == '__main__':
    main()
