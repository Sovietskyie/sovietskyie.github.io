#!/usr/bin/env python3
"""Watch news headlines for Russian airport closures and save the ones in force.

Rosaviatsia announces "temporary restrictions on arrivals and departures"; Russian news sites
report them within minutes, and report again when they are lifted. The latest headline for an
airport wins. "Restrictions" alone only mean likely delays; an airport is closed when a headline
says it has suspended work or is shut. A closure with no later report expires after HOURS, so a missed "lifted" story
cannot leave an airport shut."""
import json, os, re, sys, urllib.parse, urllib.request, datetime
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime

OUT, HOURS = 'data/auto-closures.json', 8
QUERIES = ['аэропорт ограничения на прием и выпуск самолетов', 'аэропорт приостановил работу',
           'в аэропорту сняли ограничения', 'аэропорт возобновил прием и выпуск']

def stem(word):
    """A Russian name with any case ending, as a whole word."""
    return r'\b' + re.escape(word[:-1] if word[-1] in 'аяьйы' else word) + r'[а-яё]{0,3}(?![а-яё-])'

CITIES = {'LED': ['Пулково', 'Петербург'], 'SVO': ['Шереметьево'], 'VKO': ['Внуково'], 'DME': ['Домодедово'],
  'AER': ['Сочи'], 'KGD': ['Калининград', 'Храброво'], 'SVX': ['Екатеринбург', 'Кольцово'], 'KUF': ['Самара', 'Курумоч'],
  'MRV': ['Минеральные Воды', 'Минеральных Вод', 'Минеральных Водах', 'Минводы', 'Минвод'], 'KZN': ['Казань'], 'UFA': ['Уфа'],
  'GOJ': ['Нижний Новгород', 'Нижнем Новгороде', 'Нижнего Новгорода'], 'CEK': ['Челябинск'], 'VOG': ['Волгоград'],
  'REN': ['Оренбург'], 'STW': ['Ставрополь'], 'MCX': ['Махачкала', 'Уйташ'], 'GRV': ['Грозный', 'Грозного', 'Грозном'],
  'OGZ': ['Владикавказ'], 'KRR': ['Краснодар', 'Пашковский'], 'GDZ': ['Геленджик'], 'ASF': ['Астрахань'],
  'GSV': ['Саратов', 'Гагарин'], 'ULV': ['Ульяновск'], 'IJK': ['Ижевск'], 'PEE': ['Пермь', 'Перми'], 'CSY': ['Чебоксары'],
  'NBC': ['Нижнекамск'], 'KVX': ['Киров'], 'TJM': ['Тюмень'], 'SGC': ['Сургут'], 'MMK': ['Мурманск'], 'ARH': ['Архангельск'],
  'CEE': ['Череповец', 'Череповц'], 'OVB': ['Новосибирск', 'Толмачево'], 'OMS': ['Омск'], 'KJA': ['Красноярск'],
  'IKT': ['Иркутск'], 'VVO': ['Владивосток'], 'KHV': ['Хабаровск']}
MOSCOW = re.compile(r'(московск\w+ (аэропорт|авиаузл)\w*|аэропорт\w* Москвы)', re.I)
LIFTED = re.compile(r'\b(снят\w*|сняли|отмен[ие]\w*|возобнов\w*|открыл\w*|открыт\b|вновь|по согласованию)', re.I)
CLOSED = re.compile(r'\b(приостанов\w*|закрыт(?!ие)\w*|закрыл\w*|не принима\w*)', re.I)
RESTRICTED = re.compile(r'\b(ограничени\w*|ограничил\w*)', re.I)     # delays likely, flights still operate

def airports_in(title):
    found = {code for code, names in CITIES.items() if any(re.search(stem(n) if ' ' not in n else r'\b' + n, title) for n in names)}
    if MOSCOW.search(title):
        found |= {'SVO', 'VKO', 'DME'}
    return found

def state_of(title):
    title = re.sub(r' - [^-]+$', '', title)                 # drop the publisher name
    if 'аэропорт' not in title.lower():
        return None, set()
    state = ('open' if LIFTED.search(title) else 'closed' if CLOSED.search(title)
             else 'restricted' if RESTRICTED.search(title) else None)
    return state, airports_in(title) if state else set()

def latest(items, now, want='closed'):
    best = {}
    for when, title, link in sorted(items):
        if when > now + datetime.timedelta(minutes=10):
            continue
        state, codes = state_of(title)
        for c in codes:
            best[c] = (state, when, link)
    z = lambda t: t.strftime('%Y-%m-%dT%H:%MZ')
    return [{'airport': c, 'from': z(w), 'to': z(w + datetime.timedelta(hours=HOURS)), 'reason': 'Airport closed' if want == 'closed' else 'Airport restrictions', 'source': l}
            for c, (s, w, l) in sorted(best.items()) if s == want and now - w < datetime.timedelta(hours=HOURS)]

def fetch(query):
    url = 'https://news.google.com/rss/search?' + urllib.parse.urlencode({'q': query + ' when:1d', 'hl': 'ru', 'gl': 'RU', 'ceid': 'RU:ru'})
    with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=60) as r:
        root = ET.fromstring(r.read())
    out = []
    for i in root.iter('item'):
        link = i.findtext('link') or ''
        if link.startswith('https://'):
            out.append((parsedate_to_datetime(i.findtext('pubDate')), i.findtext('title') or '', link))
    return out

def main():
    items = [x for q in QUERIES for x in fetch(q)]
    if not items:
        sys.exit('No headlines returned; leaving the file as it is.')
    now = datetime.datetime.now(datetime.timezone.utc)
    closures, limits = latest(set(items), now), latest(set(items), now, 'restricted')
    old, old_limits = [], []
    if os.path.exists(OUT):
        with open(OUT, encoding='utf-8') as f:
            saved = json.load(f)
            old, old_limits = saved['closures'], saved.get('restrictions', [])
    same = lambda cs: [(c['airport'], c['from']) for c in cs]
    print(f'{len(items)} headlines; closed now: {", ".join(c["airport"] for c in closures) or "none"}; restricted: {", ".join(c["airport"] for c in limits) or "none"}')
    if same(old) != same(closures) or same(old_limits) != same(limits):
        os.makedirs('data', exist_ok=True)
        with open(OUT, 'w', encoding='utf-8') as f:
            json.dump({'closures': closures, 'restrictions': limits}, f, ensure_ascii=False, indent=1)

if __name__ == '__main__':
    main()
