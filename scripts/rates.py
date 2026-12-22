# Bank of Russia daily rates -> data/rates.json (units of each currency per 1 USD)
import json, sys, urllib.request, xml.etree.ElementTree as ET
try:
    x = ET.fromstring(urllib.request.urlopen(urllib.request.Request('https://www.cbr.ru/scripts/XML_daily.asp', headers={'User-Agent': 'site-rates'}), timeout=30).read())
    r = {v.findtext('CharCode'): float(v.findtext('Value').replace(',', '.')) / float(v.findtext('Nominal')) for v in x.findall('Valute')}
    usd, eur = r['USD'], r['EUR']
    assert 20 < usd < 500 and 0.5 < usd / eur < 1.5
    json.dump({'date': x.get('Date'), 'RUB': round(usd, 4), 'EUR': round(usd / eur, 4)}, open('data/rates.json', 'w'))
except Exception as e:
    print('rates not updated:', e, file=sys.stderr)
