"""Build the local tide calendar from full annual Urangan HILO CSV files.

Use the downloads from https://www.data.qld.gov.au/dataset/urangan-tide-gauge-predicted-high-low-data
Run python scripts/build_urangan.py 2027.csv 2028.csv from the checkout.
Check the licence and state tables, bump the urangan.js query on all three
pages and repeat the rollover and fallback tests before publication.
"""
from collections import defaultdict
import csv
from datetime import datetime, date, timedelta
import json
from pathlib import Path
import re
import sys


def load(path):
    text = Path(path).read_text(encoding='utf-8-sig')
    header, rows = re.split(r'(?m)^Date\s*,\s*Time\s*,\s*Ind\s*,\s*Reading\s*\n', text)
    for name, value in [('Tidal Station Number', '058009B'), ('Tidal Station Name', 'URANGAN STORM SURGE'),
                        ('Time Zone', '1000E'), ('Data Type is Prediction', 'P'), ('Data Class', 'HILO')]:
        if not re.search(rf'(?m)^{name}\s*=,\s*{value}\s*$', header):
            raise ValueError(f'{path}: unexpected {name}')
    count = int(re.search(r'Number of valid readings\s*=,\s*(\d+)', header)[1])
    days = defaultdict(list)
    last = None
    for d, clock, flag, height in csv.reader(rows.strip().splitlines(), skipinitialspace=True):
        instant = datetime.strptime(d.strip() + ' ' + clock.strip(), '%d/%m/%Y %H:%M')
        flag, height = int(flag), float(height)
        if flag not in (1, -1) or not 0 < height < 8:
            raise ValueError(f'Invalid reading on {instant}')
        if last and (not timedelta(hours=3) < instant - last[0] < timedelta(hours=10)
                     or last[1] == flag or (height - last[2]) * flag <= 0):
            raise ValueError(f'Non-alternating or missing tide at {instant}')
        last = instant, flag, height
        days[instant.date().isoformat()].append(('H' if flag == 1 else 'L') + instant.strftime('%H%M'))
    year = instant.year
    expected = (date(year+1, 1, 1) - date(year, 1, 1)).days
    if (sum(map(len, days.values())) != count or len(days) != expected
            or any(not key.startswith(str(year)) or len(day) not in (3, 4) for key, day in days.items())):
        raise ValueError('Expected a complete year of daily predictions')
    return days


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit('Give one or more annual Urangan HILO CSV files.')
    calendar = {}
    for file in sys.argv[1:]:
        days = load(file)
        if calendar.keys() & days.keys():
            sys.exit('Duplicate years')
        calendar.update(days)
    dest = Path(__file__).resolve().parents[1] / 'docs/assets/js/urangan.js'
    dest.write_text('// Urangan predictions © Commonwealth of Australia (Bureau of Meteorology).\n'
                    '// Selected times via Queensland Transport and Main Roads, CC BY 4.0.\n'
                    '// Source, attribution and Bureau disclaimers accompany each display.\n'
                    'window.uranganTimes = ' + json.dumps(calendar, sort_keys=True, separators=(', ', ':')) +
                    ';\n', encoding='utf-8')
    print(len(calendar), 'days', min(calendar), max(calendar))
